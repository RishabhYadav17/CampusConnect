import AdminLayout from "../../components/admin/AdminLayout";
import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/admin/users?role=user")
      .then((res) => setUsers(res.data?.users || res.data || []))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleStatus = async (id) => {
    try {
      const res = await axiosInstance.put(`/admin/users/${id}/toggle-status`);
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isActive: res.data?.isActive } : u))
      );
    } catch (err) {
      alert(getError(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto bg-gray-50 min-h-screen">
        <div className="mb-10">
          <span className="text-xs font-medium text-green-600 uppercase tracking-wider">
            Admin
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 leading-tight">
            Manage Users
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {users.length} total users
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          {/* SEARCH */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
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

          {error && (
  <span className="col-span-12 text-red-400 text-sm">
    {error}
  </span>
)}

<span
  className="col-span-4 text-sm font-medium"
  style={{ color: "#fdfaf4" }}
>
  {u.name}
</span>

<span
  className="col-span-4 text-sm"
  style={{ color: "#ede0c4", opacity: 0.55 }}
>
  {u.email}
</span>

<span className="col-span-2">
  <span
    className={`badge ${
      u.role === "admin"
        ? "badge-gold"
        : u.role === "organizer"
        ? "badge-blue"
        : "badge-green"
    }`}
  >
    {u.role}
  </span>
</span>

<div className="col-span-2 flex justify-end">
  <button
    onClick={() => handleToggleStatus(u._id)}
    className="btn-danger text-xs"
    style={{ padding: "6px 14px" }}
  >
    Delete
  </button>
</div>

          </div>
        )}

        <div className="bg-white rounded-3xl border border-gray-100 shadow-md overflow-hidden relative">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Users</h2>
            <span className="text-sm text-gray-500">{users.length} total</span>
          </div>
          <div className="absolute top-0 left-0 w-full h-1 bg-green-500 rounded-t-3xl"></div>

          {/* USERS LIST */}
          <div className="divide-y divide-gray-100">
            {users
              .filter((u) => {
                const matchesSearch =
                  u.name.toLowerCase().includes(search.toLowerCase()) ||
                  u.email.toLowerCase().includes(search.toLowerCase());

                return matchesSearch;
              })
              .map((u) => (
                <div
                  key={u._id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 hover:scale-[1.01] transition-all duration-200"
                >
                  {/* LEFT */}
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center font-semibold shadow-sm">
                      {u.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {u.name}
                      </p>
                      <p className="text-sm text-gray-500">{u.email}</p>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        u.role === "admin"
                          ? "bg-yellow-100 text-yellow-700"
                          : u.role === "organizer"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {u.role}
                    </span>

                    <button
                      onClick={() => handleToggleStatus(u._id)}
                      className={`px-4 py-1.5 text-sm rounded-lg transition ${
                        u.isActive
                          ? "bg-red-100 text-red-600 hover:bg-red-200"
                          : "bg-green-100 text-green-600 hover:bg-green-200"
                      }`}
                    >
                      {u.isActive ? "Disable" : "Enable"}
                    </button>
                  </div>
                </div>
              ))}

            {users.length === 0 && (
              <div className="text-center py-10 text-gray-400">
                No users found 🚀
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
