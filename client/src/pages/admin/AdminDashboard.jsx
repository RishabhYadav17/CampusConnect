import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/admin/stats")
      .then((res) => setStats(res.data?.stats || res.data))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: "Total Users",
      value: stats?.users || 0,
      icon: "👤",
      link: "/admin/users",
    },
    {
      label: "Organizers",
      value: stats?.organizers || 0,
      icon: "🏫",
      link: "/admin/organizers",
    },
    {
      label: "Total Events",
      value: stats?.events || 0,
      icon: "🎪",
      link: "/admin/events",
    },
    {
      label: "Total Revenue",
      value: `₹${stats?.revenue || 0}`,
      icon: "💰",
      link: "/admin/payments",
    },
  ];

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-7xl mx-auto">
      <div className="mb-10">
        <span className="section-label">Admin Panel</span>
        <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
          Dashboard
        </h1>
      </div>

      {error && (
        <div
          className="rounded-xl p-4 text-sm mb-6"
          style={{
            backgroundColor: "rgba(239,68,68,0.1)",
            color: "#f87171",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
        >
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.link}
            className="card flex items-center gap-4"
            style={{ textDecoration: "none" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{
                backgroundColor: "rgba(232,168,32,0.1)",
                border: "1px solid rgba(232,168,32,0.15)",
              }}
            >
              {c.icon}
            </div>
            <div>
              <p
                className="text-2xl font-semibold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#fdfaf4",
                }}
              >
                {c.value}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "#ede0c4", opacity: 0.5 }}
              >
                {c.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {[
          { title: "Manage Users", link: "/admin/users", icon: "👤" },
          { title: "Manage Organizers", link: "/admin/organizers", icon: "🏫" },
          { title: "Manage Events", link: "/admin/events", icon: "🎪" },
          { title: "Payment Reports", link: "/admin/payments", icon: "💰" },
        ].map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className="card flex items-center gap-4 group"
            style={{ textDecoration: "none" }}
          >
            <span className="text-2xl">{item.icon}</span>
            <span
              className="text-lg group-hover:text-yellow-400 transition-colors"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#fdfaf4",
              }}
            >
              {item.title}
            </span>
            <span className="ml-auto" style={{ color: "#3d3d5c" }}>
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
