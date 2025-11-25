// frontend/src/components/TopNavbar.js
import React from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";

export default function TopNavbar() {
  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-background-500 text-white flex items-center justify-between px-6 shadow-md z-20">
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-xl bg-background-400 text-white placeholder-gray-400 focus:outline-none"
          />
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <FaBell className="text-gray-300 hover:text-white cursor-pointer" />
        <FaUserCircle className="text-gray-300 hover:text-white cursor-pointer text-2xl" />
      </div>
    </div>
  );
}
