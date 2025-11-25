import React, { useState } from "react";
import { FaBell, FaSave, FaUserCog } from "react-icons/fa";

export default function HotelProfile() {
  // Form states
  const [hotelInfo, setHotelInfo] = useState({
    name: "BlueSky Hotel",
    managerName: "John Doe",
    email: "john.doe@bluesky.com",
    phone: "+1 987 654 3210",
  });

  const [thresholds, setThresholds] = useState([
    { item: "Rice", limit: 150, unit: "kg" },
    { item: "Detergent", limit: 10, unit: "bottles" },
    { item: "Cooking Oil", limit: 20, unit: "litres" },
  ]);

  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    inApp: true,
  });

  const handleInfoChange = (e) => {
    setHotelInfo({ ...hotelInfo, [e.target.name]: e.target.value });
  };

  const handleThresholdChange = (index, value) => {
    const updated = [...thresholds];
    updated[index].limit = value;
    setThresholds(updated);
  };

  const handleNotificationChange = (type) => {
    setNotifications({ ...notifications, [type]: !notifications[type] });
  };

  const handleSave = () => {
    // This would typically trigger an API or blockchain update
    alert("Profile settings saved successfully!");
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 mt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FaUserCog className="text-blue-400" /> Hotel Profile & Settings
        </h1>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          <FaSave /> Save Changes
        </button>
      </div>

      {/* Profile Section */}
      <div className="bg-background-500 p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Hotel Information
        </h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Hotel Name</label>
            <input
              type="text"
              name="name"
              value={hotelInfo.name}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Manager Name</label>
            <input
              type="text"
              name="managerName"
              value={hotelInfo.managerName}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={hotelInfo.email}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={hotelInfo.phone}
              onChange={handleInfoChange}
              className="w-full bg-background-400 p-2 rounded-lg outline-none"
            />
          </div>
        </div>
      </div>

      {/* Threshold Section */}
      <div className="bg-background-500 p-6 rounded-2xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Low Stock Thresholds
        </h2>
        <table className="w-full text-gray-300 border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2 text-left px-2">Item</th>
              <th className="py-2 text-left px-2">Threshold</th>
              <th className="py-2 text-left px-2">Unit</th>
            </tr>
          </thead>
          <tbody>
            {thresholds.map((t, index) => (
              <tr key={index} className="border-b border-gray-700">
                <td className="py-2 px-2">{t.item}</td>
                <td className="py-2 px-2">
                  <input
                    type="number"
                    value={t.limit}
                    onChange={(e) =>
                      handleThresholdChange(index, e.target.value)
                    }
                    className="w-24 bg-background-400 p-1 rounded-lg outline-none text-center"
                  />
                </td>
                <td className="py-2 px-2">{t.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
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

      {/* Optional Blockchain Section */}
      <div className="bg-background-500 p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
          Blockchain & API Integration
        </h2>
        <p className="text-gray-400 text-sm mb-3">
          Configure blockchain wallet or API key for smart contract confirmation.
        </p>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Enter wallet address or API key"
            className="flex-1 bg-background-400 p-2 rounded-lg outline-none"
          />
          <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg">
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}
