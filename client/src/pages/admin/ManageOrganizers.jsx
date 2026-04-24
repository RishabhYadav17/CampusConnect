import AdminLayout from "../../components/admin/AdminLayout";
import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageOrganizers() {
  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  
  const fetchData = async () => {
    try {
      const [pendingRes, allRes] = await Promise.all([
        axiosInstance.get("/admin/organizers/pending"),
        axiosInstance.get("/admin/users?role=organizer"),
      ]);

      setPending(pendingRes.data?.organizers || []);

      const approvedList = (allRes.data?.users || []).filter(
        (o) => o.organizerStatus === "approved",
      );

      setApproved(approvedList);
    } catch (err) {
      alert(getError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axiosInstance.put(`/admin/organizers/${id}/approve`);
      fetchData();
    } catch (err) {
      alert(getError(err));
    }
  };

  const handleReject = async (id) => {
    try {
      await axiosInstance.put(`/admin/organizers/${id}/reject`, {
        reason: "Not valid",
      });
      fetchData();
    } catch (err) {
      alert(getError(err));
    }
  };

  if (loading) return <Loader />;

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto bg-gray-50 min-h-screen">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-xs font-semibold text-green-600 uppercase">
            Admin
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-gray-900 leading-tight">
            Manage Organizers
          </h1>
          <p className="text-gray-500 mt-1">
            Approve or manage organizer accounts
          </p>
        </div>

        {/* 🔴 PENDING ORGANIZERS */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 mb-8 overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">
              Pending Approvals
            </h2>
            <span className="text-sm text-gray-500">
              {pending.length} pending
            </span>
          </div>

          <div className="divide-y">
            {pending.length === 0 ? (
              <p className="text-center py-6 text-gray-400">
                No pending organizers 🚀
              </p>
            ) : (
              pending.map((o) => (
                <div
                  key={o._id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold">
                      {o.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900">{o.name}</p>
                      <p className="text-sm text-gray-500">{o.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleApprove(o._id)}
                      className="px-4 py-1.5 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(o._id)}
                      className="px-4 py-1.5 text-sm rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 🟢 APPROVED ORGANIZERS */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">
              Approved Organizers
            </h2>
            <span className="text-sm text-gray-500">
              {approved.length} total
            </span>
          </div>

          <div className="divide-y">
            {approved.length === 0 ? (
              <p className="text-center py-6 text-gray-400">
                No approved organizers
              </p>
            ) : (
              approved.map((o) => (
                <div
                  key={o._id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-green-100 text-green-600 flex items-center justify-center font-bold">
                      {o.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="font-semibold text-gray-900">{o.name}</p>
                      <p className="text-sm text-gray-500">{o.email}</p>
                    </div>
                  </div>

                  <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">
                    Approved
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
