import React, { useState } from "react";
import { FaSave, FaBell, FaUserCog } from "react-icons/fa";

export default function AuditorProfile() {
  // Form state
  const [auditorInfo, setAuditorInfo] = useState({
    name: "Alice Johnson",
    email: "alice.johnson@auditcorp.com",
    phone: "+1 123 456 7890",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    inApp: true,
  });

  const handleInfoChange = (e) => {
    setAuditorInfo({ ...auditorInfo, [e.target.name]: e.target.value });
  };

  const handleNotificationChange = (type) => {
    setNotifications({ ...notifications, [type]: !notifications[type] });
  };

  const handleSave = () => {
    // Placeholder: call API or blockchain integration here
    alert("Auditor profile settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 mt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FaUserCog className="text-blue-400" /> Auditor Profile & Settings
        </h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          <FaSave /> Save Changes
        </button>
      </div>

      {/* Auditor Info Section */}
      <div className="bg-background-500 p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Auditor Information
        </h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Auditor Name</label>
            <input
              type="text"
              name="name"
              value={auditorInfo.name}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={auditorInfo.email}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={auditorInfo.phone}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-background-500 p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
          <FaBell className="text-yellow-400" /> Notification Preferences
        </h2>
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, value]) => (
            <label key={key} className="flex items-center gap-3 text-gray-300">
              <input
                type="checkbox"
                checked={value}
                onChange={() => handleNotificationChange(key)}
                className="w-4 h-4 accent-blue-500"
              />
              {key === "email"
                ? "Email Notifications"
                : key === "sms"
                ? "SMS Notifications"
                : "In-App Notifications"}
            </label>
          ))}
        </div>
      </div>

      {/* Export Preferences */}
      <div className="bg-background-500 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Export Preferences
        </h2>
        <p className="text-gray-400 text-sm mb-3">
          Configure automatic report exports.
        </p>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-gray-300">
            <input type="checkbox" className="w-4 h-4 accent-blue-500" /> Auto export weekly reports
          </label>
        </div>
      </div>
    </div>
  );
}
