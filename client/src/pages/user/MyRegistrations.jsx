import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
    <div 
      className="min-h-screen pt-28 px-6 pb-20"
      style={{ 
        background: "linear-gradient(135deg, #0a0f1e 0%, #0f172a 40%, #0d2218 100%)",
        color: "#fff"
      }}
    >
      <div className="max-w-5xl mx-auto">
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
          style={{
            textAlign: "center",
            padding: "100px 24px",
            background: "rgba(255,255,255,0.02)",
            borderRadius: 32,
            border: "1px dashed rgba(255,255,255,0.1)",
          }}
        >
          <span style={{ fontSize: "4rem", display: "block", marginBottom: 20 }}>
            🎪
          </span>
          <h3
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              color: "#fff",
              marginBottom: 10,
              fontFamily: "'Sora', sans-serif",
            }}
          >
            No Tickets Found
          </h3>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem" }}>
            You haven't registered for any events yet.
          </p>
          <Link
            to="/"
            style={{
              display: "inline-block",
              marginTop: 24,
              padding: "12px 32px",
              borderRadius: 14,
              backgroundColor: "#16a34a",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "0.9rem",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 8px 24px rgba(22,163,74,0.4)")
            }
            onMouseOut={(e) => (e.currentTarget.style.boxShadow = "none")}
          >
            Explore Events →
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "28px",
          }}
        >
          {registrations.map((reg) => (
            <div
              key={reg._id}
              style={{
                position: "relative",
                borderRadius: 28,
                background: "rgba(30, 41, 59, 0.7)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
                transition: "transform 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "translateY(-8px)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              {/* Ticket Banner */}
              <div style={{ height: 140, position: "relative" }}>
                <img
                  src={
                    reg.event?.banner ||
                    reg.event?.image ||
                    "https://images.unsplash.com/photo-1540575861501-7ce0e220bad1?auto=format&fit=crop&q=80&w=1000"
                  }
                  alt={reg.event?.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.8,
                  }}

                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(30,41,59,1) 0%, transparent 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    padding: "6px 14px",
                    borderRadius: 20,
                    backgroundColor:
                      reg.status === "confirmed" ? "#16a34a" : "#ca8a04",
                    color: "#fff",
                    fontSize: "0.65rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {reg.status || "Registered"}
                </div>
              </div>

              {/* Ticket Content */}
              <div style={{ padding: "0 24px 24px" }}>
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: 800,
                    color: "#fff",
                    fontFamily: "'Sora', sans-serif",
                    margin: "0 0 12px",
                    lineHeight: 1.2,
                  }}
                >
                  {reg.event?.title}
                </h3>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 8 }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "rgba(255,255,255,0.6)",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span>📅</span>
                    <span>{formatDate(reg.event?.date || reg.event?.startDate)}</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "rgba(255,255,255,0.6)",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span>📍</span>
                    <span>{reg.event?.location || reg.event?.venue?.name || "TBA"}</span>
                  </div>
                </div>

                {/* Separator / Perforation */}
                <div
                  style={{
                    margin: "24px 0",
                    borderTop: "2px dashed rgba(255,255,255,0.1)",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: -34,
                      top: -10,
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: "#0a0f1e",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      right: -34,
                      top: -10,
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: "#0a0f1e",
                    }}
                  />
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.6rem",
                        color: "rgba(255,255,255,0.4)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Registration ID
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.85rem",
                        color: "#4ade80",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                      }}
                    >
                      #{reg._id?.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      backgroundColor: "#fff",
                      borderRadius: 8,
                      padding: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 0 20px rgba(0,0,0,0.4)",
                    }}
                  >
                    {/* Simulated QR Code */}
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        backgroundImage:
                          "radial-gradient(#000 10%, transparent 11%), radial-gradient(#000 10%, transparent 11%)",
                        backgroundSize: "6px 6px",
                        backgroundPosition: "0 0, 3px 3px",
                      }}
                    />
                  </div>
                </div>

                <Link
                  to={`/events/${reg.event?._id}`}
                  style={{
                    display: "block",
                    width: "100%",
                    marginTop: 20,
                    padding: "10px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "#fff",
                    textAlign: "center",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.1)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.05)")
                  }
                >
                  View Event Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
}
