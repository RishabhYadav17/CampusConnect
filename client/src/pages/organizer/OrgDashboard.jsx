import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import axiosInstance from "../../utils/axiosInstance.js";
import { getMyEvents } from "./../../services/eventService.js"
import { formatDate } from "../../utils/helpers.js";

/* ══════════════════════════════════════
   MOCK DATA — delete when backend ready
══════════════════════════════════════ */
const MOCK_EVENTS = [
  {
    _id: "event1",
    title: "Inter College Cricket Championship 2025",
    category: "Cricket",
    eventType: "team",
    fee: 500,
    published: true,
    startDate: "Apr 15, 2025",
    endDate: "Apr 20, 2025",
    registrationDeadline: "Apr 10, 2025",
    venue: { name: "Wankhede Stadium", city: "Mumbai", state: "Maharashtra" },
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&h=220&fit=crop",
    teamSettings: { min: 11, max: 15 },
    registrations: [
      {
        _id: "r1",
        teamName: "Thunder Strikers",
        college: "IIT Bombay",
        status: "confirmed",
        registeredAt: "Mar 10",
        members: 11,
      },
      {
        _id: "r2",
        teamName: "Royal Warriors",
        college: "BITS Pilani",
        status: "confirmed",
        registeredAt: "Mar 12",
        members: 13,
      },
      {
        _id: "r3",
        teamName: "Fire Hawks",
        college: "NIT Trichy",
        status: "confirmed",
        registeredAt: "Mar 15",
        members: 11,
      },
      {
        _id: "r4",
        teamName: "Black Panthers",
        college: "VIT Vellore",
        status: "pending",
        registeredAt: "Mar 18",
        members: 12,
      },
    ],
  },
  {
    _id: "event2",
    title: "Naach Utsav — Inter College Dance Fest",
    category: "Dancing",
    eventType: "solo",
    fee: 0,
    published: true,
    startDate: "May 5, 2025",
    endDate: "May 5, 2025",
    registrationDeadline: "May 1, 2025",
    venue: { name: "NSCI Dome", city: "Mumbai", state: "Maharashtra" },
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=220&fit=crop",
    teamSettings: { min: 1, max: 1 },
    registrations: [
      {
        _id: "r5",
        name: "Priya Sharma",
        college: "Delhi University",
        status: "confirmed",
        registeredAt: "Apr 1",
      },
      {
        _id: "r6",
        name: "Ravi Kumar",
        college: "Mumbai University",
        status: "confirmed",
        registeredAt: "Apr 3",
      },
      {
        _id: "r7",
        name: "Anjali Singh",
        college: "Pune University",
        status: "confirmed",
        registeredAt: "Apr 5",
      },
      {
        _id: "r8",
        name: "Karan Mehta",
        college: "IIT Delhi",
        status: "confirmed",
        registeredAt: "Apr 7",
      },
      {
        _id: "r9",
        name: "Sneha Patel",
        college: "NMIMS Mumbai",
        status: "pending",
        registeredAt: "Apr 9",
      },
    ],
  },
  {
    _id: "event3",
    title: "Sur Sangram — National Vocal Championship",
    category: "Singing",
    eventType: "solo",
    fee: 200,
    published: false,
    startDate: "Apr 20, 2025",
    endDate: "Apr 20, 2025",
    registrationDeadline: "Apr 15, 2025",
    venue: { name: "Siri Fort Auditorium", city: "Delhi", state: "Delhi" },
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=220&fit=crop",
    teamSettings: { min: 1, max: 1 },
    registrations: [],
  },
  {
    _id: "event4",
    title: "National College Football League 2025",
    category: "Football",
    eventType: "team",
    fee: 1000,
    published: true,
    startDate: "Apr 22, 2025",
    endDate: "Apr 28, 2025",
    registrationDeadline: "Apr 18, 2025",
    venue: { name: "Salt Lake Stadium", city: "Kolkata", state: "West Bengal" },
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=220&fit=crop",
    teamSettings: { min: 11, max: 16 },
    registrations: [
      {
        _id: "r10",
        teamName: "FC Kolkata",
        college: "Jadavpur University",
        status: "confirmed",
        registeredAt: "Mar 20",
        members: 14,
      },
      {
        _id: "r11",
        teamName: "Mumbai Kickers",
        college: "IIT Bombay",
        status: "confirmed",
        registeredAt: "Mar 22",
        members: 11,
      },
      {
        _id: "r12",
        teamName: "Delhi FC",
        college: "DU Sports Club",
        status: "pending",
        registeredAt: "Mar 25",
        members: 13,
      },
    ],
  },
];

