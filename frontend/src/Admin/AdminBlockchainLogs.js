// src/pages/Admin/AdminBlockchainLogs.js
import React from "react";
import { FaCubes } from "react-icons/fa";

export default function AdminBlockchainLogs() {
  const logs = [
    {
      hash: "0x8ac9...23f4",
      user: "Supplier A",
      action: "Shipment Added",
      date: "2025-10-25 10:34 AM",
      status: "Confirmed",
    },
    {
      hash: "0x7fa1...89de",
      user: "Transporter B",
      action: "Delivery Update",
      date: "2025-10-25 09:12 AM",
      status: "Pending",
    },
    {
      hash: "0x1dc8...77af",
      user: "Auditor D",
      action: "Audit Log Accessed",
      date: "2025-10-24 05:40 PM",
      status: "Confirmed",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <FaCubes className="text-indigo-400 text-3xl" />
        <h1 className="text-3xl font-bold text-indigo-400">
          Blockchain Logs
        </h1>
      </div>
      <p className="text-gray-400">
        View verified blockchain transactions and audit trails.
      </p>

      <div className="overflow-x-auto bg-slate-900/60 border border-gray-700 rounded-2xl shadow-md">
        <table className="w-full text-sm text-gray-300">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="py-3 px-4 text-left">Transaction Hash</th>
              <th className="py-3 px-4 text-left">User</th>
              <th className="py-3 px-4 text-left">Action</th>
              <th className="py-3 px-4 text-left">Timestamp</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i} className="border-b border-gray-800 hover:bg-slate-800/50">
                <td className="py-3 px-4 font-mono text-cyan-400">
                  {log.hash}
                </td>
                <td className="py-3 px-4">{log.user}</td>
                <td className="py-3 px-4">{log.action}</td>
                <td className="py-3 px-4">{log.date}</td>
                <td
                  className={`py-3 px-4 font-medium ${
                    log.status === "Confirmed"
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {log.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
