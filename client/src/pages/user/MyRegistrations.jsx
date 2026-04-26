import React, { useEffect, useState } from "react";
import { getMyRegistrations } from "../../services/registrationService.js";
import { formatDate, formatCurrency, getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyRegistrations()
      .then((res) =>
        setRegistrations(res.data?.registrations || res.data || []),
      )
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-5xl mx-auto">
      <div className="mb-10">
        <span className="section-label">My Account</span>
        <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
          My Registrations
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

      {registrations.length === 0 ? (
        <div
          className="card text-center py-16"
          style={{ color: "#ede0c4", opacity: 0.4 }}
        >
          <p className="text-4xl mb-4">🎪</p>
          <p>No registrations yet.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {registrations.map((reg) => (
            <div
              key={reg._id}
              className="card flex items-center justify-between gap-4"
            >
              <div>
                <h3 className="text-lg mb-1" style={{ color: "#fdfaf4" }}>
                  {reg.event?.title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "#ede0c4", opacity: 0.55 }}
                >
                  📅 {formatDate(reg.event?.date)} · 📍{" "}
                  {reg.event?.location || "Online"}
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm mb-1" style={{ color: "#e8a820" }}>
                  {formatCurrency(reg.event?.fee)}
                </p>
                <span
                  className={`badge ${reg.status === "confirmed" ? "badge-green" : "badge-gold"}`}
                >
                  {reg.status || "Registered"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