/* ── Design tokens ── */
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
  redB: "#fecaca",
  amber: "#d97706",
  amberBg: "#fffbeb",
  amberB: "#fde68a",
  blue: "#2563eb",
  blueBg: "#eff6ff",
  blueB: "#bfdbfe",
};

const getInitials = (str) =>
  str
    ? str
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
    : "OG";

/* ── Badge ── */
function Badge({ children, color }) {
  const map = {
    green: { bg: T.greenBg, border: T.greenB, text: T.green },
    amber: { bg: T.amberBg, border: T.amberB, text: T.amber },
    red: { bg: T.redBg, border: T.redB, text: T.red },
    blue: { bg: T.blueBg, border: T.blueB, text: T.blue },
    slate: { bg: "#f8fafc", border: T.border, text: T.slate },
  };
  const s = map[color] || map.slate;
  return (
    <span
      style={{
        fontSize: "0.62rem",
        fontWeight: 700,
        padding: "3px 10px",
        borderRadius: 20,
        letterSpacing: "0.07em",
        textTransform: "uppercase",
        fontFamily: "'JetBrains Mono', monospace",
        backgroundColor: s.bg,
        border: `1px solid ${s.border}`,
        color: s.text,
      }}
    >
      {children}
    </span>
  );
}

/* ── Stat Card ── */
function StatCard({ icon, label, value, sub, gradient }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: T.white,
        border: `1px solid ${T.border}`,
        boxShadow: hovered
          ? "0 8px 32px rgba(0,0,0,0.1)"
          : "0 2px 12px rgba(0,0,0,0.05)",
        transition: "all 0.25s",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
      }}
    >
      <div style={{ height: 4, background: gradient }} />
      <div style={{ padding: "20px 22px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.3rem",
              boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            }}
          >
            {icon}
          </div>
          {sub && (
            <span
              style={{ fontSize: "0.72rem", fontWeight: 600, color: T.muted }}
            >
              {sub}
            </span>
          )}
        </div>
        <p
          style={{
            margin: "0 0 3px",
            fontSize: "2rem",
            fontWeight: 900,
            color: T.ink,
            fontFamily: "'Sora', sans-serif",
            lineHeight: 1,
          }}
        >
          {value}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "0.8rem",
            color: T.muted,
            fontWeight: 500,
          }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   DECLARE RESULTS MODAL
══════════════════════════════════════ */




