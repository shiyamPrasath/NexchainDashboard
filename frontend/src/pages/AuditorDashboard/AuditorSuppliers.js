import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AuditorSuppliers() {
  const [suppliers, setSuppliers] = useState([]);

  // Mock fetch data (replace with API / blockchain data)
  useEffect(() => {
    const fetchSuppliers = async () => {
      const data = [
        { name: "FreshFoods", totalShipments: 20, onTime: 96, delays: 1, rating: 4 },
        { name: "OrganicMart", totalShipments: 15, onTime: 90, delays: 2, rating: 3 },
        { name: "QuickSupply", totalShipments: 30, onTime: 85, delays: 5, rating: 4 },
      ];
      setSuppliers(data);
    };

    fetchSuppliers();
  }, []);

  return (
    <div className="min-h-screen text-white p-8 mt-10">
      <h1 className="text-3xl font-bold mb-4">Suppliers Performance Review</h1>
      <p className="mb-6 text-gray-400">
        Evaluate suppliers’ reliability, delivery records, and ratings for audit.
      </p>

      {/* Supplier Table */}
      <div className="overflow-auto mb-10 bg-background-500 rounded-2xl p-6 shadow">
        <table className="w-full text-gray-300 border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 px-2 text-left">Supplier</th>
              <th className="py-2 px-2 text-left">Total Shipments</th>
              <th className="py-2 px-2 text-left">On-time %</th>
              <th className="py-2 px-2 text-left">Delays</th>
              <th className="py-2 px-2 text-left">Rating</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-700 hover:bg-background-400 transition-all"
              >
                <td className="py-2 px-2">{s.name}</td>
                <td className="py-2 px-2">{s.totalShipments}</td>
                <td className="py-2 px-2">{s.onTime}%</td>
                <td className="py-2 px-2">{s.delays}</td>
                <td className="py-2 px-2">{'★'.repeat(s.rating) + '☆'.repeat(5 - s.rating)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delay Trends Graph */}
      <div className="bg-background-500 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">Delay Trends per Supplier</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={suppliers} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="delays" fill="#facc15" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
