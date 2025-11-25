import React, { useState } from "react";
import { FaCopy, FaWallet, FaKey, FaTruck, FaBell, FaEye } from "react-icons/fa";

const TransporterProfile = () => {
  const [walletConnected, setWalletConnected] = useState(false);
  const [apiKey, setApiKey] = useState("********");
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
  });

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const regenerateApiKey = () => {
    // Replace with real API key generation logic
    const newKey = Math.random().toString(36).substring(2, 12);
    setApiKey(newKey);
    alert("API key regenerated!");
  };

  return (
    <div className="min-h-screen p-8 bg-background-600 text-white space-y-8">
      <h1 className="text-3xl font-bold">Transporter Profile</h1>

      {/* A. Personal / Company Info */}
      <div className="bg-background-500 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Personal / Company Info</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400">Company Name</p>
            <p>LogiTrans Pvt Ltd</p>
          </div>
          <div>
            <p className="text-gray-400">Contact Person</p>
            <p>Anil Kumar</p>
          </div>
          <div>
            <p className="text-gray-400">Email</p>
            <p>anil@logitrans.com</p>
          </div>
          <div>
            <p className="text-gray-400">Phone</p>
            <p>+91-9876543210</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-400">Address</p>
            <p>10 Logistics Park, Delhi</p>
          </div>
        </div>
      </div>

      {/* B. Blockchain / Wallet Info */}
      <div className="bg-background-500 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Blockchain / Wallet Info</h2>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400">Wallet Address</p>
              <p>0x4B3A...D1C2</p>
            </div>
            <button onClick={() => copyToClipboard("0x4B3A...D1C2")} className="text-blue-400 hover:text-blue-300">
              <FaCopy />
            </button>
          </div>
          <div>
            <p className="text-gray-400">Wallet Type</p>
            <p>MetaMask</p>
          </div>
          <div>
            <p className="text-gray-400">Network</p>
            <p>Ethereum / Testnet</p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400">API Key</p>
              <p>{apiKey}</p>
            </div>
            <button onClick={regenerateApiKey} className="text-green-400 hover:text-green-300">
              <FaKey />
            </button>
          </div>
          <div className="col-span-2">
            <button
              onClick={() => setWalletConnected(!walletConnected)}
              className={`px-4 py-2 rounded-lg ${walletConnected ? "bg-green-600" : "bg-blue-600"}`}
            >
              {walletConnected ? "Wallet Connected" : "Connect Wallet"}
            </button>
          </div>
        </div>
      </div>

      {/* C. Vehicle / Route Info */}
      <div className="bg-background-500 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Vehicle / Route Info</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400">Vehicle Number</p>
            <p>DL01AB1234</p>
          </div>
          <div>
            <p className="text-gray-400">Vehicle Type</p>
            <p>Truck / Van</p>
          </div>
          <div className="col-span-2">
            <p className="text-gray-400">Assigned Routes</p>
            <p>Delhi → Mumbai</p>
          </div>
        </div>
      </div>

      {/* D. Security */}
      <div className="bg-background-500 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Security</h2>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-background-400 px-4 py-2 rounded-lg hover:bg-background-300 flex items-center gap-2">
            <FaKey /> Change Password
          </button>
          <button className="bg-background-400 px-4 py-2 rounded-lg hover:bg-background-300 flex items-center gap-2">
            <FaEye /> Enable 2FA
          </button>
        </div>
      </div>

      {/* E. Notifications */}
      <div className="bg-background-500 p-6 rounded-2xl shadow space-y-4">
        <h2 className="text-xl font-semibold">Notifications</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <p>Email Alerts</p>
            <input
              type="checkbox"
              checked={notifications.email}
              onChange={() => setNotifications({ ...notifications, email: !notifications.email })}
            />
          </div>
          <div className="flex items-center justify-between">
            <p>SMS Alerts</p>
            <input
              type="checkbox"
              checked={notifications.sms}
              onChange={() => setNotifications({ ...notifications, sms: !notifications.sms })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransporterProfile;
