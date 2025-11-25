import React from "react";
import { FaUsers, FaCubes, FaClipboardList, FaCog } from "react-icons/fa";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "124",
      icon: <FaUsers className="text-cyan-400 text-3xl" />,
      desc: "Across all roles",
    },
    {
      title: "Blockchain Transactions",
      value: "3,452",
      icon: <FaCubes className="text-indigo-400 text-3xl" />,
      desc: "Verified on chain",
    },
    {
      title: "Pending Approvals",
      value: "12",
      icon: <FaClipboardList className="text-yellow-400 text-3xl" />,
      desc: "User requests awaiting review",
    },
    {
      title: "System Health",
      value: "Stable",
      icon: <FaCog className="text-green-400 text-3xl" />,
      desc: "All services operational",
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">Admin Dashboard</h1>
        <p className="text-gray-400">
          Welcome back, Admin 👋 — Monitor user activity and blockchain operations.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-gray-700 shadow-lg hover:shadow-cyan-400/10 transition"
          >
            <div className="flex items-center justify-between">
              {s.icon}
              <h3 className="text-xl font-semibold">{s.title}</h3>
            </div>
            <p className="text-3xl font-bold mt-3">{s.value}</p>
            <p className="text-gray-400 text-sm mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Example Blockchain Overview */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-gray-700 shadow-md">
        <h2 className="text-2xl font-semibold text-indigo-400 mb-4">
          Recent Blockchain Activities
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-left">
                <th className="py-2 px-4">Tx ID</th>
                <th className="py-2 px-4">User</th>
                <th className="py-2 px-4">Action</th>
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-slate-800/50">
                <td className="py-2 px-4">0x5a6b...3de9</td>
                <td className="py-2 px-4">Supplier A</td>
                <td className="py-2 px-4">Shipment Recorded</td>
                <td className="py-2 px-4">2025-10-25</td>
                <td className="py-2 px-4 text-green-400">Confirmed</td>
              </tr>
              <tr className="hover:bg-slate-800/50">
                <td className="py-2 px-4">0x9cd2...7ba1</td>
                <td className="py-2 px-4">Transporter B</td>
                <td className="py-2 px-4">Delivery Update</td>
                <td className="py-2 px-4">2025-10-24</td>
                <td className="py-2 px-4 text-yellow-400">Pending</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
