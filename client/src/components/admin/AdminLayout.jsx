import React, { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({ children }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  useEffect(() => {
    const handleClickOutside = () => {
      setShowNotifications(false);
      setShowProfileMenu(false);
    };

    window.addEventListener("click", handleClickOutside);

    // 🔥 FETCH REAL NOTIFICATIONS
    const fetchNotifications = async () => {
      try {
        const { data } = await axiosInstance.get("/admin/organizers/pending");

        const formattedNotifications = data.map(
          (org) => `New organizer registered: ${org.name}`,
        );

        setNotifications(formattedNotifications);
      } catch (error) {
        console.error("Notification fetch error:", error);
      }
    };

    fetchNotifications();

    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50 relative">
      {/* SIDEBAR */}
      <div
        className={`fixed z-50 top-0 left-0 h-full w-64 bg-white border-r transform transition-transform duration-300 
  ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <AdminSidebar />
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        {/* 🔥 PREMIUM HEADER */}
        <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between lg:ml-64">
          {/* LEFT */}
          <div className="flex items-center gap-3">
            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-xl text-gray-700"
            >
              ☰
            </button>

            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-gray-900 tracking-tight">
                Admin Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-gray-500">
                Manage users, organizers & events
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* Notification */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);

                  // ✅ mark as read when opened
                  setHasUnread(false);
                }}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-green-50 transition"
              >
                🔔
              </button>

              {hasUnread && !showNotifications && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full"></span>
              )}

              {/* 🔽 DROPDOWN */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-72 bg-white shadow-xl rounded-xl border border-gray-200 z-50 overflow-hidden">
                  {/* HEADER */}
                  <div className="px-4 py-2 border-b font-semibold text-gray-700">
                    Notifications
                  </div>

                  {/* LIST */}
                  <div className="max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-gray-500 text-sm p-4 text-center">
                        No notifications
                      </p>
                    ) : (
                      notifications.map((note, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 text-sm hover:bg-gray-100 transition cursor-pointer border-b last:border-none"
                        >
                          {note}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-3 bg-white px-3 py-2 rounded-xl border border-gray-200 shadow-sm hover:shadow transition"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-green-600 text-white flex items-center justify-center font-semibold">
                  A
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-800">Admin</p>
                </div>
              </button>

              {/* 🔽 DROPDOWN */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg p-2 z-50">
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100">
                    Profile
                  </button>
                  <button className="block w-full text-left px-3 py-2 hover:bg-gray-100">
                    Settings
                  </button>
                  <button
                    onClick={() => {
                      localStorage.removeItem("token");
                      window.location.href = "/login";
                    }}
                    className="block w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="px-4 sm:px-6 pt-6 lg:ml-64">{children}</div>
      </div>
    </div>
  );
}
