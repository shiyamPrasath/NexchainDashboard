import React, { useState, useEffect } from "react";
import { FaSearch, FaStar, FaChartLine } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function HotelSuppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [view, setView] = useState("table"); // "table" | "analytics"

  // Mock supplier data — replace with API / blockchain data
  const supplierData = [
    {
      name: "FreshFoods Pvt Ltd",
      shipments: 15,
      onTime: 95,
      issues: 1,
      rating: 4.8,
      monthlyReliability: [95, 94, 96, 97, 98, 95],
    },
    {
      name: "AgroSupply Co.",
      shipments: 10,
      onTime: 88,
      issues: 2,
      rating: 4.2,
      monthlyReliability: [85, 88, 90, 87, 89, 88],
    },
    {
      name: "OrganicWorld",
      shipments: 22,
      onTime: 99,
      issues: 0,
      rating: 5,
      monthlyReliability: [99, 100, 98, 99, 99, 100],
    },
    {
      name: "CityGrocers",
      shipments: 8,
      onTime: 70,
      issues: 3,
      rating: 3.8,
      monthlyReliability: [75, 70, 68, 72, 74, 70],
    },
  ];

  useEffect(() => {
    setSuppliers(supplierData);
  }, []);

  // Filter suppliers by name
  const filteredSuppliers = suppliers.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Convert rating to stars
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    return (
      <span className="text-yellow-400">
        {"★".repeat(fullStars)}
        {halfStar ? "½" : ""}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 mt-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Supplier Performance</h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setView("table")}
            className={`px-4 py-2 rounded-lg ${
              view === "table" ? "bg-blue-600" : "bg-background-400"
            }`}
          >
            Table View
          </button>
          <button
            onClick={() => setView("analytics")}
            className={`px-4 py-2 rounded-lg ${
              view === "analytics" ? "bg-blue-600" : "bg-background-400"
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Table View */}
      {view === "table" && (
        <div className="space-y-6">
          {/* Search bar */}
          <div className="flex items-center bg-background-400 rounded-lg px-3 py-2 w-72">
            <FaSearch className="mr-2" />
            <input
              type="text"
              placeholder="Search supplier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-sm text-white"
            />
          </div>

          {/* Supplier Table */}
          <div className="bg-background-500 rounded-2xl p-6 shadow overflow-auto">
            <table className="w-full text-left text-gray-300 border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2 px-2">Supplier</th>
                  <th className="py-2 px-2">Shipments</th>
                  <th className="py-2 px-2">On-time %</th>
                  <th className="py-2 px-2">Quality Issues</th>
                  <th className="py-2 px-2">Rating</th>
                  <th className="py-2 px-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSuppliers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-6 text-center text-gray-400"
                    >
                      No suppliers found
                    </td>
                  </tr>
                ) : (
                  filteredSuppliers.map((s, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-700 hover:bg-background-400 transition-all"
                    >
                      <td className="py-2 px-2 font-semibold">{s.name}</td>
                      <td className="py-2 px-2">{s.shipments}</td>
                      <td
                        className={`py-2 px-2 ${
                          s.onTime >= 90
                            ? "text-green-400"
                            : s.onTime >= 75
                            ? "text-yellow-400"
                            : "text-red-400"
                        }`}
                      >
                        {s.onTime}%
                      </td>
                      <td className="py-2 px-2 text-center">{s.issues}</td>
                      <td className="py-2 px-2">{renderStars(s.rating)}</td>
                      <td className="py-2 px-2 text-center">
                        <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-xl text-sm">
                          View History
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Analytics View */}
      {view === "analytics" && (
        <div className="space-y-10 mt-4">
          {/* Chart 1: On-time vs Delayed */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FaChartLine /> On-time vs Delayed Deliveries
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={suppliers}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="onTime" fill="#22c55e" name="On-Time %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Chart 2: Reliability Over Time */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FaChartLine /> Supplier Reliability Over Time
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                {suppliers.map((s, idx) => (
                  <Line
                    key={idx}
                    data={s.monthlyReliability.map((val, i) => ({
                      month: `M${i + 1}`,
                      reliability: val,
                    }))}
                    dataKey="reliability"
                    name={s.name}
                    strokeWidth={2}
                    stroke={`hsl(${(idx * 80) % 360}, 70%, 60%)`}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
