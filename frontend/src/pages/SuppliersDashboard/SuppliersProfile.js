// frontend/src/pages/SuppliersDashboard/Profile.js
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("company");
  const [showApiKey, setShowApiKey] = useState(false);
  const [companyInfo, setCompanyInfo] = useState({
    companyName: "FreshFoods Pvt. Ltd.",
    contactPerson: "Rajesh Sharma",
    email: "rajesh@freshfoods.com",
    phone: "+91-9876543210",
    address: "22 MG Road, Bengaluru, India",
    registrationId: "FFPL-2025",
  });

  const [walletInfo, setWalletInfo] = useState({
    walletAddress: "0x4B3A9E...D1C2",
    walletType: "MetaMask",
    network: "Ethereum Testnet (Goerli)",
    apiKey: "*********",
  });

  const [notifications, setNotifications] = useState({
    shipmentUpdates: { email: true, sms: true },
    delayedShipments: { email: true },
    smartContractConfirmation: { email: true },
    systemAnnouncements: { email: false },
  });

  const [security, setSecurity] = useState({
    twoFA: false,
    sessionHistory: [
      { ip: "192.168.0.1", date: "2025-10-15", browser: "Chrome" },
      { ip: "192.168.0.2", date: "2025-10-12", browser: "Firefox" },
    ],
  });

  return (
    <div className=" p-6 text-white bg-background-600 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Supplier Profile & Settings</h1>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-700 mb-6">
        {["company", "wallet", "notifications", "security", "danger"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-t-lg ${
              activeTab === tab ? "bg-blue-600 text-white" : "bg-background-500 text-gray-400"
            }`}
          >
            {tab === "company" && "Company Info"}
            {tab === "wallet" && "Wallet Info"}
            {tab === "notifications" && "Notifications"}
            {tab === "security" && "Security"}
            {tab === "danger" && "Danger Zone"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-background-500 p-6 rounded-xl">
        {/* Company Info */}
        {activeTab === "company" && (
          <div className="space-y-4">
            {Object.entries(companyInfo).map(([key, value]) => (
              <div key={key}>
                <label className="block text-gray-300 capitalize">{key.replace(/([A-Z])/g, " $1")}</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) =>
                    setCompanyInfo({ ...companyInfo, [key]: e.target.value })
                  }
                  className="w-full bg-background-400 rounded-lg p-2 mt-1 outline-none text-white"
                />
              </div>
            ))}
            <div className="flex gap-3 pt-4">
              <button className="bg-background-400 hover:bg-background-300 px-4 py-2 rounded-lg">
                ✏️ Edit Profile
              </button>
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg">
                💾 Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Wallet Info */}
        {activeTab === "wallet" && (
          <div className="space-y-4">
            {Object.entries(walletInfo).map(([key, value]) => (
              <div key={key}>
                <label className="block text-gray-300 capitalize">
                  {key === "apiKey" ? "API Key / Auth Token" : key.replace(/([A-Z])/g, " $1")}
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type={key === "apiKey" && !showApiKey ? "password" : "text"}
                    value={value}
                    readOnly
                    className="w-full bg-background-400 rounded-lg p-2 outline-none text-white"
                  />
                  {key === "apiKey" && (
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="text-gray-300"
                    >
                      {showApiKey ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-4 flex-wrap">
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg">
                🔗 Connect New Wallet
              </button>
              <button className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded-lg">
                🔐 Regenerate API Key
              </button>
              <button className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-lg">
                📋 Copy Address
              </button>
            </div>
          </div>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center gap-4">
                <span className="capitalize w-60">{key.replace(/([A-Z])/g, " $1")}</span>
                {Object.entries(value).map(([option, enabled]) => (
                  <label key={option} className="flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={(e) =>
                        setNotifications({
                          ...notifications,
                          [key]: { ...value, [option]: e.target.checked },
                        })
                      }
                    />
                    {option.toUpperCase()}
                  </label>
                ))}
              </div>
            ))}
            <div className="flex gap-3 pt-4">
              <button className="bg-background-400 hover:bg-background-300 px-4 py-2 rounded-lg">
                Cancel
              </button>
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Security */}
        {activeTab === "security" && (
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300">Change Password</label>
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg mt-2">
                Update Password
              </button>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-gray-300">Two-Factor Authentication (2FA)</label>
              <input
                type="checkbox"
                checked={security.twoFA}
                onChange={(e) =>
                  setSecurity({ ...security, twoFA: e.target.checked })
                }
              />
            </div>

            <div>
              <label className="text-gray-300">Session History</label>
              <ul className="mt-2 text-sm text-gray-300">
                {security.sessionHistory.map((s, idx) => (
                  <li key={idx}>
                    IP: {s.ip}, Date: {s.date}, Browser: {s.browser}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Danger Zone */}
        {activeTab === "danger" && (
          <div className="space-y-4">
            <p className="text-red-500">
              ⚠️ Danger Zone: Deleting your account is permanent!
            </p>
            <button className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg">
              Delete Account
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
