import React, { useEffect, useState } from "react";
import { getAllPayments } from "../../services/paymentService.js";
import { formatDate, formatCurrency, getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function PaymentReports() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllPayments()
      .then((res) => setPayments(res.data?.payments || res.data || []))
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, []);

  const total = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-6xl mx-auto">
      <div className="flex items-start justify-between mb-10">
        <div>
          <span className="section-label">Admin</span>
          <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
            Payment Reports
          </h1>
        </div>
        <div className="card text-right" style={{ padding: "1rem 1.5rem" }}>
          <p className="section-label mb-1">Total Revenue</p>
          <p
            className="text-2xl"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#e8a820",
            }}
          >
            {formatCurrency(total)}
          </p>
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
          <span className="col-span-3">USER</span>
          <span className="col-span-3">EVENT</span>
          <span className="col-span-2">AMOUNT</span>
          <span className="col-span-2">STATUS</span>
          <span className="col-span-2">DATE</span>
        </div>

        {payments.map((p, i) => (
          <div
            key={p._id}
            className="grid grid-cols-12 px-5 py-4 items-center"
            style={{
              borderBottom:
                i < payments.length - 1 ? "1px solid #1c1c28" : "none",
            }}
          >
            <span className="col-span-3 text-sm" style={{ color: "#fdfaf4" }}>
              {p.user?.name || "N/A"}
            </span>
            <span
              className="col-span-3 text-sm"
              style={{ color: "#ede0c4", opacity: 0.6 }}
            >
              {p.event?.title || "N/A"}
            </span>
            <span className="col-span-2 text-sm" style={{ color: "#e8a820" }}>
              {formatCurrency(p.amount)}
            </span>
            <span className="col-span-2">
              <span
                className={`badge ${p.status === "success" ? "badge-green" : "badge-red"}`}
              >
                {p.status}
              </span>
            </span>
            <span
              className="col-span-2 text-sm"
              style={{ color: "#ede0c4", opacity: 0.5 }}
            >
              {formatDate(p.createdAt)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
