import React from "react";
import { Routes, Route } from "react-router-dom";
import SideNavbar from "../NavBar/SideNavbar";
import TopNavbar from "../NavBar/TopNavBar";

// Import Admin Pages
import AdminDashboard from "../Admin/AdminDashboard";
import AdminUserManagement from "../Admin/AdminUserManagement";
import AdminBlockchainLogs from "../Admin/AdminBlockchainLogs";
import AdminSettings from "../Admin/AdminSettings";
import AdminProfile from "../Admin/AdminProfile";

// Supplier Pages
import SuppliersDashboard from "../pages/SuppliersDashboard/SuppliersDashboard";
import SuppliersShipment from "../pages/SuppliersDashboard/SuppliersShipment";
import SuppliersProfile from "../pages/SuppliersDashboard/SuppliersProfile";

// Transporter Pages
import TransporterDashboard from "../pages/TransporterDashboard/TransporterDashboard";
import TransporterShipment from "../pages/TransporterDashboard/TransporterShipment";
import TransporterProfile from "../pages/TransporterDashboard/TransporterProfile";

// Hotel Manager Pages
import HotelManagerDashboard from "../pages/HotelDashboard/HotelManagerDashboard";
import HotelShipments from "../pages/HotelDashboard/HotelShipments";
import HotelInventory from "../pages/HotelDashboard/HotelInventory";
import HotelSuppliers from "../pages/HotelDashboard/HotelSuppliers";
import HotelProfile from "../pages/HotelDashboard/HotelProfile";

// Auditor pages
import AuditorDashboard from "../pages/AuditorDashboard/AuditorDashboard";
import AuditLogs from "../pages/AuditorDashboard/AuditLogs";
import AuditorSuppliers from "../pages/AuditorDashboard/AuditorSuppliers";
import AuditorProfile from "../pages/AuditorDashboard/AuditorProfile";

export default function DashboardLayout({ role }) {
  return (
    <div className="min-h-screen flex bg-gray-950 text-white">
      <SideNavbar role={role} />
      <div className="flex-1 ml-64 flex flex-col">
        <TopNavbar />
        <main className="flex-1 mt-16 overflow-y-auto p-6">
          <Routes>
            {/* ========== ADMIN ROUTES ========== */}
            {role === "Admin" && (
              <>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/UserManagement" element={<AdminUserManagement />} />
                <Route path="/BlockchainLogs" element={<AdminBlockchainLogs />} />
                <Route path="/Settings" element={<AdminSettings />} />
                <Route path="/Profile" element={<AdminProfile />} />
              </>
            )}

            {role === "Supplier" && (
              <>
                <Route path="/" element={<SuppliersDashboard />} />
                <Route path="/Shipment" element={<SuppliersShipment />} />
                <Route path="/Profile" element={<SuppliersProfile />} />
              </>
            )}
            {role === "Transporter" && (
              <>
                <Route path="/" element={<TransporterDashboard />} />
                <Route path="/Shipment" element={<TransporterShipment />} />
                <Route path="/Profile" element={<TransporterProfile />} />
              </>
            )}
            {role === "HotelManager" && (
              <>
                <Route path="/" element={<HotelManagerDashboard />} />
                <Route path="/Shipments" element={<HotelShipments />} />
                <Route path="/Inventory" element={<HotelInventory />} />
                <Route path="/Suppliers" element={<HotelSuppliers />} />
                <Route path="/Profile" element={<HotelProfile />} />
              </>
            )}

            {role === "Auditor" && (
              <>
                <Route path="/" element={<AuditorDashboard />} />
                <Route path="/AuditLogs" element={<AuditLogs />} />
                <Route path="/Suppliers" element={<AuditorSuppliers />} />
                <Route path="/Profile" element={<AuditorProfile />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </div>
  );
}
