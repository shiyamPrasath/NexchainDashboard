// frontend/src/pages/SuppliersDashboard/MainDashboard.js
import React, { useEffect, useState } from "react";
import { FaTruck } from "react-icons/fa";
import { ethers } from "ethers";
import {
  CONTRACT_ADDRESS,
  CONTRACT_ABI,
} from "../../contracts/ShipmentContract";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import DispatchedIcon from "../../assets/SVG/dispatched.svg";
import InTransitIcon from "../../assets/SVG/in-transit.svg";
import DeliveredIcon from "../../assets/SVG/delivered.svg";
import ConfirmedIcon from "../../assets/SVG/confirmed.svg";

export default function MainDashboard() {
  const [shipments, setShipments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackId, setTrackId] = useState("");
  const [trackedShipment, setTrackedShipment] = useState(null);

  const [form, setForm] = useState({
    shipmentId: "",
    item: "",
    quantity: "",
    dispatchedTime: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [dateFilter] = useState("all");
  const [chartFilter, setChartFilter] = useState("daily");
  const [chartData, setChartData] = useState([]);

  const statusSteps = [
    { label: "Dispatched", color: "bg-blue-500" },
    { label: "In-Transit", color: "bg-yellow-500" },
    { label: "Delivered", color: "bg-green-500" },
    { label: "Confirmed", color: "bg-purple-500" },
  ];

  const getContractWithSigner = async () => {
    if (!window.ethereum) throw new Error("MetaMask not installed");
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  };

  // Format shipment ID as SHP-XXX
  const formatShipmentId = (id) => {
    if (!id) return "SHP-000";
    return `SHP-${String(id).padStart(3, "0")}`;
  };

  const fetchShipments = async () => {
    try {
      const contract = await getContractWithSigner();
      const raw = await contract.getShipments();
      const parsed = raw
        .filter((s) => s && Number(s.id.toString()) !== 0)
        .map((s) => {
          const status = s.status || "Dispatched";
          const progressStep =
            status === "Dispatched"
              ? 0
              : status === "In-Transit"
              ? 1
              : status === "Delayed"
              ? 1.5 // halfway between In-Transit and Delivered
              : status === "Delivered"
              ? 2
              : 3;

          return {
            id: Number(s.id.toString()),
            item: s.item,
            quantity: Number(s.quantity.toString()),
            dispatchedTime: s.dispatchedTime,
            timestamp:
              Number(s.timestamp.toString()) === 0
                ? null
                : new Date(Number(s.timestamp.toString()) * 1000),
            status,
            progressStep,
          };
        })
        .sort((a, b) => b.timestamp - a.timestamp);
      setShipments(parsed);
    } catch (err) {
      console.error("fetchShipments:", err);
    }
  };

  const fetchNextId = async () => {
    try {
      const contract = await getContractWithSigner();
      const nextId = await contract.nextId();
      setForm((prev) => ({ ...prev, shipmentId: nextId.toString() }));
    } catch (err) {
      console.error("fetchNextId:", err);
    }
  };

  useEffect(() => {
    let data = [];

    if (chartFilter === "daily") {
      data = Array.from({ length: 24 }, (_, i) => {
        const hourShipments = shipments.filter(
          (s) => s.timestamp?.getHours() === i
        );
        return {
          hour: `${i}:00`,
          dispatched: hourShipments.filter((s) => s.progressStep === 0).length,
          inTransit: hourShipments.filter((s) => s.progressStep === 1).length,
          delivered: hourShipments.filter((s) => s.progressStep === 2).length,
          confirmed: hourShipments.filter((s) => s.progressStep === 3).length,
        };
      });
    } else if (chartFilter === "monthly") {
      data = Array.from({ length: 30 }, (_, i) => {
        const dayShipments = shipments.filter(
          (s) => s.timestamp?.getDate() === i + 1
        );
        return {
          day: i + 1,
          dispatched: dayShipments.filter((s) => s.progressStep === 0).length,
          inTransit: dayShipments.filter((s) => s.progressStep === 1).length,
          delivered: dayShipments.filter((s) => s.progressStep === 2).length,
          confirmed: dayShipments.filter((s) => s.progressStep === 3).length,
        };
      });
    } else if (chartFilter === "yearly") {
      data = Array.from({ length: 12 }, (_, i) => {
        const monthShipments = shipments.filter(
          (s) => s.timestamp?.getMonth() === i
        );
        return {
          month: i + 1,
          dispatched: monthShipments.filter((s) => s.progressStep === 0).length,
          inTransit: monthShipments.filter((s) => s.progressStep === 1).length,
          delivered: monthShipments.filter((s) => s.progressStep === 2).length,
          confirmed: monthShipments.filter((s) => s.progressStep === 3).length,
        };
      });
    }

    setChartData(data);
  }, [chartFilter, shipments]);

  useEffect(() => {
    fetchShipments();
    fetchNextId();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const numericQuantity = Number(form.quantity);
      if (isNaN(numericQuantity) || numericQuantity <= 0) {
        alert("Invalid Quantity");
        setLoading(false);
        return;
      }

      const contract = await getContractWithSigner();

      // Send transaction
      const tx = await contract.createShipment(
        form.item,
        numericQuantity,
        form.dispatchedTime
      );
      console.log("Transaction sent:", tx.hash);

      await tx.wait();
      console.log("Transaction confirmed");

      // Fetch latest shipment to get ID
      const allShipments = await contract.getShipments();
      const latest = allShipments[allShipments.length - 1];
      const shipmentId = Number(latest.id.toString());

      // Notify user
      setNotifications((prev) => [
        {
          id: Date.now(),
          text: `Shipment #${formatShipmentId(shipmentId)} added successfully`,
          type: "success",
        },
        ...prev,
      ]);

      // Reset form
      setForm({ shipmentId: "", item: "", quantity: "", dispatchedTime: "" });
      await fetchShipments();
      await fetchNextId();
      setCurrentPage(1);
    } catch (err) {
      console.error("Error in handleSubmit:", err);
      alert("Error sending transaction — check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleTrackShipment = async () => {
    if (!trackId) return;
    setTrackingLoading(true);
    try {
      const contract = await getContractWithSigner();
      const s = await contract.getShipment(Number(trackId));
      const id = Number(s[0].toString());
      if (id === 0) {
        setTrackedShipment(null);
        alert("Shipment not found or check Shipment ID");
        return;
      }

      setTrackedShipment({
        id,
        item: s[1],
        quantity: Number(s[2].toString()),
        dispatchedTime: s[3],
        timestamp:
          Number(s[4].toString()) === 0
            ? null
            : new Date(Number(s[4].toString()) * 1000),
        progressStep: Math.min(id % 4, 3),
      });
    } catch (err) {
      console.error(err);
      alert("Shipment not found");
      setTrackedShipment(null);
    } finally {
      setTrackingLoading(false);
    }
  };

  // Pagination & Filtering
  const filteredShipments = shipments.filter((s) => {
    if (!s.timestamp) return false;
    const now = new Date();
    switch (dateFilter) {
      case "today":
        return s.timestamp.toDateString() === now.toDateString();
      case "week":
        const weekAgo = new Date();
        weekAgo.setDate(now.getDate() - 7);
        return s.timestamp >= weekAgo;
      case "month":
        const monthAgo = new Date();
        monthAgo.setMonth(now.getMonth() - 1);
        return s.timestamp >= monthAgo;
      case "year":
        const yearAgo = new Date();
        yearAgo.setFullYear(now.getFullYear() - 1);
        return s.timestamp >= yearAgo;
      default:
        return true;
    }
  });

  const totalPages = Math.ceil(filteredShipments.length / itemsPerPage);
  const displayedShipments = filteredShipments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const total = shipments.length;
  const delivered = Math.floor(total / 2);
  const pending = total - delivered;
  const delayed = Math.max(0, total - delivered - 1);

  const [activePage, setActivePage] = useState(1);
  const activeItemsPerPage = 5;
  const totalActivePages = Math.ceil(
    filteredShipments.length / activeItemsPerPage
  );
  const activeShipments = filteredShipments.slice(
    (activePage - 1) * activeItemsPerPage,
    activePage * activeItemsPerPage
  );

  // Timeline component
  const Timeline = ({ currentStep, status }) => {
    const steps = [
      { label: "Dispatched", icon: DispatchedIcon },
      { label: "In-Transit", icon: InTransitIcon },
      { label: "Delivered", icon: DeliveredIcon },
      { label: "Confirmed", icon: ConfirmedIcon },
    ];

    const isDelayed = status === "Delayed";
    const progressPercent =
      steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;

    return (
      <div className="relative w-full flex flex-col items-center mt-4">
        {/* Progress bar */}
        <div className="relative w-full h-2 bg-gray-300 rounded-full">
          <div
            className={`absolute left-0 top-0 h-2 ${
              isDelayed ? "bg-red-500" : "bg-blue-500"
            } rounded-full transition-all duration-700 ease-in-out`}
            style={{ width: `${progressPercent}%` }}
          ></div>

          {/* Steps */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center -translate-y-1/2 z-10">
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentStep;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-full border-2 shadow-sm ${
                      isCompleted
                        ? isDelayed
                          ? "bg-red-500 border-red-500"
                          : "bg-white border-blue-500"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <img
                      src={step.icon}
                      alt={step.label}
                      className={`w-6 h-6 ${
                        isCompleted
                          ? isDelayed
                            ? "opacity-100 filter brightness-0 invert"
                            : "opacity-100"
                          : "opacity-70"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step labels */}
        <div className="flex justify-between w-full mt-8 text-sm font-medium">
          {steps.map((step, idx) => (
            <span
              key={idx}
              className={`${
                isDelayed
                  ? "text-red-500"
                  : idx <= currentStep
                  ? "text-blue-500"
                  : "text-gray-400"
              } text-center w-20`}
            >
              {step.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  // Chart Data
  useEffect(() => {
    let data = [];
    if (chartFilter === "daily") {
      data = Array.from({ length: 24 }, (_, i) => ({
        hour: `${i}:00`,
        shipments: shipments.filter((s) => s.timestamp?.getHours() === i)
          .length,
      }));
    } else if (chartFilter === "monthly") {
      data = Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        shipments: shipments.filter((s) => s.timestamp?.getDate() === i + 1)
          .length,
      }));
    } else if (chartFilter === "yearly") {
      data = Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        shipments: shipments.filter((s) => s.timestamp?.getMonth() === i)
          .length,
      }));
    }
    setChartData(data);
  }, [chartFilter, shipments]);

  return (
    <div className="min-h-screen bg-background-600 text-white font-body mt-10 space-y-6">
      <main className="overflow-auto">
        <h1 className="text-3xl font-bold ">Suppliers Dashboard</h1>
        {/* -------- KPI Cards -------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Pending", value: pending },
            { title: "Delivered", value: delivered },
            { title: "Total Shipments", value: total },
            { title: "Delayed", value: delayed },
          ].map((kpi, i) => (
            <div
              key={i}
              className="bg-background-500 rounded-2xl shadow p-6 text-center hover:bg-background-400 transition-all"
            >
              <h3 className="font-heading text-lg">{kpi.title}</h3>
              <p className="text-blue-400 text-3xl mt-2 font-bold">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* -------- Add & Track Shipment -------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Add Shipment */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl flex items-center gap-2">
              <FaTruck /> Add Shipment
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              {/* Shipment ID (Auto-generated) */}
              <div>
                <label className="block text-gray-400 mb-1">Shipment ID</label>
                <input
                  type="text"
                  value={
                    form.shipmentId
                      ? formatShipmentId(form.shipmentId)
                      : "Loading..."
                  }
                  readOnly
                  className="w-full p-3 bg-background-400 rounded-xl text-white opacity-70 cursor-not-allowed"
                />
              </div>

              {/* Item */}
              <div>
                <label className="block text-gray-400 mb-1">Item</label>
                <input
                  type="text"
                  name="item"
                  placeholder="Item name"
                  value={form.item}
                  onChange={(e) => setForm({ ...form, item: e.target.value })}
                  required
                  className="w-full p-3 bg-background-400 rounded-xl outline-none text-white"
                />
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-gray-400 mb-1">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="Enter quantity"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm({ ...form, quantity: e.target.value })
                  }
                  required
                  className="w-full p-3 bg-background-400 rounded-xl outline-none text-white"
                />
              </div>

              {/* Dispatch Time (Auto timestamp) */}
              <div>
                <label className="block text-gray-400 mb-1">
                  Dispatch Time
                </label>
                <input
                  type="text"
                  value={new Date().toLocaleString()}
                  readOnly
                  className="w-full p-3 bg-background-400 rounded-xl text-white opacity-70 cursor-not-allowed"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl mt-3"
              >
                {loading ? "⏳ Sending..." : "Add Shipment"}
              </button>
            </form>
          </div>

          {/* Track Shipment */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl flex items-center gap-2">
              <FaTruck /> Track Shipment
            </h3>
            <div className="flex gap-2 mt-4 mb-4">
              <input
                type="number"
                placeholder="Enter Shipment ID"
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                className="flex-1 p-3 bg-background-400 rounded-xl outline-none text-white"
              />
              <button
                onClick={handleTrackShipment}
                disabled={trackingLoading}
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-xl"
              >
                {trackingLoading ? "⏳ Tracking..." : "Track"}
              </button>
            </div>

            {trackedShipment && (
              <div className="mt-4 space-y-4">
                <p className="font-semibold">
                  Shipment {formatShipmentId(trackedShipment.id)}
                </p>

                <p>Item: {trackedShipment.item}</p>
                <p>Quantity: {trackedShipment.quantity}</p>
                <p>Dispatched Time: {trackedShipment.dispatchedTime}</p>
                <p>
                  Blockchain Timestamp:{" "}
                  {trackedShipment.timestamp?.toLocaleString() || "—"}
                </p>

                {/* Add a wrapper with padding-top for spacing */}
                <div className="pt-4">
                  <Timeline
                    currentStep={trackedShipment.progressStep}
                    status={trackedShipment.status} // ✅ correct variable
                    steps={[
                      { label: "Dispatched", icon: DispatchedIcon },
                      { label: "In-Transit", icon: InTransitIcon },
                      { label: "Delivered", icon: DeliveredIcon },
                      { label: "Confirmed", icon: ConfirmedIcon },
                    ]}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* -------- Recent Shipments & All Orders -------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Shipments */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-2">Recent Shipments</h3>
            <div className="flex gap-4 mb-4">
              {statusSteps.map((s, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span className={`w-4 h-4 rounded-full ${s.color}`}></span>
                  <span className="text-gray-300 text-sm">{s.label}</span>
                </div>
              ))}
            </div>

            {displayedShipments.map((s) => (
              <div
                key={s.id}
                className="flex justify-between items-center bg-background-400 rounded-xl p-3 mb-2"
              >
                <div>
                  <p className="font-semibold">{formatShipmentId(s.id)}</p>
                  <p className="text-sm text-gray-400">{s.item}</p>
                  <p className="text-xs text-gray-500">
                    {s.timestamp?.toLocaleString()}
                  </p>
                  <div className="flex gap-1 mt-2">
                    {statusSteps.map((step, idx) => (
                      <div
                        key={idx}
                        className={`w-4 h-4 rounded-full ${
                          idx <= s.progressStep ? step.color : "bg-gray-600"
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-xl text-sm bg-blue-500/20 text-blue-400">
                  Qty: {s.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* All Orders */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-4">All Orders</h3>
            <div className="flex gap-2 mb-4">
              {["daily", "monthly", "yearly"].map((f) => (
                <button
                  key={f}
                  onClick={() => setChartFilter(f)}
                  className={`px-3 py-1 rounded-xl text-sm ${
                    chartFilter === f
                      ? "bg-blue-600 text-white"
                      : "bg-background-400 text-gray-300"
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#555" strokeDasharray="5 5" />
                  <XAxis
                    dataKey={
                      chartFilter === "daily"
                        ? "hour"
                        : chartFilter === "monthly"
                        ? "day"
                        : "month"
                    }
                    tickFormatter={(value) => {
                      if (chartFilter === "daily") {
                        // Convert 24-hour to 12-hour format
                        const hour = parseInt(value);
                        const suffix = hour >= 12 ? "PM" : "AM";
                        const displayHour = hour % 12 === 0 ? 12 : hour % 12;
                        return `${displayHour} ${suffix}`;
                      } else if (chartFilter === "monthly") {
                        // Month names
                        const monthNames = [
                          "Jan",
                          "Feb",
                          "Mar",
                          "Apr",
                          "May",
                          "Jun",
                          "Jul",
                          "Aug",
                          "Sep",
                          "Oct",
                          "Nov",
                          "Dec",
                        ];
                        return monthNames[value - 1] || value;
                      } else if (chartFilter === "yearly") {
                        // Year labels (e.g., 2024, 2025)
                        return 2024 + value; // you can adjust the base year if needed
                      }
                      return value;
                    }}
                  />

                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="shipments"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* -------- Notifications & Active Shipments -------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Notifications */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-2">Notifications</h3>
            <div className="space-y-3 max-h-56 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-gray-400">No notifications yet</p>
              ) : (
                notifications.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-lg ${
                      note.type === "success"
                        ? "bg-green-800 text-green-100"
                        : "bg-yellow-800 text-yellow-100"
                    }`}
                  >
                    {note.text}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Shipments */}
          <div className="bg-background-500 rounded-2xl p-6 shadow">
            <h3 className="font-heading text-xl mb-6">Active Shipments</h3>
            {activeShipments.length === 0 && (
              <p className="text-gray-400">No active shipments.</p>
            )}
            {activeShipments.map((s) => (
              <div key={s.id} className="space-y-4 mb-6">
                <p className="mb-8 font-semibold">
                  Shipment #{formatShipmentId(s.id)}
                </p>
                <Timeline
                  currentStep={s.progressStep}
                  status={s.status} // ✅ pass shipment status!
                  steps={[
                    { label: "Dispatched", icon: DispatchedIcon },
                    { label: "In-Transit", icon: InTransitIcon },
                    { label: "Delivered", icon: DeliveredIcon },
                    { label: "Confirmed", icon: ConfirmedIcon },
                  ]}
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
