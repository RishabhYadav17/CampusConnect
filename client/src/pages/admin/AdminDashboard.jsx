import AdminLayout from "../../components/admin/AdminLayout";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function AdminDashboard() {
  //const [filter, setFilter] = useState("all");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingOrganizers, setPendingOrganizers] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [pendingEvents, setPendingEvents] = useState([]);

  useEffect(() => {
    axiosInstance
      .get("/admin/stats")
      .then((res) => setStats(res.data?.stats || res.data))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));

    // pending organizers
    axiosInstance.get("/admin/organizers/pending").then((res) => {
      const data = res.data.organizers || [];
      setPendingOrganizers(data);
    });

    // ALL events → filter pending
    axiosInstance
      .get("/admin/events")
      .then((res) => {
        const allEvents = res.data.events || [];
        const pending = allEvents.filter((e) => e.approvalStatus === "pending");
        setPendingEvents(pending);
      })
      .catch((err) => console.log(err));
  }, []);

  const filterEvents = (type) => {
    //setFilter(type);

    if (type === "all") {
      axiosInstance.get("/admin/events").then((res) => {
        setPendingEvents(res.data.events || []);
      });
    }

    if (type === "pending") {
      axiosInstance.get("/admin/events").then((res) => {
        const pending = res.data.events.filter(
          (e) => e.approvalStatus === "pending",
        );
        setPendingEvents(pending);
      });
    }

    if (type === "approved") {
      axiosInstance.get("/admin/events").then((res) => {
        const approved = res.data.events.filter(
          (e) => e.approvalStatus === "approved",
        );
        setPendingEvents(approved);
      });
    }
  };

  const cards = [
    {
      label: "Total Users",
      value: stats?.users?.total ?? 0,
      icon: "👤",
      link: "/admin/users",
    },
    {
      label: "Organizers",
      value: stats?.organizers?.total ?? 0,
      icon: "🏫",
      link: "/admin/organizers",
    },
    {
      label: "Total Events",
      value: stats?.events?.total ?? 0,
      icon: "🎪",
      link: "/admin/events",
    },
    {
      label: "Total Revenue",
      value: `₹${stats?.revenue?.total ?? 0}`,
      icon: "💰",
      link: "/admin/payments",
    },
  ];

  if (loading) return <Loader fullScreen />;

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 leading-tight">
              Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1 font-medium">
              Overview of platform activity
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-sm">
              Today
            </div>
          </div>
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
              className="flex items-center gap-4 bg-gradient-to-br from-green-500 to-emerald-600 text-white p-5 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 
                         transition-all duration-300 relative overflow-hidden"
              style={{ textDecoration: "none" }}
            >
              <div className="w-12 h-12 bg-white/25 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-xl">
                {c.icon}
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">{c.value}</p>
                <p className="text-xs mt-0.5 text-white/80">{c.label}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-5 mb-10">
          {[
            { title: "Manage Users", link: "/admin/users", icon: "👤" },
            {
              title: "Manage Organizers",
              link: "/admin/organizers",
              icon: "🏫",
            },
            { title: "Manage Events", link: "/admin/events", icon: "🎪" },
            { title: "Payment Reports", link: "/admin/payments", icon: "💰" },
          ].map((item) => (
            <Link
              key={item.title}
              to={item.link}
              className="group flex items-center justify-between p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl 
                         hover:border-green-300 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              style={{ textDecoration: "none" }}
            >
              <div className="w-11 h-11 bg-green-100 text-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                {item.icon}
              </div>
              <span
                className="text-base font-medium text-gray-800 group-hover:text-green-600 transition"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#111827",
                }}
              >
                {item.title}
              </span>
              <span className="ml-auto" style={{ color: "#9ca3af" }}>
                →
              </span>
            </Link>
          ))}
        </div>

        {/* 🔥 Pending Organizers */}
        <div className="mt-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <div className="mb-5">
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                Review & manage approvals
              </p>
              <h2 className="text-xl font-semibold text-gray-900 mt-1">
                Pending Approvals
              </h2>
            </div>
          </div>

          {/* ORGANIZERS */}
          <div className="mb-10">
            <h3 className="text-xs uppercase tracking-wider text-gray-400 mb-4">
              Organizers
            </h3>

            {pendingOrganizers.length === 0 ? (
              <div className="text-center py-6 text-gray-400">
                No pending organizers 🎉
              </div>
            ) : (
              pendingOrganizers.map((o) => (
                <div
                  key={o._id}
                  className="flex justify-between items-center bg-white p-5 rounded-2xl mb-4 border 
                  border-gray-100 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-gray-900 font-semibold text-base">
                          {o.name}
                        </p>
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                          Pending
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">{o.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      disabled={loadingId === o._id}
                      onClick={async () => {
                        setLoadingId(o._id);
                        await axiosInstance.put(
                          `/admin/organizers/${o._id}/approve`,
                        );
                        setPendingOrganizers((prev) =>
                          prev.filter((x) => x._id !== o._id),
                        );
                        setLoadingId(null);
                      }}
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm transition disabled:opacity-50"
                    >
                      {loadingId === o._id ? "..." : "Approve"}
                    </button>

                    <button
                      disabled={loadingId === o._id}
                      onClick={async () => {
                        setLoadingId(o._id);
                        await axiosInstance.put(
                          `/admin/organizers/${o._id}/reject`,
                        );
                        setPendingOrganizers((prev) =>
                          prev.filter((x) => x._id !== o._id),
                        );
                        setLoadingId(null);
                      }}
                      className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white text-sm font-medium shadow-sm transition disabled:opacity-50"
                    >
                      {loadingId === o._id ? "..." : "Reject"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* EVENTS */}
          <div className="grid md:grid-cols-3 gap-6">
            {pendingEvents.map((e) => (
              <div
                key={e._id}
                className="bg-white rounded-2xl border shadow-sm hover:shadow-xl transition duration-300 p-5"
              >
                {/* 🔥 TOP BADGES */}
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium bg-gray-100 px-3 py-1 rounded-full">
                    {e.status || "EVENT"}
                  </span>

                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      e.approvalStatus === "approved"
                        ? "bg-green-100 text-green-600"
                        : e.approvalStatus === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                    }`}
                  >
                    {e.approvalStatus}
                  </span>
                </div>

                {/* 🔥 TITLE */}
                <h3 className="mt-4 text-lg font-semibold text-gray-800 leading-snug">
                  {e.title}
                </h3>

                {/* 🔥 STATS SECTION (DESIGN MATCH) */}
                <div className="grid grid-cols-3 gap-3 mt-5">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-gray-800">--</p>
                    <p className="text-xs text-gray-400">Registered</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-gray-800">--</p>
                    <p className="text-xs text-gray-400">Confirmed</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-gray-800">--</p>
                    <p className="text-xs text-gray-400">Fee</p>
                  </div>
                </div>

                {/* 🔥 EXTRA INFO */}
                <div className="mt-4 text-sm text-gray-500 space-y-1">
                  <p>Organizer: {e.organizer?.name}</p>
                  <p>Created: {new Date(e.createdAt).toLocaleDateString()}</p>
                </div>

                {/* 🔥 ACTION BUTTONS */}
                <div className="flex gap-2 mt-5">
                  <button
                    onClick={async () => {
                      setLoadingId(e._id);
                      await axiosInstance.put(`/admin/events/${e._id}/approve`);
                      setPendingEvents((prev) =>
                        prev.filter((x) => x._id !== e._id),
                      );
                      setLoadingId(null);
                    }}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl text-sm font-medium"
                  >
                    Approve
                  </button>

                  <button
                    onClick={async () => {
                      setLoadingId(e._id);
                      await axiosInstance.put(`/admin/events/${e._id}/reject`);
                      setPendingEvents((prev) =>
                        prev.filter((x) => x._id !== e._id),
                      );
                      setLoadingId(null);
                    }}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl text-sm font-medium"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
