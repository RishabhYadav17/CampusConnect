import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar({ closeSidebar }) {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Users", path: "/admin/users" },
    { name: "Organizers", path: "/admin/organizers" },
    { name: "Events", path: "/admin/events" },
    { name: "Payments", path: "/admin/payments" },
  ];

  return (
    <div className="w-64 sm:w-64 min-h-screen bg-white border-r border-gray-200 px-6 py-6">
      {/* LOGO / TITLE */}
      <h2 className="text-xl font-bold text-gray-900 mb-6">Admin</h2>

      {/* MENU */}
      <div className="flex flex-col gap-2">
        {menu.map((item) => {
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => window.innerWidth < 1024 && closeSidebar?.()}
              className={`block px-4 py-2 rounded-lg text-sm font-medium transition ${
                location.pathname === item.path
                  ? "bg-green-600 text-white shadow"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
