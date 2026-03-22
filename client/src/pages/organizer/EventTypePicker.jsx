import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const T = {
  green: "#16a34a",
  greenBg: "#f0fdf4",
  greenB: "#bbf7d0",
  ink: "#0f172a",
  slate: "#475569",
  muted: "#94a3b8",
  border: "#e2e8f0",
  white: "#ffffff",
};

const PAID_FEATURES = [
  "Set custom registration fee",
  "Razorpay payment integration",
  "Auto payment confirmation emails",
  "Revenue dashboard & reports",
  "Refund management",
];

const FREE_FEATURES = [
  "Zero registration fee",
  "Instant confirmation",
  "No payment setup needed",
  "Higher participation rate",
  "Same event management tools",
];

export default function EventTypePicker() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg, #f0fdf4 0%, #f8fafc 40%, #f0f9ff 100%)",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes float  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>

      {/* Top bar */}
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${T.border}`,
          padding: "0 32px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 1px 16px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              border: `1.5px solid ${T.border}`,
              backgroundColor: "#f8fafc",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: T.slate,
              fontSize: "1rem",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = T.greenBg;
              e.currentTarget.style.borderColor = T.greenB;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#f8fafc";
              e.currentTarget.style.borderColor = T.border;
            }}
          >
            ←
          </button>
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "0.95rem",
                fontWeight: 800,
                color: T.ink,
                fontFamily: "'Sora', sans-serif",
                lineHeight: 1.1,
              }}
            >
              Create New Event
            </h1>
            <p
              style={{ margin: "2px 0 0", fontSize: "0.7rem", color: T.muted }}
            >
              Choose your event type to get started
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: T.green,
              fontFamily: "'JetBrains Mono', monospace",
              backgroundColor: T.greenBg,
              border: `1px solid ${T.greenB}`,
              borderRadius: 20,
              padding: "4px 12px",
            }}
          >
            Step 0 of 5
          </span>
        </div>
      </div>

      {/* Main content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 48,
            animation: "fadeUp 0.5s ease forwards",
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 20,
              margin: "0 auto 20px",
              background: "linear-gradient(135deg, #16a34a, #4ade80)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.8rem",
              boxShadow: "0 8px 28px rgba(22,163,74,0.3)",
              animation: "float 3s ease-in-out infinite",
            }}
          >
            🎪
          </div>

          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)",
              fontWeight: 900,
              color: T.ink,
              fontFamily: "'Sora', sans-serif",
              letterSpacing: "-0.03em",
              margin: "0 0 12px",
            }}
          >
            What kind of event are you hosting?
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: T.slate,
              maxWidth: 480,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Choose between a paid event with registration fees or a free event
            open to all participants — both use the same powerful tools.
          </p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            width: "100%",
            maxWidth: 820,
            animation: "fadeUp 0.6s ease 0.1s both",
          }}
          className="picker-grid"
        >
          {/* FREE EVENT CARD */}
          <div
            onMouseEnter={() => setHovered("free")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => navigate("/organizer/create-event/free")}
            style={{
              borderRadius: 24,
              overflow: "hidden",
              cursor: "pointer",
              backgroundColor: T.white,
              border: `2px solid ${hovered === "free" ? T.green : T.border}`,
              boxShadow:
                hovered === "free"
                  ? "0 20px 60px rgba(22,163,74,0.15), 0 8px 24px rgba(0,0,0,0.06)"
                  : "0 2px 16px rgba(0,0,0,0.05)",
              transition: "all 0.35s cubic-bezier(0.34,1.2,0.64,1)",
              transform:
                hovered === "free" ? "translateY(-6px)" : "translateY(0)",
            }}
          >
            {/* Card gradient top */}
            <div
              style={{
                padding: "32px 32px 24px",
                background:
                  hovered === "free"
                    ? "linear-gradient(135deg, #f0fdf4, #dcfce7)"
                    : "linear-gradient(135deg, #f8fafc, #f1f5f9)",
                transition: "background 0.3s",
                borderBottom: `1px solid ${hovered === "free" ? T.greenB : "#f1f5f9"}`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  marginBottom: 16,
                  background:
                    hovered === "free"
                      ? "linear-gradient(135deg, #16a34a, #4ade80)"
                      : "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  transition: "all 0.3s",
                  boxShadow:
                    hovered === "free"
                      ? "0 6px 20px rgba(22,163,74,0.3)"
                      : "none",
                }}
              >
                🎉
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.4rem",
                    fontWeight: 900,
                    fontFamily: "'Sora', sans-serif",
                    color: hovered === "free" ? T.green : T.ink,
                    transition: "color 0.2s",
                  }}
                >
                  Free Event
                </h3>
                <span
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 20,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                    backgroundColor: hovered === "free" ? T.green : "#e2e8f0",
                    color: hovered === "free" ? "#fff" : T.slate,
                    transition: "all 0.2s",
                  }}
                >
                  ₹0
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: T.slate,
                  lineHeight: 1.65,
                }}
              >
                No registration fee. Open to all participants. Perfect for
                cultural events, workshops and open competitions.
              </p>
            </div>

            {/* Features */}
            <div style={{ padding: "20px 32px 28px" }}>
              <p
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: T.muted,
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: 14,
                }}
              >
                What's included
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {FREE_FEATURES.map((f, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        flexShrink: 0,
                        backgroundColor:
                          hovered === "free" ? T.greenBg : "#f1f5f9",
                        border: `1px solid ${hovered === "free" ? T.greenB : T.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        transition: "all 0.2s",
                        color: hovered === "free" ? T.green : T.muted,
                      }}
                    >
                      ✓
                    </div>
                    <span
                      style={{
                        fontSize: "0.82rem",
                        color: T.slate,
                        fontWeight: 500,
                      }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                style={{
                  marginTop: 24,
                  padding: "13px 20px",
                  borderRadius: 12,
                  background:
                    hovered === "free"
                      ? "linear-gradient(135deg, #16a34a, #4ade80)"
                      : "#f8fafc",
                  border: `1.5px solid ${hovered === "free" ? "transparent" : T.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.3s",
                }}
              >
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: hovered === "free" ? "#fff" : T.slate,
                    transition: "color 0.2s",
                  }}
                >
                  Create Free Event
                </span>
                <span
                  style={{
                    fontSize: "1rem",
                    color: hovered === "free" ? "#fff" : T.muted,
                    transform:
                      hovered === "free" ? "translateX(4px)" : "translateX(0)",
                    transition: "all 0.2s",
                  }}
                >
                  →
                </span>
              </div>
            </div>
          </div>

          {/* PAID EVENT CARD */}
          <div
            onMouseEnter={() => setHovered("paid")}
            onMouseLeave={() => setHovered(null)}
            onClick={() => navigate("/organizer/create-event/paid")}
            style={{
              borderRadius: 24,
              overflow: "hidden",
              cursor: "pointer",
              backgroundColor: T.white,
              border: `2px solid ${hovered === "paid" ? "#16a34a" : T.border}`,
              boxShadow:
                hovered === "paid"
                  ? "0 20px 60px rgba(22,163,74,0.15), 0 8px 24px rgba(0,0,0,0.06)"
                  : "0 2px 16px rgba(0,0,0,0.05)",
              transition: "all 0.35s cubic-bezier(0.34,1.2,0.64,1)",
              transform:
                hovered === "paid" ? "translateY(-6px)" : "translateY(0)",
              position: "relative",
            }}
          >
            {/* Popular badge */}
            <div
              style={{
                position: "absolute",
                top: -1,
                right: 28,
                backgroundColor: "#f59e0b",
                color: "#fff",
                fontSize: "0.62rem",
                fontWeight: 800,
                padding: "4px 14px",
                borderRadius: "0 0 10px 10px",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                boxShadow: "0 4px 12px rgba(245,158,11,0.3)",
              }}
            >
              Most Popular
            </div>

            <div
              style={{
                padding: "32px 32px 24px",
                background:
                  hovered === "paid"
                    ? "linear-gradient(135deg, #fffbeb, #fef3c7)"
                    : "linear-gradient(135deg, #f8fafc, #f1f5f9)",
                transition: "background 0.3s",
                borderBottom: `1px solid ${hovered === "paid" ? "#fde68a" : "#f1f5f9"}`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  marginBottom: 16,
                  background:
                    hovered === "paid"
                      ? "linear-gradient(135deg, #f59e0b, #d97706)"
                      : "linear-gradient(135deg, #e2e8f0, #cbd5e1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.6rem",
                  transition: "all 0.3s",
                  boxShadow:
                    hovered === "paid"
                      ? "0 6px 20px rgba(245,158,11,0.3)"
                      : "none",
                }}
              >
                💳
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 8,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.4rem",
                    fontWeight: 900,
                    fontFamily: "'Sora', sans-serif",
                    color: hovered === "paid" ? "#d97706" : T.ink,
                    transition: "color 0.2s",
                  }}
                >
                  Paid Event
                </h3>
                <span
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 20,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                    backgroundColor: hovered === "paid" ? "#f59e0b" : "#e2e8f0",
                    color: hovered === "paid" ? "#fff" : T.slate,
                    transition: "all 0.2s",
                  }}
                >
                  ₹ Fee
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: T.slate,
                  lineHeight: 1.65,
                }}
              >
                Collect entry fees securely via Razorpay. Track revenue and
                manage payments from your organizer dashboard.
              </p>
            </div>

            <div style={{ padding: "20px 32px 28px" }}>
              <p
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: T.muted,
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: 14,
                }}
              >
                What's included
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {PAID_FEATURES.map((f, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: 6,
                        flexShrink: 0,
                        backgroundColor:
                          hovered === "paid" ? "#fffbeb" : "#f1f5f9",
                        border: `1px solid ${hovered === "paid" ? "#fde68a" : T.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        transition: "all 0.2s",
                        color: hovered === "paid" ? "#d97706" : T.muted,
                      }}
                    >
                      ✓
                    </div>
                    <span
                      style={{
                        fontSize: "0.82rem",
                        color: T.slate,
                        fontWeight: 500,
                      }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: 24,
                  padding: "13px 20px",
                  borderRadius: 12,
                  background:
                    hovered === "paid"
                      ? "linear-gradient(135deg, #f59e0b, #d97706)"
                      : "#f8fafc",
                  border: `1.5px solid ${hovered === "paid" ? "transparent" : T.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.3s",
                }}
              >
                <span
                  style={{
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    color: hovered === "paid" ? "#fff" : T.slate,
                    transition: "color 0.2s",
                  }}
                >
                  Create Paid Event
                </span>
                <span
                  style={{
                    fontSize: "1rem",
                    color: hovered === "paid" ? "#fff" : T.muted,
                    transform:
                      hovered === "paid" ? "translateX(4px)" : "translateX(0)",
                    transition: "all 0.2s",
                  }}
                >
                  →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <p
          style={{
            fontSize: "0.78rem",
            color: T.muted,
            marginTop: 28,
            textAlign: "center",
            animation: "fadeUp 0.6s ease 0.2s both",
          }}
        >
          💡 You can change the fee amount anytime before publishing your event
        </p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .picker-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
