//frontend/src/pages/TransporterDashboard/TransporterDashboard.js
import React, { useState, useEffect } from "react";
import Select from "react-select";
import { FaTruck, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ethers } from "ethers";
import {
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
} from "../../contracts/ShipmentContract";

// Timeline icons
import DispatchedIcon from "../../assets/SVG/dispatched.svg";
import InTransitIcon from "../../assets/SVG/in-transit.svg";
import DeliveredIcon from "../../assets/SVG/delivered.svg";
import ConfirmedIcon from "../../assets/SVG/confirmed.svg";

export default function TransporterDashboard() {
  const navigate = useNavigate();
  const [shipments, setShipments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [shipmentSearch, setShipmentSearch] = useState("");

  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  useEffect(() => {
    async function checkContract() {
      try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(
          CONTRACT_ADDRESS,
          CONTRACT_ABI,
          signer
        );
        console.log(
          "updateShipmentStatus exists?",
          typeof contract.updateShipmentStatus
        );
      } catch (err) {
        console.error(err);
      }
    }
    checkContract();
  }, []);

  const fetchShipments = async () => {
    try {
      const contract = await getContractWithSigner();
      const raw = await contract.getShipments();
      const parsed = raw
        .filter((s) => s && Number(s.id.toString()) !== 0)
        .map((s, index) => ({
          id: Number(s.id.toString()),
          item: s.item,
          quantity: Number(s.quantity.toString()),
          dispatchedTime: s.dispatchedTime,
          timestamp:
            Number(s.timestamp.toString()) === 0
              ? null
              : new Date(Number(s.timestamp.toString()) * 1000),
          statusStep: s.status || "Dispatched",
          progressStep:
            s.status === "Dispatched"
              ? 0
              : s.status === "In-Transit"
              ? 1
              : s.status === "Delayed"
              ? 1.5 // halfway between In-Transit and Delivered
              : s.status === "Delivered"
              ? 2
              : 3,
        }))
        .sort((a, b) => b.timestamp - a.timestamp);
      setShipments(parsed);

      // Delayed alerts
      const alerts = parsed
        .filter((s) => s.statusStep === "Delayed")
        .map((s) => ({ id: s.id, message: `🚨 Shipment ${s.id} delayed!` }));
      setNotifications(alerts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  const activeCount = shipments.filter(
    (s) => s.statusStep === "In-Transit"
  ).length;
  const deliveredCount = shipments.filter(
    (s) => s.statusStep === "Delivered"
  ).length;
  const delayedCount = shipments.filter(
    (s) => s.statusStep === "Delayed"
  ).length;

  const getStatusColor = (status) => {
    switch (status) {
      case "Dispatched":
        return "bg-blue-500";
      case "In-Transit":
        return "bg-yellow-500";
      case "Delivered":
        return "bg-green-500";
      case "Delayed":
        return "bg-red-600";
      default:
        return "bg-gray-500";
    }
  };

  // --- Pagination States ---
  const [tablePage, setTablePage] = useState(1);
  const [progressPage, setProgressPage] = useState(1);

  const ITEMS_PER_PAGE = 10;
  const ITEMS_PER_PAGE_1 = 3;

  // Filter Active Shipments (non-Delivered/Confirmed)
  const activeShipments = shipments.filter(
    (s) => s.statusStep !== "Delivered" && s.statusStep !== "Confirmed"
  );

  // Paginate Table
  const paginatedShipments = activeShipments.slice(
    (tablePage - 1) * ITEMS_PER_PAGE,
    tablePage * ITEMS_PER_PAGE
  );

  // Paginate Progress
  const paginatedProgress = shipments.slice(
    (progressPage - 1) * ITEMS_PER_PAGE_1,
    progressPage * ITEMS_PER_PAGE_1
  );

  const totalTablePages = Math.ceil(activeShipments.length / ITEMS_PER_PAGE);
  const totalProgressPages = Math.ceil(shipments.length / ITEMS_PER_PAGE);

  const Timeline = ({ currentStep, status }) => {
    const steps = [
      { label: "Dispatched", icon: DispatchedIcon },
      { label: "In-Transit", icon: InTransitIcon },
      { label: "Delivered", icon: DeliveredIcon },
      { label: "Confirmed", icon: ConfirmedIcon },
    ];

    // Adjust bar color dynamically
    const isDelayed = status === "Delayed";
    const barColor = isDelayed ? "bg-red-500" : "bg-blue-500";
    const progressPercent =
      steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;

    return (
      <div className="relative w-full flex flex-col items-center mt-4">
        {/* Progress Bar */}
        <div className="relative w-full h-2 bg-gray-300 rounded-full">
          <div
            className={`absolute left-0 top-0 h-2 ${barColor} rounded-full transition-all duration-700 ease-in-out`}
            style={{ width: `${progressPercent}%` }}
          ></div>

          {/* Steps */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center -translate-y-1/2 z-10 px-0">
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentStep;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-full border-2 shadow-sm ${
                      isCompleted
                        ? isDelayed
                          ? "bg-red-500 border-red-500" // delayed
                          : "bg-white border-blue-500" // normal completed
                        : "bg-white border-gray-300" // future steps
                    }`}
                  >
                    <img
                      src={step.icon}
                      alt={step.label}
                      className={`w-6 h-6 ${
                        isCompleted
                          ? isDelayed
                            ? "opacity-100 filter brightness-0 invert" // make icon white on red
                            : "opacity-100"
                          : "opacity-70"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Labels */}
        <div className="flex justify-between w-full mt-8 text-sm font-medium">
          {steps.map((step, idx) => (
            <span
              key={idx}
              className={`${
                idx <= currentStep
                  ? isDelayed
                    ? "text-red-500"
                    : "text-blue-500"
                  : "text-gray-400"
              } text-center w-20`}
            >
              {step.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  // --- Update Shipment Status ---
  const [selectedId, setSelectedId] = useState("");
  const [status, setStatus] = useState("Dispatched");
  const [notes, setNotes] = useState("");
  const [updating, setUpdating] = useState(false);

  const handleUpdateStatus = async (id, status) => {
    try {
      if (!window.ethereum) throw new Error("MetaMask not installed");

      if (!id || !status) {
        alert("Please select a shipment and a status.");
        return;
      }

      setUpdating(true);

      await window.ethereum.request({ method: "eth_requestAccounts" });
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
      );

      const tx = await contract.updateShipmentStatus(id, status);
      await tx.wait();
      if (status === "Delayed") {
        setNotifications((prev) => [
          {
            id: Date.now(),
            message: `🚨 Shipment #${String(id).padStart(
              3,
              "0"
            )} marked as Delayed`,
            type: "error",
          },
          ...prev,
        ]);
      } else {
        setNotifications((prev) => [
          {
            id: Date.now(),
            message: `✅ Shipment #${String(id).padStart(
              3,
              "0"
            )} updated to "${status}"`,
            type: "success",
          },
          ...prev,
        ]);
      }

      // Add notification immediately
      setNotifications((prev) => [
        {
          id: Date.now(),
          message: `✅ Shipment #${String(id).padStart(
            3,
            "0"
          )} updated to "${status}"`,
          type: "success",
        },
        ...prev,
      ]);

      fetchShipments(); // refresh data
    } catch (err) {
      console.error("Error updating shipment:", err);
      alert("Error updating shipment");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Transporter Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
        <div className="bg-background-500 p-6 rounded-2xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-300">
              Active Shipments
            </h3>
            <p className="text-4xl font-bold text-blue-400 mt-2">
              {activeCount}
            </p>
          </div>
          <FaTruck className="text-blue-500 text-3xl" />
        </div>
        <div className="bg-background-500 p-6 rounded-2xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-300">
              Delivered Shipments
            </h3>
            <p className="text-4xl font-bold text-green-400 mt-2">
              {deliveredCount}
            </p>
          </div>
          <FaCheckCircle className="text-green-500 text-3xl" />
        </div>
        <div className="bg-background-500 p-6 rounded-2xl shadow flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-300">
              Delayed Shipments
            </h3>
            <p className="text-4xl font-bold text-red-400 mt-2">
              {delayedCount}
            </p>
          </div>
          <FaExclamationTriangle className="text-red-500 text-3xl" />
        </div>
      </div>

      {/* Update Shipment Status Form & Notification */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* Update Shipment Status Form */}
        <div className="bg-background-500 p-6 rounded-2xl shadow w-full ">
          <h2 className="text-xl font-semibold mb-4">Update Shipment Status</h2>
          <div className="mb-4">
            <label className="block mb-1 text-gray-300">Select Shipment</label>
            <Select
              options={shipments.map((s) => ({
                value: s.id,
                label: `SHP-${String(s.id).padStart(3, "0")} - ${s.item} (${
                  s.statusStep
                })`,
              }))}
              value={
                selectedId
                  ? {
                      value: selectedId,
                      label: `SHP-${String(selectedId).padStart(3, "0")} - ${
                        shipments.find((s) => s.id === selectedId)?.item
                      } (${
                        shipments.find((s) => s.id === selectedId)?.statusStep
                      })`,
                    }
                  : null
              }
              onChange={(option) => setSelectedId(option.value)}
              placeholder="Search & select shipment"
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  backgroundColor: "#414141", // dark background
                  borderRadius: "0.75rem",
                  borderColor: state.isFocused ? "#3B82F6" : "#374151", // focus/normal border
                  padding: "0.2rem",
                  color: "#fff",
                }),
                singleValue: (provided) => ({
                  ...provided,
                  color: "#fff", // text color
                }),
                input: (provided) => ({
                  ...provided,
                  color: "#fff", // typed text color
                }),
                menu: (provided) => ({
                  ...provided,
                  backgroundColor: "#1F2937", // dropdown background
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isFocused ? "#3B82F6" : "#1F2937", // hover
                  color: state.isFocused ? "#fff" : "#fff",
                  cursor: "pointer",
                }),
                placeholder: (provided) => ({
                  ...provided,
                  color: "#9CA3AF", // placeholder text color
                }),
              }}
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-gray-300">Choose Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 rounded-xl bg-background-400 text-white outline-none"
            >
              <option value="Dispatched">Dispatched</option>
              <option value="In-Transit">In-Transit</option>
              <option value="Delivered">Delivered</option>
              <option value="Delayed">Delayed</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block mb-1 text-gray-300">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl bg-background-400 text-white outline-none"
              placeholder="Add notes..."
            />
          </div>
          <button
            onClick={() => handleUpdateStatus(Number(selectedId), status)}
            disabled={updating}
            className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl text-white"
          >
            {updating ? "Updating..." : "Update Status"}
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-background-500 rounded-2xl p-6 shadow w-full">
          <h3 className="font-heading text-xl mb-2">Notifications</h3>
          <div className="space-y-3 max-h-56 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-gray-400">No notifications yet</p>
            ) : (
              notifications.map((note) => (
                <div
                  key={note.id}
                  className={`p-3 rounded-lg ${
                    note.type === "success"
                      ? "bg-green-800 text-green-100"
                      : "bg-yellow-800 text-yellow-100"
                  }`}
                >
                  {note.message}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="bg-background-500 rounded-2xl p-6 shadow overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">Active Shipments Table</h2>
        <table className="w-full text-left text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-3 px-2">Shipment ID</th>
              <th className="py-3 px-2">Item</th>
              <th className="py-3 px-2">Quantity</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Last Update</th>
            </tr>
          </thead>
          <tbody>
            {paginatedShipments.map((s) => (
              <tr
                key={s.id}
                className="border-b border-gray-800 hover:bg-background-400"
              >
                <td className="py-3 px-2 font-medium">{`SHP-${String(
                  s.id
                ).padStart(3, "0")}`}</td>
                <td className="py-3 px-2">{s.item}</td>
                <td className="py-3 px-2">{s.quantity}</td>
                <td className="py-3 px-2">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      s.statusStep
                    )}`}
                  >
                    {s.statusStep}
                  </span>
                </td>
                <td className="py-3 px-2 text-sm">
                  {s.timestamp ? s.timestamp.toLocaleString() : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Table Pagination */}
        {totalTablePages > 1 && (
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: totalTablePages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setTablePage(i + 1)}
                className={`px-3 py-1 rounded-lg ${
                  tablePage === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-background-400 text-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Shipment Progress */}
      <div className="bg-background-500 rounded-2xl p-6 shadow overflow-y-auto max-h-[600px]">
        <h2 className="text-xl font-semibold mb-4">Shipment Progress</h2>
        {paginatedProgress.map((s) => (
          <div key={s.id} className="mb-6 space-y-8">
            <p className="font-semibold text-gray-200">{`SHP-${String(
              s.id
            ).padStart(3, "0")}`}</p>
            <Timeline currentStep={s.progressStep} status={s.statusStep} />
          </div>
        ))}
        {/* Progress Pagination */}
        {totalProgressPages > 1 && (
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: totalProgressPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setProgressPage(i + 1)}
                className={`px-3 py-1 rounded-lg ${
                  progressPage === i + 1
                    ? "bg-blue-600 text-white"
                    : "bg-background-400 text-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
