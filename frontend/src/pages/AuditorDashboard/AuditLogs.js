//pages/AuditorDashboard/AuditLogs.js
import React, { useEffect, useState } from "react";
import { FaSearch, FaFilePdf, FaFileCsv, FaClock } from "react-icons/fa";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../contracts/ShipmentContract";
import jsPDF from "jspdf";
import "jspdf-autotable";
import Papa from "papaparse";

export default function AuditLogs() {
  const [shipments, setShipments] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchShipments();
  }, []);

  // ✅ Fetch blockchain shipments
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
        supplier: s.sender,
        transporter: s.transporter,
        receiver: s.receiver,
        status: s.status,
        createdAt: new Date(Number(s.pickupTime) * 1000).toLocaleString(),
        updates: [
          { time: "9:00 AM", event: "Supplier Created" },
          { time: "12:00 PM", event: "Transporter In-Transit" },
          { time: "3:30 PM", event: "Delivered" },
          { time: "4:00 PM", event: "Manager Confirmed" },
        ],
      }));

      setShipments(parsed);
      setFiltered(parsed);
    } catch (err) {
      console.error("Error loading audit logs:", err);
    }
  };

  // ✅ Search & filter
  useEffect(() => {
    let result = shipments;

    if (searchTerm) {
      result = result.filter((s) =>
        s.item.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((s) => s.status === statusFilter);
    }

    setFiltered(result);
  }, [searchTerm, statusFilter, shipments]);

  // ✅ Export to PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Audit Logs Report", 14, 16);
    const tableData = filtered.map((s) => [
      s.id,
      s.item,
      s.quantity,
      s.status,
      s.supplier,
      s.receiver,
      s.createdAt,
    ]);
    doc.autoTable({
      head: [["ID", "Item", "Qty", "Status", "Supplier", "Receiver", "Created At"]],
      body: tableData,
      startY: 20,
    });
    doc.save("AuditLogs_Report.pdf");
  };

  // ✅ Export to CSV
  const exportCSV = () => {
    const csv = Papa.unparse(filtered);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "AuditLogs_Report.csv";
    link.click();
  };

  return (
    <div className="text-white p-8 mt-10">
      <h1 className="text-3xl font-bold mb-4">Audit Logs & Reports</h1>
      <p className="text-gray-400 mb-6">
        View blockchain-verified shipment and transaction records here.
      </p>

      {/* Search and Filter Section */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center bg-gray-800 rounded-lg px-3 py-2 w-72">
          <FaSearch className="mr-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none text-white w-full"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-gray-800 text-white p-2 rounded-lg"
        >
          <option value="All">All Status</option>
          <option value="Created">Created</option>
          <option value="In-Transit">In-Transit</option>
          <option value="Delivered">Delivered</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Delayed">Delayed</option>
        </select>

        <button
          onClick={exportPDF}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg"
        >
          <FaFilePdf /> Export PDF
        </button>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg"
        >
          <FaFileCsv /> Export CSV
        </button>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg mb-8 overflow-auto">
        <table className="w-full text-left border-collapse text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 px-3">ID</th>
              <th className="py-2 px-3">Item</th>
              <th className="py-2 px-3">Qty</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Supplier</th>
              <th className="py-2 px-3">Receiver</th>
              <th className="py-2 px-3">Created At</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No audit records found.
                </td>
              </tr>
            ) : (
              filtered.map((s, idx) => (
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
                  <td className="py-2 px-3">{s.supplier}</td>
                  <td className="py-2 px-3">{s.receiver}</td>
                  <td className="py-2 px-3">{s.createdAt}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Shipment Timeline (Static Example) */}
      <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Shipment Timeline Example</h2>

        <div className="relative pl-6 border-l border-gray-600 space-y-4">
          {[
            { time: "9:00 AM", event: "Supplier Created" },
            { time: "12:00 PM", event: "Transporter In-Transit" },
            { time: "3:30 PM", event: "Delivered" },
            { time: "4:00 PM", event: "Manager Confirmed" },
          ].map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <FaClock className="text-blue-400 mt-1" />
              <div>
                <p className="font-semibold text-white">{step.time}</p>
                <p className="text-gray-400 text-sm">{step.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
