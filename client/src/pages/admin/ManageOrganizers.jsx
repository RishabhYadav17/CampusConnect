import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function ManageOrganizers() {
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axiosInstance
      .get("/admin/organizers/pending")
      .then((res) => {
        setOrganizers(res.data?.organizers || res.data || []);
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);
const handleApprove = async (id) => {
  try {
    await axiosInstance.put(`/admin/organizers/${id}/approve`);

    // remove from list after approve (since it's no longer pending)
    setOrganizers((prev) => prev.filter((o) => o._id !== id));
  } catch (err) {
    alert(getError(err));
  }
};

const handleReject = async (id) => {
  try {
    await axiosInstance.put(`/admin/organizers/${id}/reject`);

    setOrganizers((prev) => prev.filter((o) => o._id !== id));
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
          Manage Organizers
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

      <div className="flex flex-col gap-4">
        {organizers.length === 0 ? (
          <div
            className="card text-center py-16"
            style={{ color: "#ede0c4", opacity: 0.4 }}
          >
            <p className="text-4xl mb-4">🏫</p>
            <p>No organizers found.</p>
          </div>
        ) : (
          organizers.map((o) => (
            <div
              key={o._id}
              className="card flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-medium mb-1" style={{ color: "#fdfaf4" }}>
                  {o.name}
                </p>
                <p
                  className="text-sm"
                  style={{ color: "#ede0c4", opacity: 0.55 }}
                >
                  {o.email}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`badge ${o.organizerStatus === "approved" ? "badge-green" : "badge-gold"}`}
                >
                  {o.organizerStatus === "approved" ? "Approved" : "Pending"}
                </span>
                {o.organizerStatus !== "approved" && (
                  <>
                    <button
                      onClick={() => handleApprove(o._id)}
                      className="btn-primary text-xs"
                      style={{ padding: "6px 14px" }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(o._id)}
                      className="btn-danger text-xs"
                      style={{ padding: "6px 14px" }}
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
