import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { formatDate, getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/admin/events")
      .then((res) => setEvents(res.data?.events || res.data || []))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
      await axiosInstance.delete(`/admin/events/${id}`);
      setEvents((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      alert(getError(err));
    }
  };
 const handleApprove = async (id) => {
    try {
      await axiosInstance.put(`/admin/events/${id}/approve`);
      setEvents((prev) =>
        prev.map((e) => (e._id === id ? { ...e, approvalStatus: "approved" } : e))
      );
    } catch (err) {
      alert(getError(err));
    }
  };

  const handleReject = async (id) => {
    const reason = prompt("Enter rejection reason:");
    if (!reason) return;
    try {
      await axiosInstance.put(`/admin/events/${id}/reject`, { reason });
      setEvents((prev) =>
        prev.map((e) => (e._id === id ? { ...e, approvalStatus: "rejected" } : e))
      );
    } catch (err) {
      alert(getError(err));
    }
  };
  if (loading) return <Loader />;

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-6xl mx-auto">
      <div className="mb-10">
        <span className="section-label">Admin</span>
        <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
          Manage Events
        </h1>
        <p className="section-label mt-2">{events.length} total</p>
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

      <div className="flex flex-col gap-4">
        {events.map((event) => (
          <div
            key={event._id}
            className="card flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-medium mb-1" style={{ color: "#fdfaf4" }}>
                {event.title}
              </p>
              <p
                className="text-sm"
                style={{ color: "#ede0c4", opacity: 0.55 }}
              >
                📅 {formatDate(event.date)} · 🏫{" "}
                {event.organizer?.name || "N/A"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`badge ${event.published ? "badge-green" : "badge-gold"}`}
              >
                {event.published ? "Live" : "Draft"}
              </span>
              <button
                onClick={() => handleDelete(event._id)}
                className="btn-danger text-xs"
                style={{ padding: "6px 14px" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
