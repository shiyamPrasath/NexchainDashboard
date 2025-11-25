import React, { useState, useEffect } from "react";
import Select from "react-select";
import { ethers } from "ethers";
import { FaTruck, FaFilter, FaFileCsv, FaFilePdf } from "react-icons/fa";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../contracts/ShipmentContract";
import { saveAs } from "file-saver";
import Papa from "papaparse";
import jsPDF from "jspdf";
import "jspdf-autotable";

// Utility for formatting timestamps
const formatDate = (timestamp) => {
  if (!timestamp) return "—";

  const date = new Date(Number(timestamp) * 1000);

  const day = String(date.getDate()).padStart(2, "0");
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", 
                      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // convert 0 -> 12 for AM

  return `${day}-${month}-${year}, ${hours}:${minutes} ${ampm}`;
};


export default function TransporterShipment() {
  const [shipments, setShipments] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [sortBy, setSortBy] = useState("shipmentId");
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const [selectedShipment, setSelectedShipment] = useState(null);
  const [status, setStatus] = useState("Dispatched");
  const [notes, setNotes] = useState("");
  const [updating, setUpdating] = useState(false);

  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  const fetchShipments = async () => {
    try {
      const contract = await getContractWithSigner();
      const data = await contract.getShipments();

      const parsed = data
  .filter((s) => Number(s.id.toString()) !== 0)
  .map((s) => {
    const status = s.status || "Dispatched";

    // Blockchain timestamp (last status update)
    const ts = Number(s.timestamp?.toString()) || 0;
    const lastUpdateTime = ts ? new Date(ts * 1000) : null;

    // Pickup Time = last status update timestamp
    const pickupTime = lastUpdateTime ? lastUpdateTime.getTime() / 1000 : null;

    // ETA = Pickup Time + random 1-5 hours
    let eta = null;
    if (pickupTime) {
      const hoursToAdd = Math.floor(Math.random() * 5) + 1; // 1–5 hours
      eta = pickupTime + hoursToAdd * 3600; // in seconds
    }

    return {
      id: Number(s.id.toString()),
      item: s.item,
      quantity: Number(s.quantity.toString()),
      status,
      pickupTime,
      eta,
      supplier: s.supplier,
      hotel: s.hotel,
      notes: s.notes,
      txHash: s.txHash || "",
    };
  })
  .sort((a, b) => a.id - b.id);


      setShipments(parsed);
      setFiltered(parsed);
    } catch (err) {
      console.error("Error fetching shipments:", err);
    }
  };

  useEffect(() => {
    fetchShipments();
  }, []);

  // Filtering
  useEffect(() => {
    let list = [...shipments];

    if (filterStatus) {
      list = list.filter((s) => s.status === filterStatus);
    }

    if (sortBy === "eta") {
      list.sort((a, b) => a.eta - b.eta);
    } else if (sortBy === "status") {
      list.sort((a, b) => a.status.localeCompare(b.status));
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    setFiltered(list);
    setPage(1);
  }, [filterStatus, sortBy, shipments]);

  // Pagination
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  // --- Update Shipment Status ---
  const handleUpdateStatus = async () => {
    try {
      if (!selectedShipment) return alert("Select a shipment first");
      const contract = await getContractWithSigner();
      setUpdating(true);
      const tx = await contract.updateShipmentStatus(selectedShipment.id, status);
      await tx.wait();
      alert(`Shipment ${selectedShipment.id} updated to ${status}`);
      setNotes("");
      fetchShipments();
    } catch (err) {
      console.error("Error updating shipment:", err);
    } finally {
      setUpdating(false);
    }
  };

  // --- Export CSV ---
  const exportCSV = () => {
    const csv = Papa.unparse(shipments);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    saveAs(blob, "shipments.csv");
  };

  // --- Export PDF ---
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Transporter Shipments", 14, 15);
    const table = shipments.map((s) => [
      `SHP-${String(s.id).padStart(3, "0")}`,
      s.item,
      s.quantity,
      s.status,
      formatDate(s.pickupTime),
      formatDate(s.eta),
    ]);
    doc.autoTable({
      head: [["Shipment ID", "Item", "Quantity", "Status", "Pickup Time", "ETA"]],
      body: table,
    });
    doc.save("shipments.pdf");
  };

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Transporter Shipments</h1>
        <div className="flex gap-4">
          <button onClick={exportCSV} className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg">
            <FaFileCsv /> Export CSV
          </button>
          <button onClick={exportPDF} className="flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg">
            <FaFilePdf /> Export PDF
          </button>
        </div>
      </div>

      {/* A. All Assigned Shipments Table */}
      <div className="bg-background-500 rounded-2xl p-6 shadow">
        <div className="flex justify-between mb-4">
          <div className="flex items-center gap-3">
            <FaFilter className="text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-background-400 px-3 py-2 rounded-lg text-white outline-none"
            >
              <option value="">All Statuses</option>
              <option value="Dispatched">Dispatched</option>
              <option value="In-Transit">In-Transit</option>
              <option value="Delivered">Delivered</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-background-400 px-3 py-2 rounded-lg text-white outline-none"
            >
              <option value="shipmentId">Sort by ID</option>
              <option value="eta">Sort by ETA</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
          <p className="text-gray-400 text-sm">{filtered.length} total shipments</p>
        </div>

        <table className="w-full text-left text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-3 px-2">Shipment ID</th>
              <th className="py-3 px-2">Item</th>
              <th className="py-3 px-2">Quantity</th>
              <th className="py-3 px-2">Status</th>
              <th className="py-3 px-2">Pickup Time</th>
              <th className="py-3 px-2">ETA</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((s) => (
              <tr
                key={s.id}
                onClick={() => setSelectedShipment(s)}
                className={`border-b border-gray-800 hover:bg-background-400 cursor-pointer ${
                  selectedShipment?.id === s.id ? "bg-background-400" : ""
                }`}
              >
                <td className="py-3 px-2 font-medium">{`SHP-${String(s.id).padStart(3, "0")}`}</td>
                <td className="py-3 px-2">{s.item}</td>
                <td className="py-3 px-2">{s.quantity}</td>
                <td className="py-3 px-2">{s.status}</td>
                <td className="py-3 px-2">{formatDate(s.pickupTime)}</td>
                <td className="py-3 px-2">{formatDate(s.eta)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-lg ${
                  page === i + 1 ? "bg-blue-600 text-white" : "bg-background-400 text-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* B. Update Shipment Status Form */}
      <div className="bg-background-500 rounded-2xl p-6 shadow">
        <h2 className="text-xl font-semibold mb-4">Update Shipment Status</h2>
        <div className="mb-3">
          <label className="block mb-1 text-gray-300">Select Shipment</label>
          <Select
            options={shipments.map((s) => ({
              value: s.id,
              label: `SHP-${String(s.id).padStart(3, "0")} - ${s.item} (${s.status})`,
            }))}
            onChange={(opt) => {
              const found = shipments.find((s) => s.id === opt.value);
              setSelectedShipment(found);
            }}
            placeholder="Search & select shipment"
            styles={{
              control: (base) => ({ ...base, backgroundColor: "#414141", color: "#fff" }),
              menu: (base) => ({ ...base, backgroundColor: "#1F2937" }),
              singleValue: (base) => ({ ...base, color: "#fff" }),
              input: (base) => ({ ...base, color: "#fff" }),
              placeholder: (base) => ({ ...base, color: "#9CA3AF" }),
            }}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-gray-300">Choose Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-3 rounded-xl bg-background-400 text-white outline-none"
            >
              <option value="Dispatched">Dispatched</option>
              <option value="In-Transit">In-Transit</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 text-gray-300">Add Notes</label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional checkpoint or remarks"
              className="w-full p-3 rounded-xl bg-background-400 text-white outline-none"
            />
          </div>
        </div>
        <button
          onClick={handleUpdateStatus}
          disabled={updating}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 mt-4 rounded-xl text-white"
        >
          {updating ? "Updating..." : "Submit Update"}
        </button>
      </div>
    </div>
  );
}
