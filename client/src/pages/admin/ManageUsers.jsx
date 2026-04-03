import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/admin/users")
      .then((res) => setUsers(res.data?.users || res.data || []))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleStatus = async (id) => {
    try {
      await axiosInstance.put(`/admin/users/${id}/toggle-status`);

      setUsers((prev) =>
        prev.map((u) =>
          u._id === id ? { ...u, isActive: !u.isActive } : u
        )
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
          Manage Users
        </h1>
        <p className="section-label mt-2">{users.length} total</p>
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

      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid #1c1c28" }}
      >
        <div
          className="grid grid-cols-12 px-5 py-3 text-xs"
          style={{
            backgroundColor: "#12121a",
            borderBottom: "1px solid #1c1c28",
            fontFamily: "'JetBrains Mono', monospace",
            color: "#3d3d5c",
            letterSpacing: "0.08em",
          }}
        >
          <span className="col-span-4">NAME</span>
          <span className="col-span-4">EMAIL</span>
          <span className="col-span-2">ROLE</span>
          <span className="col-span-2 text-right">ACTION</span>
        </div>

        {users.map((u, i) => (
          <div
            key={u._id}
            className="grid grid-cols-12 px-5 py-4 items-center"
            style={{
              borderBottom: i < users.length - 1 ? "1px solid #1c1c28" : "none",
            }}
          >
            <span
              className="col-span-4 text-sm font-medium"
              style={{ color: "#696969  " }}
            >
              {u.name}
            </span>
            <span
              className="col-span-4 text-sm"
              style={{ color: "#E8A820  ", fonrweight: 900 }}
            >
              {u.email}
            </span>
            <span className="col-span-2">
              <span
                className={`badge ${u.role === "admin" ? "badge-gold" : u.role === "organizer" ? "badge-blue" : "badge-green"}`}
              >
                {u.role}
              </span>
              
            </span>
            <div className="col-span-2 flex justify-end">
              <button
                onClick={() => handleToggleStatus(u._id)}
                className="text-xs"
                style={{
                  padding: "6px 14px",
                  borderRadius: "6px",
                  backgroundColor: u.isActive ? "#f87171" : "#34d399",
                  color: "white",
                  fontWeight: 600,
                }}
              >
                {u.isActive ? "Deactivate" : "Activate"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
