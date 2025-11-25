// src/NavBar/SideNavbar.js
import React from "react";
import {
  FaHome,
  FaUserCog,
  FaSignOutAlt,
  FaUsers,
  FaClipboardList,
  FaCog,
  FaCubes,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function SideNavbar({ role }) {
  const navigate = useNavigate();

  // Define navigation items for each role
  const navItemsByRole = {
    Admin: [
      { name: "Dashboard", icon: <FaHome />, path: "/AdminDashboard" },
      { name: "User Management", icon: <FaUsers />, path: "/AdminDashboard/UserManagement" },
      { name: "Blockchain Logs", icon: <FaCubes />, path: "/AdminDashboard/BlockchainLogs" },
      { name: "System Settings", icon: <FaCog />, path: "/AdminDashboard/Settings" },
      { name: "Profile", icon: <FaUserCog />, path: "/AdminDashboard/Profile" },
    ],

    Supplier: [
      { name: "Dashboard", icon: <FaHome />, path: "/SuppliersDashboard" },
      { name: "Shipments", icon: <FaClipboardList />, path: "/SuppliersDashboard/Shipment" },
      { name: "Profile & Settings", icon: <FaUserCog />, path: "/SuppliersDashboard/Profile" },
    ],

    Transporter: [
      { name: "Dashboard", icon: <FaHome />, path: "/TransporterDashboard" },
      { name: "Shipments", icon: <FaClipboardList />, path: "/TransporterDashboard/Shipment" },
      { name: "Profile & Settings", icon: <FaUserCog />, path: "/TransporterDashboard/Profile" },
    ],

    HotelManager: [
      { name: "Dashboard", icon: <FaHome />, path: "/HotelManagerDashboard" },
      { name: "Shipments", icon: <FaClipboardList />, path: "/HotelManagerDashboard/Shipments" },
      { name: "Inventory", icon: <FaCubes />, path: "/HotelManagerDashboard/Inventory" },
      { name: "Suppliers", icon: <FaUsers />, path: "/HotelManagerDashboard/Suppliers" },
      { name: "Profile & Settings", icon: <FaUserCog />, path: "/HotelManagerDashboard/Profile" },
    ],

    Auditor: [
      { name: "Dashboard", icon: <FaHome />, path: "/AuditorDashboard" },
      { name: "Audit Logs / Reports", icon: <FaClipboardList />, path: "/AuditorDashboard/AuditLogs" },
      { name: "Suppliers", icon: <FaUsers />, path: "/AuditorDashboard/Suppliers" },
      { name: "Profile & Settings", icon: <FaUserCog />, path: "/AuditorDashboard/Profile" },
    ],
  };

  const navItems = navItemsByRole[role] || [];

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    navigate("/auth");
  };
  return (
    <div className="fixed top-0 left-0 h-full w-64 bg-gray-900 text-white shadow-2xl flex flex-col justify-between">
      {/* ---- Top Section ---- */}
      <div>
        {/* Logo / Header */}
        <div className="p-6 py-8 text-h5 tracking-wide border-b border-gray-800 text-center font-semibold">
          {role} Panel
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col p-4 py-8 mt-4 space-y-8">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className="flex items-center gap-4 w-full text-left p-3 rounded-xl hover:bg-gray-800 transition-all text-gray-300 hover:text-white"
            >
              <span className="text-h4">{item.icon}</span>
              <span className="text-subhead">{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* ---- Bottom Section ---- */}
      <div className="p-4 border-t border-gray-800 flex flex-col gap-3">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full p-3 rounded-xl bg-gray-800 hover:bg-red-600 hover:text-white transition-all"
        >
          <FaSignOutAlt className="text-lg" />
          <span className="font-medium">Logout</span>
        </button>

        <div className="text-xs text-gray-500 text-center mt-2">
          © {new Date().getFullYear()} NexChain
        </div>
      </div>
    </div>
  );
}