/* ══════════════════════════════════════
   EVENT DETAIL SIDE PANEL
══════════════════════════════════════ */
function EventPanel({ event, onClose, onDeclareResults }) {
  const navigate = useNavigate();
  const isTeam = event.eventType === "team";
  const regs = event.registrations || [];
  const confirmed = regs.filter((r) => r.status === "confirmed").length;
  const revenue = confirmed * (event.registrationFee || 0);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "rgba(15,23,42,0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 500,
          backgroundColor: T.white,
          height: "100%",
          overflowY: "auto",
          boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
        }}
      >
        {/* Image + header */}
        {event.image ? (
          <div
            style={{ height: 180, overflow: "hidden", position: "relative" }}
          >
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
                  "linear-gradient(to top,rgba(0,0,0,0.7),transparent)",
              }}
            />
            <button
              onClick={onClose}
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 32,
                height: 32,
                borderRadius: 10,
                border: "none",
                backgroundColor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.9rem",
              }}
            >
              ✕
            </button>
            <div
              style={{ position: "absolute", bottom: 12, left: 16, right: 60 }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "1rem",
                  fontWeight: 900,
                  color: "#fff",
                  fontFamily: "'Sora', sans-serif",
                  lineHeight: 1.2,
                }}
              >
                {event.title}
              </h2>
            </div>
          </div>
        ) : (
          <div
            style={{
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "1rem",
                fontWeight: 800,
                color: T.ink,
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {event.title}
            </h2>
            <button
              onClick={onClose}
              style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                border: `1px solid ${T.border}`,
                backgroundColor: "#f8fafc",
                cursor: "pointer",
                color: T.slate,
              }}
            >
              ✕
            </button>
          </div>
        )}
 
        {/* 🔥 ADMIN FEEDBACK IF REJECTED */}
        {event.approvalStatus === "rejected" && (
          <div
            style={{
              margin: "16px 20px 0",
              padding: "16px",
              borderRadius: 16,
              backgroundColor: T.redBg,
              border: `1.5px solid ${T.redB}`,
              animation: "fadeUp 0.3s ease",
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ fontSize: "1.2rem" }}>⚠️</span>
              <div>
                <p
                  style={{
                    margin: "0 0 4px",
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    color: "#dc2626",
                    fontFamily: "'Sora', sans-serif",
                  }}
                >
                  Event Rejected by Admin
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.8rem",
                    color: "#991b1b",
                    lineHeight: 1.5,
                  }}
                >
                  {event.adminNote || "Please review platform guidelines."}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                navigate(`/organizer/edit-event/${event._id}`);
                onClose();
              }}
              style={{
                marginTop: 12,
                width: "100%",
                padding: "8px",
                borderRadius: 8,
                border: "none",
                backgroundColor: "#dc2626",
                color: "#fff",
                fontSize: "0.75rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Edit & Resubmit →
            </button>
          </div>
        )}
 
        {/* Mini stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            padding: "14px 16px",
            gap: 8,
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          {[
            { label: "Registrations", value: regs.length, icon: "📋" },
            { label: "Confirmed", value: confirmed, icon: "✅" },
            {
              label: "Revenue",
              value:
                event.registrationFee > 0 ? `₹${(revenue / 1000).toFixed(1)}K` : "Free",
              icon: "💰",
            },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "10px 8px",
                borderRadius: 12,
                backgroundColor: "#f8fafc",
              }}
            >
              <p style={{ margin: "0 0 2px", fontSize: "1rem" }}>{s.icon}</p>
              <p
                style={{
                  margin: "0 0 2px",
                  fontSize: "1.1rem",
                  fontWeight: 900,
                  color: T.ink,
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                {s.value}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.58rem",
                  color: T.muted,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div style={{ padding: 20 }}>
          {/* Event details */}
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "0.7rem",
              fontWeight: 700,
              color: T.muted,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Event Details
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginBottom: 24,
            }}
          >
            {[
              { icon: "🏷️", label: "Category", value: event.category },
              {
                icon: "⚙️",
                label: "Format",
                value: isTeam
                  ? `Team (${event.teamSettings?.min}–${event.teamSettings?.max})`
                  : "Solo",
              },
              { icon: "📅", label: "Start", value: formatDate(event.startDate) },
              { icon: "📅", label: "End", value: formatDate(event.endDate) },
              {
                icon: "⏰",
                label: "Deadline",
                value: formatDate(event.registrationDeadline),
              },
              {
                icon: "📍",
                label: "Venue",
                value: event.venue
                  ? `${event.venue.name}, ${event.venue.city}`
                  : "—",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  backgroundColor: "#f8fafc",
                  border: `1px solid ${T.border}`,
                }}
              >
                <p
                  style={{
                    margin: "0 0 2px",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    color: T.muted,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {item.icon} {item.label}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: T.ink,
                  }}
                >
                  {item.value || "—"}
                </p>
              </div>
            ))}
          </div>

          {/* Registrations */}
          <p
            style={{
              margin: "0 0 12px",
              fontSize: "0.7rem",
              fontWeight: 700,
              color: T.muted,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {isTeam ? "Teams" : "Participants"} ({regs.length})
          </p>
          {regs.length === 0 ? (
            <div
              style={{
                padding: "24px",
                textAlign: "center",
                borderRadius: 14,
                backgroundColor: "#f8fafc",
                border: `1px dashed ${T.border}`,
                marginBottom: 20,
              }}
            >
              <p style={{ fontSize: "2rem", margin: "0 0 8px" }}>📋</p>
              <p style={{ margin: 0, fontSize: "0.82rem", color: T.muted }}>
                No registrations yet
              </p>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                marginBottom: 20,
              }}
            >
              {regs.map((reg, i) => (
                <div
                  key={reg._id}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 12,
                    backgroundColor: T.white,
                    border: `1px solid ${T.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      flexShrink: 0,
                      background:
                        i < 3
                          ? [
                            "linear-gradient(135deg,#fbbf24,#d97706)",
                            "linear-gradient(135deg,#cbd5e1,#94a3b8)",
                            "linear-gradient(135deg,#fb923c,#ea580c)",
                          ][i]
                          : "linear-gradient(135deg,#e2e8f0,#cbd5e1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: i < 3 ? "1rem" : "0.7rem",
                      fontWeight: 800,
                    }}
                  >
                    {i < 3 ? ["🥇", "🥈", "🥉"][i] : i + 1}
                  </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          margin: "0 0 2px",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          color: T.ink,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {isTeam ? reg.teamName : (reg.registeredBy?.name || "Solo Participant")}
                      </p>
                      <p
                        style={{ margin: 0, fontSize: "0.72rem", color: T.muted }}
                      >
                        {reg.participantInfo?.college || (isTeam && reg.teamMembers?.[0]?.college) || "N/A"}
                        {isTeam && reg.teamMembers?.length ? ` · ${reg.teamMembers.length} members` : ""}
                      </p>
                    </div>
                  <Badge color={reg.status === "confirmed" ? "green" : "amber"}>
                    {reg.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              onClick={() => navigate(`/organizer/declare-result/${event._id}`)}
              style={{
                width: "100%",
                padding: "13px",
                borderRadius: 12,
                border: "none",
                background: "linear-gradient(135deg,#f59e0b,#d97706)",
                color: "#fff",
                fontSize: "0.9rem",
                fontWeight: 800,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 4px 16px rgba(245,158,11,0.35)",
                transition: "all 0.2s",
              }}
            >
              🏆 Declare Results
            </button>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <button
                onClick={() => navigate(`/organizer/edit-event/${event._id}`)}
                style={{
                  padding: "11px",
                  borderRadius: 12,
                  border: `1.5px solid ${T.border}`,
                  backgroundColor: "#f8fafc",
                  color: T.slate,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = T.greenBg;
                  e.currentTarget.style.color = T.green;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#f8fafc";
                  e.currentTarget.style.color = T.slate;
                }}
              >
                ✏️ Edit Event
              </button>
              <button
                onClick={() => navigate(`/organizer/participants/${event._id}`)}
                style={{
                  padding: "11px",
                  borderRadius: 12,
                  border: `1.5px solid ${T.border}`,
                  backgroundColor: "#f8fafc",
                  color: T.slate,
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = T.blueBg;
                  e.currentTarget.style.color = T.blue;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#f8fafc";
                  e.currentTarget.style.color = T.slate;
                }}
              >
                👥 Participants
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN ORGANIZER DASHBOARD
══════════════════════════════════════ */
export default function OrgDashboard() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const isOrganizer = user?.role === "organizer";
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelected] = useState(null);
  const [declareFor, setDeclareFor] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await getMyEvents();
        console.log("API RESPONSE:", res.data);

        setEvents(res.data.events || []);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError(err.response?.data?.message || "Failed to fetch events.");
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const totalRegs = events.reduce(
    (s, e) => s + (e.registrations?.length || 0),
    0,
  );
  const totalRevenue = events.reduce(
    (s, e) =>
      s +
      (e.registrations?.filter((r) => r.status === "confirmed").length || 0) *
      (e.registrationFee || 0),
    0,
  );
  const published = events.filter((e) => e.status==="published").length;

  const filtered = events.filter((e) => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      (e.category && e.category.toLowerCase().includes(search.toLowerCase()));
    const matchFilter =
      filter === "all" ||
      (filter === "published" && e.status==="published") ||
      (filter === "draft" && e.status !== "published") ||
      (filter === "free" && !e.registrationFee) ||
      (filter === "paid" && e.registrationFee > 0);
    return matchSearch && matchFilter;
  });

  const [confirmModal, setConfirmModal] = useState(null); // { type:'delete'|'cancel', eventId, eventTitle }

  const handleDelete = (event) => {
    setConfirmModal({
      type: "delete",
      eventId: event._id,
      eventTitle: event.title,
    });
  };

  const handleCancel = (event) => {
    setConfirmModal({
      type: "cancel",
      eventId: event._id,
      eventTitle: event.title,
    });
  };

  const confirmAction = async () => {
    const { type, eventId } = confirmModal;
    try {
      if (type === "delete") {
        await axiosInstance.delete(`/events/${eventId}`);
        setEvents((p) => p.filter((e) => e._id !== eventId));
        if (selectedEvent && selectedEvent._id === eventId) setSelected(null);
      } else if (type === "cancel") {
        await axiosInstance.put(`/events/${eventId}/cancel`);
        setEvents((p) =>
          p.map((e) =>
            e._id === eventId ? { ...e, status: "cancelled" } : e,
          ),
        );
      }
    } catch (err) {
      console.error(err);
      alert("Action failed: " + (err.response?.data?.message || err.message));
    }
    setConfirmModal(null);
  };

const handlePublish = async (id) => {
  try {
    await axiosInstance.put(`/events/${id}/publish`);

    setEvents((prev) =>
      prev.map((e) =>
        e._id === id ? { ...e, status: "published" } : e
      )
    );
  } catch (err) {
    console.error(err);
  }
};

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
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: `3px solid ${T.green}`,
              borderTopColor: "transparent",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 16px",
            }}
          />
          <p style={{ color: T.muted, fontSize: "0.875rem" }}>
            Loading your dashboard…
          </p>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );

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
        @keyframes spin          { to { transform: rotate(360deg) } }
        @keyframes fadeUp        { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: translateY(0) } }
        @media (max-width: 640px) {
          .stat-grid  { grid-template-columns: 1fr 1fr !important }
          .event-grid { grid-template-columns: 1fr !important }
        }
      `}</style>

      {/* ── TOP NAVBAR ── */}
      <div
        style={{
          backgroundColor: T.white,
          borderBottom: `1px solid ${T.border}`,
          boxShadow: "0 1px 16px rgba(0,0,0,0.05)",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 28px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div>
              <span
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  color: T.green,
                }}
              >
                Campus
              </span>
              <span
                style={{
                  fontFamily: "'Sora', sans-serif",
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  color: T.ink,
                }}
              >
                Connect
              </span>
            </div>
            <div style={{ width: 1, height: 24, backgroundColor: T.border }} />
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: T.ink,
                }}
              >
                Organizer Dashboard
              </p>
              <p style={{ margin: 0, fontSize: "0.7rem", color: T.muted }}>
                Welcome back, {user?.name?.split(" ")[0] || "Organizer"}
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link
              to="/organizer/create-event"
              style={{
                padding: "9px 20px",
                borderRadius: 10,
                background: "linear-gradient(135deg,#16a34a,#4ade80)",
                color: "#fff",
                fontSize: "0.875rem",
                fontWeight: 800,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 6,
                boxShadow: "0 3px 12px rgba(22,163,74,0.3)",
                transition: "all 0.2s",
              }}
            >
              <span>+</span> New Event
            </Link>
            <Link
              to="/profile"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background:
                  "linear-gradient(135deg,rgba(22,163,74,0.15),rgba(22,163,74,0.08))",
                border: `1.5px solid ${T.greenB}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 800,
                color: T.green,
                textDecoration: "none",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {getInitials(user?.name)}
            </Link>
          </div>
        </div>
      </div>

      {error && (
        <div
          style={{
            maxWidth: 1200,
            margin: "20px auto 0",
            padding: "16px 24px",
            backgroundColor: T.redBg,
            border: `1px solid ${T.redB}`,
            borderRadius: 16,
            color: "#b91c1c",
            fontSize: "0.875rem",
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "'DM Sans', sans-serif",
            animation: "fadeUp 0.3s ease",
          }}
        >
          <span style={{ fontSize: "1.2rem" }}>⚠️</span>
          <div>
            <p style={{ margin: 0, fontWeight: 700 }}>Access Issue</p>
            <p style={{ margin: 0, opacity: 0.8 }}>{error}</p>
          </div>
        </div>
      )}

      <div
        style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 28px 60px" }}
      >
        {/* ── STATS ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 18,
            marginBottom: 32,
          }}
          className="stat-grid"
        >
          <StatCard
            icon="🎪"
            label="Total Events"
            value={events.length}
            gradient="linear-gradient(135deg,#16a34a,#4ade80)"
          />
          <StatCard
            icon="✅"
            label="Published Events"
            value={published}
            gradient="linear-gradient(135deg,#2563eb,#60a5fa)"
          />
          <StatCard
            icon="📋"
            label="Total Registrations"
            value={totalRegs}
            gradient="linear-gradient(135deg,#7c3aed,#a78bfa)"
          />
          <StatCard
            icon="💰"
            label="Total Revenue"
            value={
              totalRevenue > 0 ? `₹${(totalRevenue / 1000).toFixed(1)}K` : "₹0"
            }
            sub={totalRevenue > 0 ? "This season" : ""}
            gradient="linear-gradient(135deg,#f59e0b,#fbbf24)"
          />
        </div>

        {/* ── FILTERS + SEARCH ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {[
              { key: "all", label: "All Events" },
              { key: "published", label: "Published" },
              { key: "draft", label: "Drafts" },
              { key: "paid", label: "Paid" },
              { key: "free", label: "Free" },
            ].map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                style={{
                  padding: "7px 16px",
                  borderRadius: 20,
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "'DM Sans', sans-serif",
                  backgroundColor: filter === f.key ? T.green : T.white,
                  color: filter === f.key ? "#fff" : T.slate,
                  border: filter === f.key ? "none" : `1px solid ${T.border}`,
                  boxShadow:
                    filter === f.key
                      ? "0 3px 12px rgba(22,163,74,0.3)"
                      : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: T.muted,
                fontSize: "0.8rem",
              }}
            >
              🔍
            </span>
            <input
              type="text"
              placeholder="Search events…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: "10px 14px 10px 40px",
                borderRadius: 14,
                outline: "none",
                border: `1.5px solid ${T.border}`,
                backgroundColor: T.white,
                fontSize: "0.85rem",
                fontFamily: "'DM Sans', sans-serif",
                color: T.ink,
                width: 260,
                transition: "all 0.2s",
                boxSizing: "border-box",
                boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = T.green;
                e.target.style.boxShadow = "0 0 0 4px rgba(22,163,74,0.1)";
                e.target.style.width = "300px";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = T.border;
                e.target.style.boxShadow = "0 2px 6px rgba(0,0,0,0.02)";
                e.target.style.width = "260px";
              }}
            />
          </div>
        </div>

        {/* ── EVENT CARDS ── */}
        {filtered.length === 0 ? (
          <div
            style={{
              padding: "64px 24px",
              textAlign: "center",
              backgroundColor: T.white,
              borderRadius: 20,
              border: `1px dashed ${T.border}`,
            }}
          >
            <p style={{ fontSize: "3rem", marginBottom: 12 }}>🎪</p>
            <p
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: T.ink,
                margin: "0 0 6px",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              No events found
            </p>
            <p
              style={{
                fontSize: "0.85rem",
                color: T.muted,
                margin: "0 0 20px",
              }}
            >
              {search
                ? `No results for "${search}"`
                : "Create your first event to get started"}
            </p>
            <Link
              to="/organizer/create-event"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "11px 24px",
                borderRadius: 12,
                textDecoration: "none",
                background: "linear-gradient(135deg,#16a34a,#4ade80)",
                color: "#fff",
                fontSize: "0.875rem",
                fontWeight: 700,
              }}
            >
              + Create Event
            </Link>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
            }}
            className="event-grid"
          >
            {filtered.map((event, idx) => {
              const regs = event.registrations || [];
              const confirmed = regs.filter(
                (r) => r.status === "confirmed",
              ).length;
              const isTeam = event.eventType === "team";

              return (
                <div
                  key={event._id}
                  style={{
                    backgroundColor: T.white,
                    borderRadius: 20,
                    border: `1px solid ${T.border}`,
                    overflow: "hidden",
                    boxShadow: "0 2px 14px rgba(0,0,0,0.05)",
                    transition: "all 0.3s",
                    animation: `fadeUp 0.4s ease ${idx * 60}ms both`,
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 12px 40px rgba(0,0,0,0.1)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 2px 14px rgba(0,0,0,0.05)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Image */}
                  <div
                    style={{
                      height: 150,
                      overflow: "hidden",
                      position: "relative",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelected(event)}
                  >
                    {event.banner ? (
                      <img
                        src={event.banner}
                        alt={event.title}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "2.5rem",
                        }}
                      >
                        🎪
                      </div>
                    )}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top,rgba(0,0,0,0.6),transparent)",
                      }}
                    />
                    <div style={{ position: "absolute", top: 10, right: 10, display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
                      <Badge color={event.status === "published" ? "green" : "amber"}>
                        {event.status === "published" ? "Live" : "Draft"}
                      </Badge>
                      {event.status !== "published" && (
                        <Badge color={event.approvalStatus === "approved" ? "blue" : event.approvalStatus === "rejected" ? "red" : "slate"}>
                          {event.approvalStatus === "approved" ? "Approved" : event.approvalStatus === "rejected" ? "Rejected" : "Pending Admin"}
                        </Badge>
                      )}
                    </div>
                    <div style={{ position: "absolute", top: 10, left: 10 }}>
                      <Badge color="slate">{event.category}</Badge>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        bottom: 10,
                        left: 14,
                        right: 14,
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.9rem",
                          fontWeight: 800,
                          color: "#fff",
                          fontFamily: "'Sora', sans-serif",
                          lineHeight: 1.2,
                        }}
                      >
                        {event.title}
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: "14px 18px 16px" }}>
                    {/* Mini stats */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 8,
                        marginBottom: 14,
                      }}
                    >
                      {[
                        { label: "Registered", value: regs.length, icon: "📋" },
                        { label: "Confirmed", value: confirmed, icon: "✅" },
                        {
                          label: "Fee",
                          value: event.registrationFee > 0 ? `₹${event.registrationFee}` : "Free",
                          icon: "💰",
                        },
                      ].map((s) => (
                        <div
                          key={s.label}
                          style={{
                            textAlign: "center",
                            padding: "8px 6px",
                            borderRadius: 10,
                            backgroundColor: "#f8fafc",
                          }}
                        >
                          <p style={{ margin: "0 0 2px", fontSize: "0.8rem" }}>
                            {s.icon}
                          </p>
                          <p
                            style={{
                              margin: "0 0 1px",
                              fontSize: "0.9rem",
                              fontWeight: 800,
                              color: T.ink,
                              fontFamily: "'Sora', sans-serif",
                            }}
                          >
                            {s.value}
                          </p>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.56rem",
                              color: T.muted,
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em",
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            {s.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Info rows */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                        marginBottom: 14,
                        paddingBottom: 14,
                        borderBottom: "1px solid #f1f5f9",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                        }}
                      >
                        <span style={{ fontSize: "0.78rem" }}>📅</span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: T.slate,
                            fontWeight: 500,
                          }}
                        >
                          {formatDate(event.startDate)} → {formatDate(event.endDate)}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                        }}
                      >
                        <span style={{ fontSize: "0.78rem" }}>⏰</span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: "#d97706",
                            fontWeight: 700,
                          }}
                        >
                          Deadline: {formatDate(event.registrationDeadline)}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                        }}
                      >
                        <span style={{ fontSize: "0.78rem" }}>📍</span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: T.slate,
                            fontWeight: 500,
                          }}
                        >
                          {event.venue?.name}, {event.venue?.city}
                        </span>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                        }}
                      >
                        <span style={{ fontSize: "0.78rem" }}>⚙️</span>
                        <span
                          style={{
                            fontSize: "0.75rem",
                            color: T.slate,
                            fontWeight: 500,
                          }}
                        >
                          {isTeam
                            ? `Team · ${event.teamSettings?.min}–${event.teamSettings?.max} players`
                            : "Solo Event"}
                        </span>
                      </div>
                    </div>

                    {/* ── Action buttons ── */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                      }}
                    >
                      {/* Row 1 */}
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          onClick={() => setSelected(event)}
                          style={{
                            flex: 1,
                            padding: "9px",
                            borderRadius: 10,
                            border: "none",
                            background:
                              "linear-gradient(135deg,#16a34a,#4ade80)",
                            color: "#fff",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform =
                              "translateY(-1px)";
                            e.currentTarget.style.boxShadow =
                              "0 4px 12px rgba(22,163,74,0.35)";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          📋 Details
                        </button>

                        <button
                          onClick={() => navigate(`/organizer/declare-result/${event._id}`)}
                          style={{
                            flex: 1,
                            padding: "9px",
                            borderRadius: 10,
                            border: "none",
                            background:
                              "linear-gradient(135deg,#f59e0b,#d97706)",
                            color: "#fff",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.transform =
                              "translateY(-1px)";
                            e.currentTarget.style.boxShadow =
                              "0 4px 12px rgba(245,158,11,0.35)";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          🏆 Results
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/organizer/edit-event/${event._id}`)
                          }
                          style={{
                            padding: "9px 12px",
                            borderRadius: 10,
                            border: `1.5px solid ${T.border}`,
                            backgroundColor: "#f8fafc",
                            color: T.slate,
                            fontSize: "0.85rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = T.greenBg;
                            e.currentTarget.style.borderColor = T.greenB;
                            e.currentTarget.style.color = T.green;
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = "#f8fafc";
                            e.currentTarget.style.borderColor = T.border;
                            e.currentTarget.style.color = T.slate;
                          }}
                        >
                          ✏️
                        </button>

                        {event.status === "draft" && (
                          <button
                            onClick={() => handlePublish(event._id)}
                            disabled={event.approvalStatus !== "approved"}
                            style={{
                              padding: "9px 12px",
                              borderRadius: 10,
                              border: `1.5px solid ${T.blueB}`,
                              backgroundColor: T.blueBg,
                              color: T.blue,
                              fontSize: "0.85rem",
                              fontWeight: 700,
                              cursor: event.approvalStatus !== "approved" ? "not-allowed" : "pointer",
                              opacity: event.approvalStatus !== "approved" ? 0.5 : 1,
                              transition: "all 0.2s",
                            }}
                            title={
                              event.approvalStatus !== "approved"
                                ? "Waiting for admin approval"
                                : "Publish Event"
                            }
                          >
                            🚀
                          </button>
                        )}
                      </div>

                      {/* Row 2 — Destructive actions */}
                      {!event.cancelled && (
                        <div style={{ display: "flex", gap: 8 }}>
                          {/* Cancel — organizer only */}
                          {isOrganizer && (
                            <button
                              onClick={() => handleCancel(event)}
                              style={{
                                flex: 1,
                                padding: "9px 12px",
                                borderRadius: 10,
                                border: "1.5px solid #fed7aa",
                                backgroundColor: "#fff7ed",
                                color: "#ea580c",
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "all 0.2s",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 5,
                              }}
                              onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "#ffedd5";
                              }}
                              onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "#fff7ed";
                              }}
                            >
                              🚫 Cancel Event
                            </button>
                          )}

                          {/* Delete — organizer + admin */}
                          {(isOrganizer || isAdmin) && (
                            <button
                              onClick={() => handleDelete(event)}
                              style={{
                                flex: 1,
                                padding: "9px 12px",
                                borderRadius: 10,
                                border: `1.5px solid ${T.redB}`,
                                backgroundColor: T.redBg,
                                color: T.red,
                                fontSize: "0.78rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "all 0.2s",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 5,
                              }}
                              onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor =
                                  "#fee2e2";
                              }}
                              onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = T.redBg;
                              }}
                            >
                              🗑️ Delete Event
                            </button>
                          )}
                        </div>
                      )}

                      {/* Cancelled badge */}
                      {event.cancelled && (
                        <div
                          style={{
                            padding: "8px",
                            borderRadius: 10,
                            textAlign: "center",
                            backgroundColor: "#fff7ed",
                            border: "1px solid #fed7aa",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            color: "#ea580c",
                          }}
                        >
                          🚫 This event has been cancelled
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── EVENT DETAIL PANEL ── */}
      {selectedEvent && (
        <EventPanel
          event={selectedEvent}
          onClose={() => setSelected(null)}
          onDeclareResults={() => {
            navigate(`/organizer/declare-result/${selectedEvent._id}`);
            setSelected(null);
          }}
        />
      )}



      {/* ── CONFIRM DELETE / CANCEL MODAL ── */}
      {confirmModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 300,
            backgroundColor: "rgba(15,23,42,0.75)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              backgroundColor: T.white,
              borderRadius: 24,
              padding: "36px 32px",
              maxWidth: 420,
              width: "100%",
              boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
              animation: "fadeUp 0.3s ease",
              textAlign: "center",
            }}
          >
            {/* Icon */}
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                margin: "0 auto 20px",
                backgroundColor:
                  confirmModal.type === "delete" ? T.redBg : "#fff7ed",
                border: `2px solid ${confirmModal.type === "delete" ? T.redB : "#fed7aa"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.8rem",
              }}
            >
              {confirmModal.type === "delete" ? "🗑️" : "🚫"}
            </div>

            {/* Title */}
            <h3
              style={{
                margin: "0 0 10px",
                fontSize: "1.15rem",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {confirmModal.type === "delete"
                ? "Delete Event?"
                : "Cancel Event?"}
            </h3>

            {/* Event name */}
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                marginBottom: 14,
                backgroundColor: "#f8fafc",
                border: `1px solid ${T.border}`,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  color: T.ink,
                }}
              >
                {confirmModal.eventTitle}
              </p>
            </div>

            {/* Warning */}
            <p
              style={{
                color: T.slate,
                fontSize: "0.85rem",
                lineHeight: 1.65,
                margin: "0 0 24px",
              }}
            >
              {confirmModal.type === "delete"
                ? "This will permanently delete the event and all its registrations. This action cannot be undone."
                : "This will cancel the event. All registered participants will be notified. You cannot undo this."}
            </p>

            {/* Who can do what note */}
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 10,
                marginBottom: 24,
                backgroundColor:
                  confirmModal.type === "delete" ? T.redBg : "#fff7ed",
                border: `1px solid ${confirmModal.type === "delete" ? T.redB : "#fed7aa"}`,
                fontSize: "0.78rem",
                fontWeight: 600,
                color: confirmModal.type === "delete" ? "#dc2626" : "#ea580c",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>⚠️</span>
              {confirmModal.type === "delete"
                ? "Allowed for: Organizer & Admin"
                : "Allowed for: Organizer only"}
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => setConfirmModal(null)}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 12,
                  border: `1.5px solid ${T.border}`,
                  backgroundColor: "#f8fafc",
                  color: T.slate,
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = T.greenBg)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = "#f8fafc")
                }
              >
                Keep Event
              </button>
              <button
                onClick={confirmAction}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 12,
                  border: "none",
                  backgroundColor:
                    confirmModal.type === "delete" ? T.red : "#ea580c",
                  color: "#fff",
                  fontSize: "0.875rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow:
                    confirmModal.type === "delete"
                      ? "0 4px 16px rgba(239,68,68,0.4)"
                      : "0 4px 16px rgba(234,88,12,0.4)",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {confirmModal.type === "delete" ? "Yes, Delete" : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
