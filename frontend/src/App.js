import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Layout/LandingPage";
import AuthPage from "./Landingpage/AuthPage";
import DashboardLayout from "./Layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* ✅ Protected Dashboard Routes */}
        <Route
          path="/AdminDashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout role="Admin" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/SuppliersDashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout role="Supplier" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/TransporterDashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout role="Transporter" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/HotelManagerDashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout role="HotelManager" />
            </ProtectedRoute>
          }
        />

        <Route
          path="/AuditorDashboard/*"
          element={
            <ProtectedRoute>
              <DashboardLayout role="Auditor" />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
