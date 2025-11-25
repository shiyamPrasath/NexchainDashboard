// frontend/src/pages/SuppliersDashboard/Shipment.js
import React, { useEffect, useState } from "react";
import { FaSearch, FaPlus, FaEye, FaTimes } from "react-icons/fa";
import { ethers } from "ethers";
import {
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
} from "../../contracts/ShipmentContract";

export default function Shipments() {
  const [shipments, setShipments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [nextId, setNextId] = useState(null);

  // Connect to blockchain
  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  // Fetch shipments
  const fetchShipments = async () => {
    try {
      const contract = await getContractWithSigner();
      const raw = await contract.getShipments();
      const parsed = raw
        .filter((s) => s && Number(s.id.toString()) !== 0)
        .map((s) => {
          const status = s.status || "Dispatched";

          // Blockchain timestamp
          const ts = Number(s.timestamp.toString());
          const timestamp = ts === 0 ? null : new Date(ts * 1000);

          // Determine Dispatch display value
          let dispatchedTimeDisplay = s.dispatchedTime || "--";

          if (["Dispatched", "In-Transit", "Delayed"].includes(status)) {
            // Use blockchain timestamp if available, else fallback to initial dispatchedTime
            dispatchedTimeDisplay = timestamp
              ? timestamp.toLocaleString()
              : s.dispatchedTime || "--";
          } else if (["Delivered", "Confirmed"].includes(status)) {
            dispatchedTimeDisplay = "--";
          }

          return {
            id: Number(s.id.toString()),
            item: s.item,
            quantity: Number(s.quantity.toString()),
            dispatchedTime: dispatchedTimeDisplay, // for table column
            status,
            timestamp, // last blockchain update
          };
        })
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      setShipments(parsed);
    } catch (err) {
      console.error("fetchShipments:", err);
    }
  };

  // Fetch next shipment ID
  const fetchNextId = async () => {
    try {
      const contract = await getContractWithSigner();
      const id = await contract.nextId();
      setNextId(Number(id.toString()));
    } catch (err) {
      console.error("fetchNextId:", err);
    }
  };

  useEffect(() => {
    fetchShipments();
    fetchNextId();
  }, []);

  const formatShipmentId = (id) => `SHP-${String(id).padStart(3, "0")}`;

  // Filtered shipments based on search and status
  const filteredShipments = shipments.filter(
    (s) =>
      (s.id.toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.item.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "All" || s.status === statusFilter)
  );

  const statusColors = {
    Delivered: "bg-green-700 text-white",
    "In-Transit": "bg-yellow-600 text-white",
    Dispatched: "bg-blue-600 text-white",
    Confirmed: "bg-purple-600 text-white",
    Delayed: "bg-red-600 text-white", // added Delayed
  };

  // Handle Add Shipment (send to blockchain)
  const handleAddShipment = async (e) => {
    e.preventDefault();
    const form = e.target;
    setLoading(true);
    try {
      const contract = await getContractWithSigner();
      const dispatchedTime = new Date().toLocaleString();

      const tx = await contract.createShipment(
        form.item.value,
        Number(form.quantity.value),
        dispatchedTime
      );
      await tx.wait();

      alert(`Shipment ${formatShipmentId(nextId)} added successfully!`);
      setShowAddModal(false);
      form.reset();
      await fetchShipments();
      await fetchNextId();
    } catch (err) {
      console.error(err);
      alert("Error adding shipment. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 text-white bg-background-600 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Shipments Management</h1>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div className="flex items-center bg-background-500 rounded-lg px-3 py-2 w-72">
          <FaSearch className="mr-2" />
          <input
            type="text"
            placeholder="Search by ID (numbers only) or Item"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-background-500 rounded-lg px-3 py-2 text-sm outline-none"
          >
            <option>All</option>
            <option>Dispatched</option>
            <option>In-Transit</option>
            <option>Delivered</option>
            <option>Confirmed</option>
            <option>Delayed</option>
          </select>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-medium"
          >
            <FaPlus /> Add Shipment
          </button>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="overflow-x-auto bg-background-500 rounded-xl shadow">
        <table className="min-w-full divide-y divide-background-400 text-left">
          <thead className="bg-background-400 text-gray-300 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Shipment ID</th>
              <th className="px-6 py-3">Item</th>
              <th className="px-6 py-3">Quantity</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Dispatch</th>
              <th className="px-6 py-3">Timestamp</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-background-400 text-sm">
            {filteredShipments.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-400">
                  No shipments found
                </td>
              </tr>
            ) : (
              filteredShipments.map((s) => (
                <tr
                  key={s.id}
                  className="hover:bg-background-400 transition-all"
                >
                  <td className="px-6 py-3">{formatShipmentId(s.id)}</td>
                  <td className="px-6 py-3">{s.item}</td>
                  <td className="px-6 py-3">{s.quantity}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusColors[s.status] || "bg-gray-600 text-white"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-3">{s.dispatchedTime}</td>
                  <td className="px-6 py-3">
                    {s.timestamp?.toLocaleString() || "—"}
                  </td>
                  <td className="px-6 py-3 text-center">
                    <button
                      onClick={() => {
                        setSelectedShipment(s);
                        setShowDetailModal(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedShipment && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4">
          <div className="bg-background-300 rounded-xl w-full max-w-2xl p-6 relative">
            <button
              onClick={() => setShowDetailModal(false)}
              className="absolute top-4 right-4 text-gray-100"
            >
              <FaTimes />
            </button>
            <h2 className="text-xl font-bold mb-4">
              {selectedShipment.item} — Details
            </h2>
            <div className="space-y-2 text-sm">
              <p>Shipment ID: {formatShipmentId(selectedShipment.id)}</p>
              <p>Item: {selectedShipment.item}</p>
              <p>Quantity: {selectedShipment.quantity}</p>
              <p>Status: {selectedShipment.status}</p>
              <p>Dispatch Time: {selectedShipment.dispatchedTime}</p>
              <p>
                Blockchain Timestamp:{" "}
                {selectedShipment.timestamp?.toLocaleString() || "—"}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Add Shipment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4">
          <div className="bg-background-500 rounded-xl w-full max-w-2xl p-6 relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FaTimes />
            </button>
            <h2 className="text-xl font-bold mb-4">Add New Shipment</h2>
            <form onSubmit={handleAddShipment} className="space-y-4">
              <div>
                <label>Shipment ID</label>
                <input
                  type="text"
                  value={
                    nextId !== null ? formatShipmentId(nextId) : "Loading..."
                  }
                  readOnly
                  className="w-full bg-background-400 rounded-lg p-2 mt-1 outline-none text-gray-300 cursor-not-allowed"
                />
              </div>
              <div>
                <label>Item Name</label>
                <input
                  name="item"
                  required
                  className="w-full bg-background-400 rounded-lg p-2 mt-1 outline-none text-white"
                />
              </div>
              <div>
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  required
                  className="w-full bg-background-400 rounded-lg p-2 mt-1 outline-none text-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-background-400 hover:bg-background-300 px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg"
                >
                  {loading ? "⏳ Adding..." : "Add Shipment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
