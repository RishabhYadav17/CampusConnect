import AdminLayout from "../../components/admin/AdminLayout";
import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageEvents() {
  const [pendingEvents, setPendingEvents] = useState([]);
  const [approvedEvents, setApprovedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/admin/events");

      const allEvents = res.data?.events || [];

      setPendingEvents(allEvents.filter((e) => e.approvalStatus === "pending"));

      setApprovedEvents(
        allEvents.filter((e) => e.approvalStatus === "approved")
      );
    } catch (err) {
      setError(getError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await axiosInstance.put(`/admin/events/${id}/approve`);
      fetchEvents();
    } catch (err) {
      setError(getError(err));
    }
  };

  const handleReject = async (id) => {
    try {
      await axiosInstance.put(`/admin/events/${id}/reject`, {
        reason: "Not valid",
      });
      fetchEvents();
    } catch (err) {
      setError(getError(err));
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
            Manage Events
          </h1>
          <p className="text-gray-500 mt-1">
            Approve and manage event listings
          </p>
        </div>

        {/* 🔴 PENDING EVENTS */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 mb-8 overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">
              Pending Events
            </h2>
            <span className="text-sm text-gray-500">
              {pendingEvents.length} pending
            </span>
          </div>

          <div className="divide-y">
            {pendingEvents.length === 0 ? (
              <p className="text-center py-6 text-gray-400">
                No pending events 🚀
              </p>
            ) : (
              pendingEvents.map((event) => (
                <div
                  key={event._id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 transition"
                >
                  {/* LEFT */}
                  <div>
                    <p className="font-semibold text-gray-900">{event.title}</p>
                    <p className="text-sm text-gray-500">
                      {event.organizer?.name} • {event.category}
                    </p>
                  </div>

                  {/* RIGHT */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleApprove(event._id)}
                      className="px-4 py-1.5 text-sm rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(event._id)}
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

        {/* 🟢 APPROVED EVENTS */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">
              Approved Events
            </h2>
            <span className="text-sm text-gray-500">
              {approvedEvents.length} total
            </span>
          </div>

          <div className="divide-y">
            {approvedEvents.length === 0 ? (
              <p className="text-center py-6 text-gray-400">
                No approved events
              </p>
            ) : (
              approvedEvents.map((event) => (
                <div
                  key={event._id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 transition"
                >
                  <div>
                    <p className="font-semibold text-gray-900">{event.title}</p>
                    <p className="text-sm text-gray-500">
                      {event.organizer?.name} • {event.category}
                    </p>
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
