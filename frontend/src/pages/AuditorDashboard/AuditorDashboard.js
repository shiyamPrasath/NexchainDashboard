//pages/AuditorDashboard/AuditorDashboard.js
import React, { useState, useEffect } from "react";
import { FaTruck, FaClock, FaCheckCircle, FaBell } from "react-icons/fa";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../contracts/ShipmentContract";

const AuditorDashboard = () => {
  const [shipments, setShipments] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [supplierFilter, setSupplierFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchShipments();
  }, []);

  // ✅ Fetch shipments from blockchain
  const fetchShipments = async () => {
    try {
      if (!window.ethereum) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const data = await contract.getShipments();

      const parsed = data.map((s, i) => ({
        id: i + 1,
        item: s.item,
        quantity: Number(s.quantity.toString()),
        status: s.status,
        confirmedBy: s.receiver,
        supplier: s.sender,
        timestamp: new Date(Number(s.pickupTime) * 1000),
      }));

      setShipments(parsed);
      setFiltered(parsed);
      checkForDelayed(parsed);
    } catch (err) {
      console.error("Error loading shipments:", err);
    }
  };

  // ✅ Detect delayed shipments
  const checkForDelayed = (shipments) => {
    const delayed = shipments.filter((s) => s.status === "Delayed");
    if (delayed.length > 0) {
      setAlerts([{ message: `${delayed.length} delayed shipments detected this week.` }]);
    }
  };

  // ✅ Filters
  const applyFilters = () => {
    let result = [...shipments];

    if (supplierFilter) {
      result = result.filter((s) =>
        s.supplier.toLowerCase().includes(supplierFilter.toLowerCase())
      );
    }

    if (dateFilter) {
      const selectedDate = new Date(dateFilter);
      result = result.filter(
        (s) =>
          s.timestamp.toDateString() === selectedDate.toDateString()
      );
    }

    setFiltered(result);
  };

  // ✅ Compute KPIs
  const total = shipments.length;
  const delivered = shipments.filter((s) => s.status === "Delivered").length;
  const delayed = shipments.filter((s) => s.status === "Delayed").length;
  const onTimePercent = total ? ((delivered / total) * 100).toFixed(1) : 0;
  const delayedPercent = total ? ((delayed / total) * 100).toFixed(1) : 0;

  const latest5 = filtered.slice(-5).reverse();

  return (
    <div className="text-white p-8 mt-10">
      <h1 className="text-3xl font-bold mb-6">Auditor Dashboard</h1>

      {/* Notifications */}
      {alerts.length > 0 && (
        <div className="bg-red-900/30 border border-red-600 text-red-300 p-4 rounded-xl mb-6">
          <h3 className="font-bold flex items-center gap-2">
            <FaBell /> Notifications
          </h3>
          <ul className="list-disc ml-6 mt-2">
            {alerts.map((a, idx) => (
              <li key={idx}>{a.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center gap-4">
          <FaTruck className="text-blue-400 text-3xl" />
          <div>
            <h2 className="text-sm text-gray-400">Total Shipments Audited</h2>
            <p className="text-2xl font-bold">{total}</p>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center gap-4">
          <FaCheckCircle className="text-green-400 text-3xl" />
          <div>
            <h2 className="text-sm text-gray-400">On-time Deliveries %</h2>
            <p className="text-2xl font-bold">{onTimePercent}%</p>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center gap-4">
          <FaClock className="text-yellow-400 text-3xl" />
          <div>
            <h2 className="text-sm text-gray-400">Delayed Shipments %</h2>
            <p className="text-2xl font-bold">{delayedPercent}%</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <input
          type="text"
          placeholder="Filter by Supplier..."
          value={supplierFilter}
          onChange={(e) => setSupplierFilter(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded-lg outline-none"
        />
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded-lg outline-none"
        />
        <button
          onClick={applyFilters}
          className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg"
        >
          Apply Filters
        </button>
        <button
          onClick={() => {
            setSupplierFilter("");
            setDateFilter("");
            setFiltered(shipments);
          }}
          className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg"
        >
          Reset
        </button>
      </div>

      {/* Recent Audit Logs */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Recent Audit Logs</h2>
        <table className="w-full text-left border-collapse text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Item</th>
              <th className="py-2 px-3">Qty</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Confirmed By</th>
            </tr>
          </thead>
          <tbody>
            {latest5.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No audit logs available
                </td>
              </tr>
            ) : (
              latest5.map((s, idx) => (
                <tr
                  key={idx}
                  className="border-b border-gray-700 hover:bg-gray-700/30 transition-all"
                >
                  <td className="py-2 px-3">{s.id}</td>
                  <td className="py-2 px-3">{s.item}</td>
                  <td className="py-2 px-3">{s.quantity}</td>
                  <td
                    className={`py-2 px-3 font-semibold ${
                      s.status === "Delivered"
                        ? "text-green-400"
                        : s.status === "Delayed"
                        ? "text-yellow-400"
                        : "text-gray-400"
                    }`}
                  >
                    {s.status}
                  </td>
                  <td className="py-2 px-3">
                    {s.confirmedBy || "Hotel Manager"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditorDashboard;
