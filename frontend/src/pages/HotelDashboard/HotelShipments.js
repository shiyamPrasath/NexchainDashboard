import React, { useEffect, useState } from "react";
import { FaSearch, FaEye, FaCheckCircle } from "react-icons/fa";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../contracts/ShipmentContract";
import DispatchedIcon from "../../assets/SVG/dispatched.svg";
import InTransitIcon from "../../assets/SVG/in-transit.svg";
import DeliveredIcon from "../../assets/SVG/delivered.svg";
import ConfirmedIcon from "../../assets/SVG/confirmed.svg";

export default function HotelShipments() {
  const [shipments, setShipments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [loading, setLoading] = useState(false);

  // Connect to blockchain
  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  // Fetch shipments
  const fetchShipments = async () => {
    try {
      const contract = await getContractWithSigner();
      const raw = await contract.getShipments();
      const parsed = raw
        .filter((s) => s && Number(s.id.toString()) !== 0)
        .map((s) => ({
          id: Number(s.id.toString()),
          item: s.item,
          quantity: Number(s.quantity.toString()),
          status: s.status || "Dispatched",
          timestamp:
            Number(s.timestamp.toString()) === 0
              ? null
              : new Date(Number(s.timestamp.toString()) * 1000),
          confirmed: s.status === "Confirmed",
          txHash: s.txHash || "",
        }))
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      setShipments(parsed);
    } catch (err) {
      console.error("Error fetching shipments:", err);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  // Confirm delivery
  const handleConfirmDelivery = async (id) => {
    setLoading(true);
    try {
      const contract = await getContractWithSigner();
      const tx = await contract.updateShipmentStatus(id, "Confirmed");
      await tx.wait();
      alert(`Shipment ${formatShipmentId(id)} confirmed on blockchain`);
      fetchShipments();
    } catch (err) {
      console.error("Error confirming delivery:", err);
      alert("Error confirming delivery");
    } finally {
      setLoading(false);
    }
  };

  const formatShipmentId = (id) => `SHP-${String(id).padStart(3, "0")}`;

  // Filters
  const filteredShipments = shipments.filter((s) => {
    const matchesSearch =
      s.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.item.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "All" ? true : s.status === filter;
    return matchesSearch && matchesFilter;
  });

  const statusColors = {
    Delivered: "bg-green-700 text-white",
    "In-Transit": "bg-yellow-600 text-white",
    Dispatched: "bg-blue-600 text-white",
    Confirmed: "bg-purple-600 text-white",
    Delayed: "bg-red-600 text-white",
  };

  const formatDateTime = (timestamp) => {
    if (!timestamp) return "--";
    const options = { day: "2-digit", month: "short", year: "numeric" };
    const date = timestamp.toLocaleDateString("en-GB", options).replace(",", "");
    const time = timestamp.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return `${date} , ${time}`;
  };

  // Timeline component
  const Timeline = ({ currentStep, status }) => {
    const steps = [
      { label: "Dispatched", icon: DispatchedIcon },
      { label: "In-Transit", icon: InTransitIcon },
      { label: "Delivered", icon: DeliveredIcon },
      { label: "Confirmed", icon: ConfirmedIcon },
    ];
    const isDelayed = status === "Delayed";
    const progressPercent =
      steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;

    return (
      <div className="relative w-full flex flex-col items-center mt-6">
        <div className="relative w-full h-2 bg-gray-300 rounded-full">
          <div
            className={`absolute left-0 top-0 h-2 ${
              isDelayed ? "bg-red-500" : "bg-blue-500"
            } rounded-full transition-all duration-700 ease-in-out`}
            style={{ width: `${progressPercent}%` }}
          ></div>

          <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center -translate-y-1/2 z-10">
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentStep;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 flex items-center justify-center rounded-full border-2 shadow ${
                      isCompleted
                        ? isDelayed
                          ? "bg-red-500 border-red-500"
                          : "bg-white border-blue-500"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <img
                      src={step.icon}
                      alt={step.label}
                      className={`w-5 h-5 ${
                        isCompleted
                          ? isDelayed
                            ? "filter brightness-0 invert"
                            : ""
                          : "opacity-70"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between w-full mt-4 text-xs font-medium">
          {steps.map((step, idx) => (
            <span
              key={idx}
              className={`${
                isDelayed
                  ? "text-red-500"
                  : idx <= currentStep
                  ? "text-blue-500"
                  : "text-gray-400"
              }`}
            >
              {step.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 mt-10">
      <h1 className="text-3xl font-bold mb-6">Hotel Shipments</h1>

      {/* Search & Filter */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center bg-background-400 rounded-lg px-3 py-2 w-72">
          <FaSearch className="mr-2" />
          <input
            type="text"
            placeholder="Search by ID or Item"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-white"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-background-400 rounded-lg px-3 py-2 text-sm outline-none"
        >
          <option>All</option>
          <option>Dispatched</option>
          <option>In-Transit</option>
          <option>Delivered</option>
          <option>Confirmed</option>
          <option>Delayed</option>
        </select>
      </div>

      {/* Shipments Table */}
      <div className="bg-background-500 rounded-2xl p-6 shadow overflow-auto">
        <table className="w-full text-left text-gray-300 border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 px-2">Shipment ID</th>
              <th className="py-2 px-2">Item</th>
              <th className="py-2 px-2">Qty</th>
              <th className="py-2 px-2">Status</th>
              <th className="py-2 px-2">Delivery Time</th>
              <th className="py-2 px-2">Confirmed?</th>
              <th className="py-2 px-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredShipments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-400">
                  No shipments found
                </td>
              </tr>
            ) : (
              filteredShipments.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-gray-700 hover:bg-background-400 transition-all"
                >
                  <td className="py-2 px-2">{formatShipmentId(s.id)}</td>
                  <td className="py-2 px-2">{s.item}</td>
                  <td className="py-2 px-2">{s.quantity}</td>
                  <td className="py-2 px-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusColors[s.status] || "bg-gray-600 text-white"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="py-2 px-2">{formatDateTime(s.timestamp)}</td>
                  <td className="py-2 px-2 text-center">
                    {s.confirmed ? (
                      <FaCheckCircle className="text-green-500 mx-auto" />
                    ) : (
                      "❌"
                    )}
                  </td>
                  <td className="py-2 px-2 flex gap-2">
                    {!s.confirmed && (
                      <button
                        onClick={() => handleConfirmDelivery(s.id)}
                        disabled={loading}
                        className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded-xl text-white text-sm"
                      >
                        Confirm
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedShipment(s)}
                      className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-xl text-white text-sm flex items-center gap-1"
                    >
                      <FaEye /> View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Shipment Detail Modal */}
      {selectedShipment && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-background-500 rounded-2xl p-6 w-[600px] relative shadow-lg">
            <button
              onClick={() => setSelectedShipment(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white text-lg"
            >
              ✖
            </button>
            <h3 className="text-xl font-bold mb-4">
              Shipment Details — {formatShipmentId(selectedShipment.id)}
            </h3>
            <p><strong>Item:</strong> {selectedShipment.item}</p>
            <p><strong>Quantity:</strong> {selectedShipment.quantity}</p>
            <p><strong>Status:</strong> {selectedShipment.status}</p>
            <p><strong>Delivery Time:</strong> {formatDateTime(selectedShipment.timestamp)}</p>
            <p><strong>Transaction Hash:</strong> {selectedShipment.txHash || "--"}</p>

            <Timeline
              currentStep={
                selectedShipment.status === "Dispatched"
                  ? 0
                  : selectedShipment.status === "In-Transit"
                  ? 1
                  : selectedShipment.status === "Delivered"
                  ? 2
                  : 3
              }
              status={selectedShipment.status}
            />
          </div>
        </div>
      )}
    </div>
  );
}
