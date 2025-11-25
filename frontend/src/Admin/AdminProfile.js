// src/pages/Admin/AdminProfile.js
import React, { useState, useEffect } from "react";
import { FaUserCircle, FaEdit, FaTrashAlt, FaUserPlus } from "react-icons/fa";
import axios from "axios";

export default function AdminProfile() {
  const [formData, setFormData] = useState({
    name: "Admin User",
    email: "admin@nexchain.io",
    password: "",
  });

  const [admins, setAdmins] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", password: "" });
  const [editMode, setEditMode] = useState(false);
  const [selectedAdminId, setSelectedAdminId] = useState(null);

  // 🟢 Load all Admins only
  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/users");
      // ✅ Only show Admin users
      const adminUsers = res.data.filter((user) => user.role === "Admin");
      setAdmins(adminUsers);
    } catch (error) {
      console.error("❌ Error fetching admins:", error);
    }
  };

  // Profile data for the logged-in admin
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    alert("Profile updated successfully!");
  };

  // 🟢 Add or Edit Admin
  const handleSaveAdmin = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await axios.put(`http://localhost:5050/api/users/${selectedAdminId}`, {
          ...newAdmin,
          role: "Admin",
        });
      } else {
        await axios.post("http://localhost:5050/api/users", {
          ...newAdmin,
          role: "Admin",
          status: "Active",
        });
      }
      setIsModalOpen(false);
      setNewAdmin({ name: "", email: "", password: "" });
      setEditMode(false);
      fetchAdmins();
    } catch (err) {
      console.error("❌ Error saving admin:", err);
    }
  };

  // 🟠 Edit Admin
  const handleEditAdmin = (admin) => {
    setNewAdmin({
      name: admin.name,
      email: admin.email || "",
      password: admin.password || "",
    });
    setSelectedAdminId(admin._id);
    setEditMode(true);
    setIsModalOpen(true);
  };

  // 🔴 Delete Admin
  const handleDeleteAdmin = async (id) => {
    if (window.confirm("Delete this admin?")) {
      await axios.delete(`http://localhost:5050/api/users/${id}`);
      fetchAdmins();
    }
  };

  return (
    <div className="space-y-8">
      {/* 🧑‍💼 Admin Profile Section */}
      <div className="flex items-center gap-3">
        <FaUserCircle className="text-4xl text-cyan-400" />
        <h1 className="text-3xl font-bold text-cyan-400">Admin Profile</h1>
      </div>
      <p className="text-gray-400">
        Update your account details and manage other admin accounts.
      </p>

      <div className="bg-slate-900/60 p-8 rounded-2xl border border-gray-700 space-y-6 max-w-xl">
        <div>
          <label className="block text-gray-300 mb-2">Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-slate-800 text-white rounded-lg p-3 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-gray-300 mb-2">Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-slate-800 text-white rounded-lg p-3 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-gray-300 mb-2">New Password</label>
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-slate-800 text-white rounded-lg p-3 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
          />
        </div>

        <button
          onClick={handleSaveProfile}
          className="bg-cyan-600 hover:bg-cyan-700 px-6 py-3 rounded-xl text-white font-semibold transition"
        >
          Save Profile
        </button>
      </div>

      {/* 🧾 Manage Admins Table */}
      <div className="bg-slate-900/60 p-6 rounded-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-cyan-400">Manage Admins</h2>
          <button
            onClick={() => {
              setIsModalOpen(true);
              setEditMode(false);
              setNewAdmin({ name: "", email: "", password: "" });
            }}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg text-white"
          >
            <FaUserPlus /> Add Admin
          </button>
        </div>

        <table className="w-full text-sm text-gray-300 border-t border-gray-700">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="py-2 text-left px-3">Name</th>
              <th className="py-2 text-left px-3">Email</th>
              <th className="py-2 text-left px-3">Status</th>
              <th className="py-2 text-center px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-gray-500 py-4">
                  No admin users found.
                </td>
              </tr>
            ) : (
              admins.map((admin) => (
                <tr key={admin._id} className="border-b border-gray-800">
                  <td className="py-2 px-3">{admin.name}</td>
                  <td className="py-2 px-3">{admin.email || "admin@nexchain.io"}</td>
                  <td className="py-2 px-3 text-green-400">{admin.status}</td>
                  <td className="py-2 px-3 text-center flex gap-3 justify-center">
                    <button
                      onClick={() => handleEditAdmin(admin)}
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteAdmin(admin._id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <FaTrashAlt />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 🟣 Add/Edit Admin Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-gray-700 rounded-2xl p-8 w-full max-w-md text-white">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">
              {editMode ? "Edit Admin" : "Add New Admin"}
            </h2>
            <form onSubmit={handleSaveAdmin} className="space-y-4">
              <input
                placeholder="Name"
                value={newAdmin.name}
                onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg"
              />
              <input
                placeholder="Email"
                type="email"
                value={newAdmin.email}
                onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg"
              />
              <input
                placeholder="Password"
                type="password"
                value={newAdmin.password}
                onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg"
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-700"
                >
                  {editMode ? "Save Changes" : "Add Admin"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
