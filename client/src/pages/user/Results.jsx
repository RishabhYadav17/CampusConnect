import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance.js";

/* ══════════════════════════════════════
   MOCK DATA — delete when backend ready
══════════════════════════════════════ */
const MOCK_RESULTS = {
  event1: {
    event: {
      _id: "event1",
      title: "Inter College Cricket Championship 2025",
      category: "Cricket",
      eventType: "team",
      startDate: "Apr 15, 2025",
      endDate: "Apr 20, 2025",
      venue: { name: "Wankhede Stadium", city: "Mumbai" },
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=400&fit=crop",
      organizer: { name: "CampusConnect Sports Cell" },
    },
    results: [
      {
        position: "1st",
        participantName: "Thunder Strikers",
        college: "IIT Bombay",
        score: "185/6 (20 overs)",
        remarks:
          "Outstanding batting performance — chased down 180 with 4 balls to spare",
        isTeam: true,
        members: 11,
      },
      {
        position: "2nd",
        participantName: "Royal Warriors",
        college: "BITS Pilani",
        score: "180/8 (20 overs)",
        remarks:
          "Exceptional bowling in death overs — conceded only 22 in last 2",
        isTeam: true,
        members: 13,
      },
      {
        position: "3rd",
        participantName: "Fire Hawks",
        college: "NIT Trichy",
        score: "162/5 (20 overs)",
        remarks: "Best net run rate in group stage — strong all-round display",
        isTeam: true,
        members: 11,
      },
    ],
    totalParticipants: 4,
    declaredOn: "Apr 21, 2025",
  },
  event2: {
    event: {
      _id: "event2",
      title: "Naach Utsav — Inter College Dance Fest",
      category: "Dancing",
      eventType: "solo",
      startDate: "May 5, 2025",
      endDate: "May 5, 2025",
      venue: { name: "NSCI Dome", city: "Mumbai" },
      image:
        "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop",
      organizer: { name: "CampusConnect Cultural Cell" },
    },
    results: [
      {
        position: "1st",
        participantName: "Priya Sharma",
        college: "Delhi University",
        score: "96/100",
        remarks: "Flawless classical fusion — judges gave standing ovation",
        isTeam: false,
      },
      {
        position: "2nd",
        participantName: "Anjali Singh",
        college: "Pune University",
        score: "91/100",
        remarks: "Breathtaking Bharatanatyam — perfect mudras and expressions",
        isTeam: false,
      },
      {
        position: "3rd",
        participantName: "Karan Mehta",
        college: "IIT Delhi",
        score: "88/100",
        remarks: "High-energy hip-hop with excellent synchronization",
        isTeam: false,
      },
    ],
    totalParticipants: 5,
    declaredOn: "May 6, 2025",
  },
  event4: {
    event: {
      _id: "event4",
      title: "National College Football League 2025",
      category: "Football",
      eventType: "team",
      startDate: "Apr 22, 2025",
      endDate: "Apr 28, 2025",
      venue: { name: "Salt Lake Stadium", city: "Kolkata" },
      image:
        "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=400&fit=crop",
      organizer: { name: "CampusConnect Football Federation" },
    },
    results: [
      {
        position: "1st",
        participantName: "FC Kolkata",
        college: "Jadavpur University",
        score: "3-1 (Final)",
        remarks: "Dominated possession — 68% throughout the tournament",
        isTeam: true,
        members: 14,
      },
      {
        position: "2nd",
        participantName: "Mumbai Kickers",
        college: "IIT Bombay",
        score: "1-3 (Final)",
        remarks:
          "Excellent defensive record — conceded just 4 goals in 5 matches",
        isTeam: true,
        members: 11,
      },
      {
        position: "3rd",
        participantName: "Delhi FC",
        college: "DU Sports Club",
        score: "2-0 (3rd place)",
        remarks: "Highest goal scorers in the tournament with 12 goals",
        isTeam: true,
        members: 13,
      },
    ],
    totalParticipants: 3,
    declaredOn: "Apr 29, 2025",
  },
};

const T = {
  green: "#16a34a",
  greenBg: "#f0fdf4",
  greenB: "#bbf7d0",
  ink: "#0f172a",
  slate: "#475569",
  muted: "#94a3b8",
  border: "#e2e8f0",
  white: "#ffffff",
  red: "#ef4444",
  redBg: "#fef2f2",
  amber: "#d97706",
  amberBg: "#fffbeb",
  amberB: "#fde68a",
};

