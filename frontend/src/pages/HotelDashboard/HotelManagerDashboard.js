// frontend/src/pages/HotelDashboard/HotelManagerDashboard.js
import React, { useEffect, useState } from "react";
import { FaBoxes, FaTruck, FaCheckCircle, FaSearch } from "react-icons/fa";
import { ethers } from "ethers";
import {
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
} from "../../contracts/ShipmentContract";
import DispatchedIcon from "../../assets/SVG/dispatched.svg";
import InTransitIcon from "../../assets/SVG/in-transit.svg";
import DeliveredIcon from "../../assets/SVG/delivered.svg";
import ConfirmedIcon from "../../assets/SVG/confirmed.svg";

export default function HotelManagerDashboard() {
  // Inventory & Blockchain state
  const [inventory, setInventory] = useState([
    { item: "Rice", quantity: 200, threshold: 50 },
    { item: "Beverages", quantity: 50, threshold: 20 },
    { item: "Linens", quantity: 300, threshold: 100 },
  ]);
  const [shipments, setShipments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  // For Active Shipments filter & pagination
  const [activeSearch, setActiveSearch] = useState("");
  const [activeStatus, setActiveStatus] = useState("Delivered"); // default Confirmed
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Search & filter for pending confirmations
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Delivered"); // default Confirmed shipments

  // Cancel delivery
const handleCancelDelivery = async (id) => {
  const contract = await getContractWithSigner();
  const tx = await contract.cancelDelivery(id);
  await tx.wait();
  fetchShipments();
};

// Confirm delivery (keep this one only)
const handleConfirmDelivery = async (id) => {
  setLoading(true);
  try {
    const contract = await getContractWithSigner();

    // Update shipment status to "Confirmed" on blockchain
    const tx = await contract.updateShipmentStatus(id, "Confirmed");
    await tx.wait();

    // UI notification after success
    setNotifications((prev) => [
      {
        id: Date.now(),
        text: `Shipment #${formatShipmentId(id)} confirmed on blockchain`,
        type: "success",
      },
      ...prev,
    ]);

    fetchShipments(); // refresh data
  } catch (err) {
    console.error("Error confirming delivery:", err);
    alert("Error confirming delivery on blockchain");
  } finally {
    setLoading(false);
  }
};


  

  // Blockchain contract helper
  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  // Fetch all shipments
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
          dispatchedTime: s.dispatchedTime,
          timestamp:
            Number(s.timestamp.toString()) === 0
              ? null
              : new Date(Number(s.timestamp.toString()) * 1000),
          status: s.status || "Dispatched",
        }))
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      setShipments(parsed);
    } catch (err) {
      console.error("fetchShipments:", err);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  
  

  // Formatting helpers
  const formatShipmentId = (id) => `SHP-${String(id).padStart(3, "0")}`;

  const statusColors = {
    Delivered: "bg-green-700 text-white",
    "In-Transit": "bg-yellow-600 text-white",
    Dispatched: "bg-blue-600 text-white",
    Confirmed: "bg-purple-600 text-white",
    Delayed: "bg-red-600 text-white",
  };

  // Filtered lists
  const filteredPending = shipments.filter((s) => {
    const matchesSearch =
      s.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.item.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ? true : s.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const filteredActiveShipments = shipments.filter((s) => {
    const matchesSearch =
      s.id.toString().toLowerCase().includes(activeSearch.toLowerCase()) ||
      s.item.toLowerCase().includes(activeSearch.toLowerCase());

    const matchesStatus =
      activeStatus === "All" ? true : s.status === activeStatus;

    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredActiveShipments.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentActiveShipments = filteredActiveShipments.slice(
    startIdx,
    startIdx + itemsPerPage
  );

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
      <div className="relative w-full flex flex-col items-center mt-4">
        <div className="relative w-full h-2 bg-gray-300 rounded-full mt-8">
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
                    className={`w-12 h-12 flex items-center justify-center rounded-full border-2 shadow-sm ${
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
                      className={`w-6 h-6 ${
                        isCompleted
                          ? isDelayed
                            ? "opacity-100 filter brightness-0 invert"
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

        <div className="flex justify-between w-full mt-8 text-sm font-medium">
          {steps.map((step, idx) => (
            <span
              key={idx}
              className={`${
                isDelayed
                  ? "text-red-500"
                  : idx <= currentStep
                  ? "text-blue-500"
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

  // Low stock items
  const lowStockItems = inventory.filter((i) => i.quantity <= i.threshold);

  return (
    <div className="min-h-screen bg-background-600 text-white font-body mt-10 space-y-6 p-8">
      <main className="overflow-auto">
        <h1 className="text-3xl font-bold mb-6">Hotel Manager Dashboard</h1>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-background-500 rounded-2xl shadow p-6 text-center hover:bg-background-400 transition-all">
            <h3 className="font-heading text-lg">Current Inventory Value</h3>
            <p className="text-blue-400 text-3xl mt-2 font-bold">₹50,000</p>
          </div>
          <div className="bg-background-500 rounded-2xl shadow p-6 text-center hover:bg-background-400 transition-all">
            <h3 className="font-heading text-lg">Pending Deliveries</h3>
            <p className="text-yellow-400 text-3xl mt-2 font-bold">
              {filteredPending.length}
            </p>
          </div>
          <div className="bg-background-500 rounded-2xl shadow p-6 text-center hover:bg-background-400 transition-all">
            <h3 className="font-heading text-lg">Completed Deliveries</h3>
            <p className="text-green-400 text-3xl mt-2 font-bold">12</p>
          </div>
          <div className="bg-background-500 rounded-2xl shadow p-6 text-center hover:bg-background-400 transition-all">
            <h3 className="font-heading text-lg">Low Stock Alerts</h3>
            <p className="text-red-400 text-3xl mt-2 font-bold">
              {lowStockItems.map((i) => i.item).join(", ") || "None"}
            </p>
          </div>
        </div>

        {/* Inventory & Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full p-6">
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-4">Inventory Snapshot</h3>
            <table className="w-full text-left text-gray-300 border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2 px-2">Item</th>
                  <th className="py-2 px-2">Quantity</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((i, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-gray-700 ${
                      i.quantity <= i.threshold ? "bg-red-800/50" : ""
                    }`}
                  >
                    <td className="py-2 px-2">{i.item}</td>
                    <td className="py-2 px-2">{i.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-4">Notifications</h3>
            <ul className="space-y-2">
              {notifications.length === 0 ? (
                <li className="text-gray-400">No notifications</li>
              ) : (
                notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`p-2 rounded-xl ${
                      n.type === "success" ? "bg-green-700/40" : "bg-red-700/40"
                    }`}
                  >
                    {n.text}
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        {/* Pending Confirmations */}
        <div className="bg-background-500 rounded-2xl p-6 shadow">
          <h3 className="font-heading text-xl mb-4">Pending Confirmations</h3>

          {/* Search & Filter: Left-Right aligned */}
          <div className="flex justify-between items-center mb-4">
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
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-background-400 rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option>Confirmed</option>
              <option>All</option>
              <option>Dispatched</option>
              <option>In-Transit</option>
              <option>Delivered</option>
              <option>Delayed</option>
            </select>
          </div>

          {/* Table */}
          <table className="w-full text-left text-gray-300 border-collapse ">
            <thead>
              <tr className="border-b border-gray-700 bg-background-400 text-gray-300 uppercase ">
                <th className="py-2 px-2">Shipment ID</th>
                <th className="py-2 px-2">Item</th>
                <th className="py-2 px-2">Quantity</th>
                <th className="py-2 px-2">Status</th>
                <th className="py-2 px-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPending.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-400">
                    No pending deliveries
                  </td>
                </tr>
              ) : (
                filteredPending.map((s) => (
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
                    <td className="py-2 px-2">
                      <div className="flex gap-2">
                        <button
                          disabled={loading}
                          onClick={() => handleConfirmDelivery(s.id)}
                          className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded-lg text-white"
                        >
                          Confirm
                        </button>
                        <button
                          disabled={loading}
                          onClick={() => handleCancelDelivery(s.id)}
                          className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded-lg text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Active Shipments */}
        <div className="bg-background-500 rounded-2xl p-6 shadow mt-6">
          <h3 className="font-heading text-xl mb-4">Active Shipments</h3>

          {/* Search & Filter */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center bg-background-400 rounded-lg px-3 py-2 w-72">
              <FaSearch className="mr-2" />
              <input
                type="text"
                placeholder="Search by ID or Item"
                value={activeSearch}
                onChange={(e) => setActiveSearch(e.target.value)}
                className="bg-transparent outline-none w-full text-sm text-white"
              />
            </div>

            <select
              value={activeStatus}
              onChange={(e) => setActiveStatus(e.target.value)}
              className="bg-background-400 rounded-lg px-3 py-2 text-sm outline-none"
            >
              <option>Confirmed</option>
              <option>All</option>
              <option>Dispatched</option>
              <option>In-Transit</option>
              <option>Delivered</option>
              <option>Delayed</option>
            </select>
          </div>

          {/* Active Shipments List */}
          {currentActiveShipments.length === 0 ? (
            <p className="text-gray-400">No active shipments found.</p>
          ) : (
            currentActiveShipments.map((s) => (
              <div
                key={s.id}
                className="space-y-2 mb-4 p-3 border border-gray-700 rounded-xl"
              >
                <p className="font-semibold">
                  {formatShipmentId(s.id)} - {s.item}
                </p>
                <p>Qty: {s.quantity}</p>
                <Timeline
                  currentStep={
                    s.status === "Dispatched"
                      ? 0
                      : s.status === "In-Transit"
                      ? 1
                      : s.status === "Delayed"
                      ? 1.5
                      : s.status === "Delivered"
                      ? 2
                      : 3
                  }
                  status={s.status}
                />
              </div>
            ))
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 space-x-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded-md ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
