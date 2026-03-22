import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventParticipants } from "../../services/registrationService.js";
import { formatDate, getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function Participants() {
  const { eventId } = useParams();
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getEventParticipants(eventId)
      .then((res) => setParticipants(res.data?.participants || res.data || []))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-5xl mx-auto">
      <div className="mb-10">
        <span className="section-label">Event Management</span>
        <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
          Participants
        </h1>
        <p className="section-label mt-2">{participants.length} registered</p>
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

      {participants.length === 0 ? (
        <div
          className="card text-center py-16"
          style={{ color: "#ede0c4", opacity: 0.4 }}
        >
          <p className="text-4xl mb-4">👥</p>
          <p>No participants yet.</p>
        </div>
      ) : (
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
            <span className="col-span-1">#</span>
            <span className="col-span-4">NAME</span>
            <span className="col-span-4">EMAIL</span>
            <span className="col-span-3">REGISTERED</span>
          </div>
          {participants.map((p, i) => (
            <div
              key={p._id}
              className="grid grid-cols-12 px-5 py-4 items-center"
              style={{
                borderBottom:
                  i < participants.length - 1 ? "1px solid #1c1c28" : "none",
              }}
            >
              <span className="col-span-1 text-sm" style={{ color: "#3d3d5c" }}>
                {i + 1}
              </span>
              <span
                className="col-span-4 text-sm font-medium"
                style={{ color: "#fdfaf4" }}
              >
                {p.user?.name || "N/A"}
              </span>
              <span
                className="col-span-4 text-sm"
                style={{ color: "#ede0c4", opacity: 0.55 }}
              >
                {p.user?.email || "N/A"}
              </span>
              <span
                className="col-span-3 text-sm"
                style={{ color: "#ede0c4", opacity: 0.55 }}
              >
                {formatDate(p.createdAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