const POSITION_CONFIG = [
  {
    pos: "1st",
    icon: "🥇",
    bg: "linear-gradient(135deg,#fbbf24,#d97706)",
    glow: "rgba(251,191,36,0.4)",
    label: "Gold",
    textColor: "#92400e",
    cardBg: "linear-gradient(135deg,#fffbeb,#fef3c7)",
    border: "#fde68a",
    scale: 1,
  },
  {
    pos: "2nd",
    icon: "🥈",
    bg: "linear-gradient(135deg,#e2e8f0,#94a3b8)",
    glow: "rgba(148,163,184,0.4)",
    label: "Silver",
    textColor: "#475569",
    cardBg: "linear-gradient(135deg,#f8fafc,#f1f5f9)",
    border: "#cbd5e1",
    scale: 0.95,
  },
  {
    pos: "3rd",
    icon: "🥉",
    bg: "linear-gradient(135deg,#fb923c,#ea580c)",
    glow: "rgba(251,146,60,0.4)",
    label: "Bronze",
    textColor: "#9a3412",
    cardBg: "linear-gradient(135deg,#fff7ed,#ffedd5)",
    border: "#fed7aa",
    scale: 0.92,
  },
];

function Podium({ results }) {
  if (!results || results.length < 1) return null;
  const order = [1, 0, 2]; // Silver, Gold, Bronze display order
  const heights = ["140px", "180px", "110px"];
  const labels = ["2nd", "1st", "3rd"];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 8,
        marginBottom: 40,
      }}
    >
      {order.map((resultIdx, displayIdx) => {
        const result = results[resultIdx];
        if (!result) return null;
        const config = POSITION_CONFIG[resultIdx];
        const isFirst = resultIdx === 0;
        return (
          <div
            key={resultIdx}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              flex: 1,
              maxWidth: 200,
            }}
          >
            {/* Winner name above podium */}
            <div
              style={{
                textAlign: "center",
                marginBottom: 10,
                padding: "8px 12px",
                borderRadius: 12,
                backgroundColor: T.white,
                border: `1px solid ${config.border}`,
                boxShadow: `0 4px 16px ${config.glow}`,
                maxWidth: "100%",
              }}
            >
              <p
                style={{
                  margin: "0 0 2px",
                  fontSize: isFirst ? "1rem" : "0.85rem",
                  fontWeight: 900,
                  color: T.ink,
                  fontFamily: "'Sora', sans-serif",
                  lineHeight: 1.2,
                }}
              >
                {result.participantName}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.68rem",
                  color: T.muted,
                  fontWeight: 500,
                }}
              >
                {result.college}
              </p>
              {result.score && (
                <p
                  style={{
                    margin: "4px 0 0",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: config.textColor,
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {result.score}
                </p>
              )}
            </div>

            {/* Medal icon */}
            <div
              style={{
                fontSize: isFirst ? "2.5rem" : "2rem",
                marginBottom: 6,
                filter: `drop-shadow(0 4px 8px ${config.glow})`,
              }}
            >
              {config.icon}
            </div>

            {/* Podium block */}
            <div
              style={{
                width: "100%",
                height: heights[displayIdx],
                background: config.bg,
                borderRadius: "12px 12px 0 0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                boxShadow: `0 -4px 20px ${config.glow}`,
                position: "relative",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: isFirst ? "1.8rem" : "1.4rem",
                  fontWeight: 900,
                  color: "#fff",
                  fontFamily: "'Sora', sans-serif",
                  textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                }}
              >
                {labels[displayIdx]}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.85)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {config.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ResultCard({ result, index }) {
  const config = index < 3 ? POSITION_CONFIG[index] : null;
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        borderRadius: 18,
        overflow: "hidden",
        border: `1.5px solid ${config ? config.border : T.border}`,
        background: config ? config.cardBg : T.white,
        boxShadow: config
          ? `0 4px 20px ${config.glow}`
          : "0 2px 10px rgba(0,0,0,0.04)",
        transition: "all 0.25s",
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = config
          ? `0 8px 32px ${config.glow}`
          : "0 8px 24px rgba(0,0,0,0.08)";
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = config
          ? `0 4px 20px ${config.glow}`
          : "0 2px 10px rgba(0,0,0,0.04)";
      }}
    >
      <div
        style={{
          padding: "18px 22px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Medal / position */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            flexShrink: 0,
            background: config
              ? config.bg
              : "linear-gradient(135deg,#e2e8f0,#cbd5e1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: config ? "1.6rem" : "1rem",
            fontWeight: 900,
            color: "#fff",
            boxShadow: config ? `0 4px 14px ${config.glow}` : "none",
            fontFamily: "'Sora', sans-serif",
          }}
        >
          {config ? config.icon : result.position}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 4,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {result.participantName}
            </h3>
            {config && (
              <span
                style={{
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 10,
                  backgroundColor: config.border,
                  color: config.textColor,
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                {config.label}
              </span>
            )}
            {result.isTeam && result.members && (
              <span
                style={{ fontSize: "0.72rem", color: T.muted, fontWeight: 500 }}
              >
                👥 {result.members} members
              </span>
            )}
          </div>
          <p
            style={{
              margin: "0 0 2px",
              fontSize: "0.8rem",
              color: T.slate,
              fontWeight: 500,
            }}
          >
            🏫 {result.college}
          </p>
          {result.score && (
            <p
              style={{
                margin: 0,
                fontSize: "0.82rem",
                fontWeight: 700,
                color: config ? config.textColor : T.slate,
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              📊 {result.score}
            </p>
          )}
        </div>

        {/* Position badge + expand */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 8,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              padding: "6px 14px",
              borderRadius: 20,
              background: config
                ? config.bg
                : "linear-gradient(135deg,#e2e8f0,#cbd5e1)",
              color: "#fff",
              fontSize: "0.82rem",
              fontWeight: 900,
              fontFamily: "'Sora', sans-serif",
              boxShadow: config ? `0 2px 8px ${config.glow}` : "none",
            }}
          >
            {result.position} Place
          </div>
          {result.remarks && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              style={{
                fontSize: "0.72rem",
                color: T.muted,
                fontWeight: 600,
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                padding: 0,
                display: "flex",
                alignItems: "center",
                gap: 3,
              }}
            >
              {expanded ? "Less ▲" : "Remarks ▼"}
            </button>
          )}
        </div>
      </div>

      {/* Remarks expandable */}
      {expanded && result.remarks && (
        <div
          style={{
            padding: "12px 22px 18px",
            borderTop: `1px solid ${config ? config.border : T.border}`,
            background: "rgba(255,255,255,0.6)",
          }}
        >
          <p
            style={{
              margin: "0 0 4px",
              fontSize: "0.65rem",
              fontWeight: 700,
              color: T.muted,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Judge Remarks
          </p>
          <p
            style={{
              margin: 0,
              fontSize: "0.875rem",
              color: T.slate,
              lineHeight: 1.65,
              fontStyle: "italic",
            }}
          >
            "{result.remarks}"
          </p>
        </div>
      )}
    </div>
  );
}

export default function Results() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    /* MOCK — replace when backend ready */
    setTimeout(() => {
      const found = MOCK_RESULTS[id];
      if (found) {
        setData(found);
        setLoading(false);
      } else {
        axiosInstance
          .get(`/results/${id}`)
          .then((res) => {
            setData(res.data);
            setLoading(false);
          })
          .catch(() => {
            setError("Results not found or not yet declared.");
            setLoading(false);
          });
      }
    }, 400);
  }, [id]);

  if (loading)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8fafc",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: "2.5rem",
              marginBottom: 12,
              animation: "bounce 1s infinite",
            }}
          >
            🏆
          </div>
          <p
            style={{
              color: T.muted,
              fontSize: "0.875rem",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Loading results…
          </p>
        </div>
        <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}`}</style>
      </div>
    );

  if (error || !data)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 16,
          backgroundColor: "#f8fafc",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <p style={{ fontSize: "3rem" }}>📋</p>
        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: 800,
            color: T.ink,
            fontFamily: "'Sora', sans-serif",
            margin: 0,
          }}
        >
          Results Not Yet Declared
        </h2>
        <p style={{ color: T.muted, fontSize: "0.875rem", margin: 0 }}>
          {error ||
            "The organizer has not declared results yet. Check back later."}
        </p>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "10px 24px",
            borderRadius: 10,
            border: "none",
            background: "linear-gradient(135deg,#16a34a,#4ade80)",
            color: "#fff",
            fontSize: "0.875rem",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          ← Go Back
        </button>
      </div>
    );

  const { event, results, totalParticipants, declaredOn } = data;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes fadeUp   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes bounce   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @media(max-width:640px) { .results-grid{grid-template-columns:1fr!important} }
      `}</style>

      {/* ── HERO SECTION ── */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        {event.image && (
          <div style={{ position: "absolute", inset: 0 }}>
            <img
              src={event.image}
              alt={event.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(15,23,42,0.7) 0%, rgba(15,23,42,0.9) 100%)",
              }}
            />
          </div>
        )}
        {!event.image && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg,#0f172a,#1e293b,#0d2218)",
            }}
          />
        )}

        <div
          style={{
            position: "relative",
            maxWidth: 860,
            margin: "0 auto",
            padding: "60px 24px 48px",
          }}
        >
          {/* Back */}
          <button
            onClick={() => navigate(-1)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 16px",
              borderRadius: 10,
              border: "none",
              backgroundColor: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              fontSize: "0.82rem",
              fontWeight: 600,
              cursor: "pointer",
              marginBottom: 28,
              transition: "all 0.2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.25)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.15)")
            }
          >
            ← Back
          </button>

          {/* Trophy animation */}
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div
              style={{
                fontSize: "3.5rem",
                marginBottom: 6,
                display: "inline-block",
                animation: "bounce 2s ease-in-out infinite",
                filter: "drop-shadow(0 0 20px rgba(251,191,36,0.5))",
              }}
            >
              🏆
            </div>
          </div>

          {/* Labels */}
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  padding: "4px 14px",
                  borderRadius: 20,
                  background: "linear-gradient(135deg,#f59e0b,#d97706)",
                  color: "#fff",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  boxShadow: "0 3px 12px rgba(245,158,11,0.4)",
                }}
              >
                ✦ Official Results
              </span>
              <span
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  padding: "4px 14px",
                  borderRadius: 20,
                  backgroundColor: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(255,255,255,0.9)",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.08em",
                }}
              >
                {event.category}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(1.5rem,4vw,2.4rem)",
                fontWeight: 900,
                color: "#ffffff",
                fontFamily: "'Sora', sans-serif",
                letterSpacing: "-0.03em",
                margin: "0 0 14px",
                lineHeight: 1.15,
                textShadow: "0 2px 20px rgba(0,0,0,0.5)",
              }}
            >
              {event.title}
            </h1>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                flexWrap: "wrap",
              }}
            >
              {[
                {
                  icon: "📍",
                  text: `${event.venue?.name}, ${event.venue?.city}`,
                },
                {
                  icon: "📅",
                  text: `${event.startDate}${event.endDate !== event.startDate ? ` → ${event.endDate}` : ""}`,
                },
                { icon: "👥", text: `${totalParticipants} Participants` },
                { icon: "📢", text: `Declared: ${declaredOn}` },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{ display: "flex", alignItems: "center", gap: 5 }}
                >
                  <span style={{ fontSize: "0.85rem" }}>{item.icon}</span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.8)",
                      fontWeight: 500,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div
        style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px 60px" }}
      >
        {/* Podium */}
        {results.length >= 2 && (
          <div style={{ marginBottom: 48, animation: "fadeUp 0.5s ease" }}>
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <p
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: T.muted,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                  margin: "0 0 8px",
                }}
              >
                🏟️ Podium
              </p>
              <h2
                style={{
                  fontSize: "1.4rem",
                  fontWeight: 900,
                  color: T.ink,
                  fontFamily: "'Sora', sans-serif",
                  margin: 0,
                  letterSpacing: "-0.02em",
                }}
              >
                Champions of the Event
              </h2>
            </div>
            <Podium results={results} />
          </div>
        )}

        {/* Full results list */}
        <div
          style={{ marginBottom: 32, animation: "fadeUp 0.5s ease 0.1s both" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 4px",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: T.muted,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Complete Standings
              </p>
              <h2
                style={{
                  margin: 0,
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  color: T.ink,
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                All Results
              </h2>
            </div>
            <div
              style={{
                padding: "6px 16px",
                borderRadius: 20,
                backgroundColor: T.greenBg,
                border: `1px solid ${T.greenB}`,
                fontSize: "0.82rem",
                fontWeight: 700,
                color: T.green,
              }}
            >
              {results.length} Winners Declared
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {results.map((result, i) => (
              <div
                key={i}
                style={{ animation: `fadeUp 0.4s ease ${i * 80}ms both` }}
              >
                <ResultCard result={result} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Organizer info */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 18,
            backgroundColor: T.white,
            border: `1px solid ${T.border}`,
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            animation: "fadeUp 0.5s ease 0.2s both",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "linear-gradient(135deg,#16a34a,#4ade80)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2rem",
                flexShrink: 0,
                boxShadow: "0 3px 12px rgba(22,163,74,0.3)",
              }}
            >
              🏫
            </div>
            <div>
              <p
                style={{
                  margin: "0 0 2px",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: T.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Organized by
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: T.ink,
                }}
              >
                {event.organizer?.name || "CampusConnect"}
              </p>
            </div>
          </div>
          <Link
            to="/home"
            style={{
              padding: "10px 22px",
              borderRadius: 10,
              textDecoration: "none",
              background: "linear-gradient(135deg,#16a34a,#4ade80)",
              color: "#fff",
              fontSize: "0.875rem",
              fontWeight: 700,
              boxShadow: "0 3px 12px rgba(22,163,74,0.3)",
            }}
          >
            Browse More Events →
          </Link>
        </div>
      </div>
    </div>
  );
}
