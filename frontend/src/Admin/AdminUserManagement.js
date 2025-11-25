//frontend/src/Admin/AdminUserManagement.js
import React, { useState, useEffect } from "react";
import {
  FaUserPlus,
  FaSearch,
  FaTimes,
  FaEye,
  FaEyeSlash,
  FaTrashAlt,
  FaEdit,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function AdminUserManagement() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [newUser, setNewUser] = useState({
    name: "",
    role: "Supplier",
    password: "",
    status: "Active",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/users");
      setUsers(res.data);
    } catch (error) {
      console.error("❌ Error fetching users:", error);
    }
  };

  // 🟢 ADD OR UPDATE USER
  const handleSaveUser = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        // Update existing user
        await axios.put(`http://localhost:5050/api/users/${selectedUserId}`, newUser);
      } else {
        // Add new user
        await axios.post("http://localhost:5050/api/users", newUser);
      }
      setIsModalOpen(false);
      setNewUser({ name: "", role: "Supplier", password: "", status: "Active" });
      setIsEditMode(false);
      fetchUsers();
    } catch (error) {
      console.error("❌ Error saving user:", error);
    }
  };

  // 🟠 EDIT USER
  const handleEdit = (user) => {
    setNewUser({
      name: user.name,
      role: user.role,
      password: user.password || "",
      status: user.status,
    });
    setSelectedUserId(user._id);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  // 🔴 DELETE USER
  const handleDelete = async (userId) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5050/api/users/${userId}`);
      fetchUsers();
    } catch (error) {
      console.error("❌ Error deleting user:", error);
    }
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* ---------- Header ---------- */}
      <div>
        <h1 className="text-3xl font-bold text-cyan-400">User Management</h1>
        <p className="text-gray-400">
          Manage user accounts, roles, and access privileges.
        </p>
      </div>

      {/* ---------- Search & Add Button ---------- */}
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-gray-700">
        <div className="flex items-center gap-3">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-white placeholder-gray-500"
          />
        </div>
        <button
          onClick={() => {
            setIsModalOpen(true);
            setIsEditMode(false);
            setNewUser({ name: "", role: "Supplier", password: "", status: "Active" });
          }}
          className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-xl transition"
        >
          <FaUserPlus />
          Add User
        </button>
      </div>

      {/* ---------- Users Table ---------- */}
      <div className="overflow-x-auto bg-slate-900/60 border border-gray-700 rounded-2xl">
        <table className="w-full text-sm text-gray-300">
          <thead className="border-b border-gray-700 text-gray-400">
            <tr>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">User Name</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user, index) => (
              <motion.tr
                key={user._id}
                className="border-b border-gray-800 hover:bg-slate-800/40"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <td className="py-3 px-4">{user.userId || index + 1}</td>
                <td className="py-3 px-4">{user.name}</td>
                <td className="py-3 px-4">{user.role}</td>
                <td
                  className={`py-3 px-4 font-medium ${
                    user.status === "Active" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {user.status}
                </td>
                <td className="py-3 px-4 text-center flex justify-center gap-3">
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="text-red-400 hover:text-red-300 flex items-center gap-1"
                  >
                    <FaTrashAlt /> Delete
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------- Modal (Add/Edit User) ---------- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-slate-900 border border-gray-700 rounded-2xl p-8 w-full max-w-md text-white shadow-2xl"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-cyan-400">
                  {isEditMode ? "Edit User" : "Add New User"}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <FaTimes />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveUser} className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-1"> User Name</label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) =>
                      setNewUser({ ...newUser, name: e.target.value })
                    }
                    required
                    className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({ ...newUser, role: e.target.value })
                    }
                    className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                  >
                    <option>Admin</option>
                    <option>Supplier</option>
                    <option>Transporter</option>
                    <option>Hotel Manager</option>
                    <option>Auditor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Password / PIN</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={newUser.password}
                      onChange={(e) =>
                        setNewUser({ ...newUser, password: e.target.value })
                      }
                      required
                      className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 outline-none pr-10"
                      placeholder="Enter temporary password or PIN"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-cyan-400"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-1">Status</label>
                  <select
                    value={newUser.status}
                    onChange={(e) =>
                      setNewUser({ ...newUser, status: e.target.value })
                    }
                    className="w-full p-3 bg-slate-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 outline-none"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition"
                  >
                    {isEditMode ? "Save Changes" : "Add User"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
