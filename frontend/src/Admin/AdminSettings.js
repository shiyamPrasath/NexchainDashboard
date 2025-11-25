// src/pages/Admin/AdminSettings.js
import React, { useState } from "react";

export default function AdminSettings() {
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-cyan-400">System Settings</h1>
      <p className="text-gray-400">
        Configure admin preferences and system behavior.
      </p>

      {/* Theme Settings */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-gray-700 space-y-4">
        <h2 className="text-xl font-semibold text-white">Appearance</h2>
        <div className="flex items-center justify-between">
          <span>Theme Mode:</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="bg-slate-800 text-white rounded-lg p-2"
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-gray-700 space-y-4">
        <h2 className="text-xl font-semibold text-white">Notifications</h2>
        <div className="flex items-center justify-between">
          <span>Email Alerts</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="w-5 h-5 accent-cyan-500"
          />
        </div>
      </div>

      {/* Save Button */}
      <button className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl text-white font-semibold transition">
        Save Changes
      </button>
    </div>
  );
}
