import { CONTRACT_ADDRESS, CONTRACT_ABI } from "../../contracts/ShipmentContract";
import { ethers } from "ethers";
import React, { useEffect, useState } from "react";
import { FaSearch, FaBell } from "react-icons/fa";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function HotelInventory() {
  const [inventory, setInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [view, setView] = useState("table"); // table | analytics

 
  

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        // Fetch confirmed shipments
        const confirmedShipments = await getConfirmedShipments();
  
        // Define min levels (can be dynamic or from user settings)
        const minLevels = {
          Rice: 150,
          Flour: 50,
          Sugar: 20,
          Oil: 50,
          Salt: 80
        };
  
        const inv = computeInventory(confirmedShipments, minLevels);
        setInventory(inv);
  
        // Generate alerts
        const lowStock = inv.filter(i => i.stock < i.min);
        setAlerts(lowStock.map(i => ({
          message: `⚠ ${i.item} is below minimum stock (${i.stock}/${i.min})`
        })));
      } catch (err) {
        console.error("fetchInventory:", err);
      }
    };
  
    fetchInventory();
  }, []);
  

  const getStatus = (item) => {
    if (item.stock === 0) return { text: "Out of Stock", color: "text-red-500" };
    if (item.stock < item.min)
      return { text: "Low Stock", color: "text-yellow-400" };
    return { text: "OK", color: "text-green-400" };
  };
  

  const filteredInventory = inventory.filter((i) =>
    i.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConfirmedShipments = async () => {
    if (!window.ethereum) return [];
  
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
  
    const rawShipments = await contract.getShipments();
    return rawShipments
      .filter(s => s.status === "Confirmed" || s.status === "Delivered")
      .map(s => ({
        item: s.item,
        quantity: Number(s.quantity.toString())
      }));
  };

  const computeInventory = (confirmedShipments) => {
    const stockMap = {};
  
    // Group quantities by item
    confirmedShipments.forEach((sh) => {
      if (!stockMap[sh.item]) stockMap[sh.item] = 0;
      stockMap[sh.item] += sh.quantity;
    });
  
    // Build items with dynamic min-level + random usage trends for analytics
    return Object.entries(stockMap).map(([item, stock]) => {
      let min = 0;
  
      if (stock < 100) min = 50; // two-digit
      else if (stock < 1000) min = 500; // three-digit
      else if (stock < 10000) min = 1000; // four-digit
      else min = stock * 0.1; // fallback for huge numbers
  
      // Generate fake weekly usage data (simulate consumption)
      const usageTrend = Array.from({ length: 6 }, () =>
        Math.floor(Math.random() * (stock / 10 + 5))
      );
  
      return {
        item,
        stock,
        min,
        usageTrend,
      };
    });
  };
  
  // ✅ Calculate Top Used Items safely
  const getTopUsedItems = (inventory) => {
    if (!inventory || inventory.length === 0) return [];
    return inventory
      .map((i) => ({
        item: i.item,
        avgUsage:
          i.usageTrend.length > 0
            ? i.usageTrend.reduce((a, b) => a + b, 0) / i.usageTrend.length
            : 0,
      }))
      .sort((a, b) => b.avgUsage - a.avgUsage)
      .slice(0, 5);
  };
  
  

  const topUsedItems = getTopUsedItems(inventory);

  return (
    <div className="min-h-screen bg-background-600 text-white p-8 mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Hotel Inventory</h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setView("table")}
            className={`px-4 py-2 rounded-lg ${
              view === "table" ? "bg-blue-600" : "bg-background-400"
            }`}
          >
            Inventory Table
          </button>
          <button
            onClick={() => setView("analytics")}
            className={`px-4 py-2 rounded-lg ${
              view === "analytics" ? "bg-blue-600" : "bg-background-400"
            }`}
          >
            Analytics
          </button>
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="bg-red-900/30 border border-red-600 text-red-300 p-4 rounded-xl mb-6">
          <h3 className="font-bold flex items-center gap-2">
            <FaBell /> Alerts
          </h3>
          <ul className="list-disc ml-6 mt-2">
            {alerts.map((a, idx) => (
              <li key={idx}>{a.message}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Inventory Table View */}
      {view === "table" && (
        <>
          {/* Search */}
          <div className="flex items-center bg-background-400 rounded-lg px-3 py-2 w-72 mb-4">
            <FaSearch className="mr-2" />
            <input
              type="text"
              placeholder="Search Item..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none w-full text-sm text-white"
            />
          </div>

          {/* Table */}
          <div className="bg-background-500 rounded-2xl p-6 shadow overflow-auto">
            <table className="w-full text-left text-gray-300 border-collapse">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-2 px-2">Item</th>
                  <th className="py-2 px-2">Current Stock</th>
                  <th className="py-2 px-2">Min Level</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 px-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-6 text-gray-400"
                    >
                      No inventory items found
                    </td>
                  </tr>
                ) : (
                  filteredInventory.map((item, idx) => {
                    const status = getStatus(item);
                    return (
                      <tr
                        key={idx}
                        className="border-b border-gray-700 hover:bg-background-400 transition-all"
                      >
                        <td className="py-2 px-2">{item.item}</td>
                        <td className="py-2 px-2">{item.stock}</td>
                        <td className="py-2 px-2">{item.min}</td>
                        <td className={`py-2 px-2 font-semibold ${status.color}`}>
                          {status.text}
                        </td>
                        <td className="py-2 px-2">
                          {item.stock < item.min ? (
                            <button className="bg-yellow-600 hover:bg-yellow-500 text-white text-sm px-3 py-1 rounded-xl">
                              Reorder
                            </button>
                          ) : (
                            <button className="bg-gray-700 text-gray-400 px-3 py-1 rounded-xl cursor-not-allowed">
                              OK
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Analytics View */}
      {view === "analytics" && (
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Weekly Inventory Consumption Trends
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={inventory.map((i) => ({ item: i.item, usage: i.usageTrend.slice(-1)[0] }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="item" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="usage" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Top Used Items</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topUsedItems}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="item" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgUsage" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
