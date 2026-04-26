import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { useAuth } from "./hooks/useAuth.js";
import { EventProvider } from "./context/EventContext.jsx";
import { ProtectedRoute, GuestRoute } from "./utils/roleRoutes.jsx";

import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";
import Loader from "./components/common/Loader.jsx";

// Auth
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";

// User
import Home from "./pages/user/Home.jsx";
import EventDetail from "./pages/user/EventDetail.jsx";
import MyRegistrations from "./pages/user/MyRegistrations.jsx";
import Results from "./pages/user/Results.jsx";

// Organizer
import OrgDashboard from "./pages/organizer/OrgDashboard.jsx";
import ProfilePage from "./pages/user/ProfilePage.jsx";
import CreateEvent from "./pages/organizer/CreateEvent.jsx";
import EventTypePicker from "./pages/organizer/EventTypePicker.jsx";
import EditEvent from "./pages/organizer/EditEvent.jsx";
import Participants from "./pages/organizer/Participants.jsx";
import DeclareResult from "./pages/organizer/DeclareResult.jsx";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ManageUsers from "./pages/admin/ManageUsers.jsx";
import ManageOrganizers from "./pages/admin/ManageOrganizers.jsx";
import ManageEvents from "./pages/admin/ManageEvents.jsx";
import PaymentReports from "./pages/admin/PaymentReports.jsx";

// Pages that should NOT show the Navbar + Footer
const FULLSCREEN_ROUTES = [
  "/organizer",
  "/admin", // Admin login page
  "/login",
  "/register",
  "/forgot-password",
  "/events",
];

function AdminRoute({ children }) {
  const { admin, loading } = useAuth();
  if (loading) return <Loader />;
  return admin ? children : <Navigate to="/admin/login" replace />;
}

function Layout({ children }) {
  const location = useLocation();
  const isFullscreen = FULLSCREEN_ROUTES.some((r) =>
    location.pathname.startsWith(r),
  );

  if (isFullscreen) return <>{children}</>;

  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPassword />
            </GuestRoute>
          }
        />

        {/* User */}
        <Route path="/home" element={<Home />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/events/:id/results" element={<Results />} />
        <Route
          path="/my-registrations"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <MyRegistrations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/results/:eventId"
          element={
            <ProtectedRoute allowedRoles={["user", "organizer", "admin"]}>
              <Results />
            </ProtectedRoute>
          }
        />

        {/* Organizer */}
        <Route
          path="/organizer/dashboard"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <OrgDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/organizer/create-event" element={<EventTypePicker />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["user", "organizer", "admin"]}>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route path="/organizer/create-event/free" element={<CreateEvent />} />
        <Route path="/organizer/create-event/paid" element={<CreateEvent />} />
        <Route
          path="/organizer/edit-event/:id"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <EditEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/organizer/participants/:eventId"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <Participants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/organizer/declare-result/:eventId"
          element={
            <ProtectedRoute allowedRoles={["organizer"]}>
              <DeclareResult />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/organizers"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageOrganizers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/events"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageEvents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <PaymentReports />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized */}
        <Route
          path="/unauthorized"
          element={
            <div
              style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 16,
                backgroundColor: "#f8fafc",
              }}
            >
              <p style={{ fontSize: "4rem" }}>🚫</p>
              <h1
                style={{
                  fontSize: "1.8rem",
                  color: "#0f172a",
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                Unauthorized
              </h1>
              <p style={{ color: "#94a3b8" }}>
                You don't have access to this page.
              </p>
            </div>
          }
        />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <EventProvider>
          <AppRoutes />
        </EventProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
