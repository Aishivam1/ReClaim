import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import StaffDashboard from "./pages/staff/Dashboard";

import Login from "./pages/auth/Login";
import FoundItems from "./pages/student/FoundItems";
import FoundItemDetails from "./pages/student/FoundItemDetails";
import ClaimItem from "./pages/student/ClaimItem";
import MyClaims from "./pages/student/MyClaims";
import Claims from "./pages/staff/Claims";
import ClaimDetails from "./pages/staff/ClaimDetails";
import CreateFoundItem from "./pages/staff/CreateFoundItem";
import EditFoundItem from "./pages/staff/EditFoundItem";
import DeliveryItem from "./pages/staff/DeliveryItem"; // Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import Reports from "./pages/admin/Reports";
import Categories from "./pages/admin/Categories";
import ProtectedRoute from "./components/common/ProtectedRoute";

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass mb-3">
        404
      </p>
      <h1 className="font-display text-3xl font-medium text-ink mb-2">
        This ticket doesn't exist
      </h1>
      <p className="text-ink/60">
        The page you're looking for was never logged.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-parchment">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/found-items" replace />} />
          <Route
            path="/found-items/create"
            element={
              <ProtectedRoute>
                <CreateFoundItem />
              </ProtectedRoute>
            }
          />
          <Route
            path="/found-items/:id/edit"
            element={
              <ProtectedRoute allowedRoles={["STAFF", "ADMIN"]}>
                <EditFoundItem />
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff/dashboard"
            element={
              <ProtectedRoute allowedRoles={["STAFF", "ADMIN"]}>
                <StaffDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/found-items"
            element={
              <ProtectedRoute>
                <FoundItems />
              </ProtectedRoute>
            }
          />
          <Route
            path="/found-items/:id"
            element={
              <ProtectedRoute>
                <FoundItemDetails />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
          <Route
            path="/found-items/:id/claim"
            element={
              <ProtectedRoute>
                <ClaimItem />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-claims"
            element={
              <ProtectedRoute>
                <MyClaims />
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff/claims"
            element={
              <ProtectedRoute allowedRoles={["STAFF", "ADMIN"]}>
                <Claims />
              </ProtectedRoute>
            }
          />

          <Route
            path="/staff/claims/:id"
            element={
              <ProtectedRoute allowedRoles={["STAFF", "ADMIN"]}>
                <ClaimDetails />
              </ProtectedRoute>
            }
          />
          <Route path="/staff/claims/:id/delivery" element={<DeliveryItem />} />
          {/* ===== ADMIN ROUTES ===== */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <ManageUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <Reports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <Categories />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
