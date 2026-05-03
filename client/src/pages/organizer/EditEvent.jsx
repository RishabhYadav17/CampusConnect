import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventById, updateEvent } from "../../services/eventService.js";
import { getError, formatCurrency } from "../../utils/helpers.js";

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
};

/* ── MOCK DATA (delete when backend ready) ── */
const MOCK_EVENTS = [
  {
    _id: "event1",
    title: "Inter College Cricket Championship 2025",
    category: "Cricket",
    eventType: "team",
    fee: 500,
    teamSettings: { min: 11, max: 15 },
    startDate: "2025-04-15",
    venue: { name: "Wankhede Stadium", city: "Mumbai" },
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&h=220&fit=crop",
  },
  {
    _id: "event2",
    title: "Naach Utsav - Inter College Dance Fest",
    category: "Dancing",
    eventType: "solo",
    fee: 0,
    teamSettings: { min: 1, max: 1 },
    startDate: "2025-05-05",
    venue: { name: "NSCI Dome", city: "Mumbai" },
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&h=220&fit=crop",
  },
  {
    _id: "event3",
    title: "Sur Sangram - Vocal Championship",
    category: "Singing",
    eventType: "solo",
    fee: 200,
    teamSettings: { min: 1, max: 1 },
    startDate: "2025-04-20",
    venue: { name: "Siri Fort Auditorium", city: "Delhi" },
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=220&fit=crop",
  },
  {
    _id: "event4",
    title: "National College Football League 2025",
    category: "Football",
    eventType: "team",
    fee: 1000,
    teamSettings: { min: 11, max: 16 },
    startDate: "2025-04-22",
    venue: { name: "Salt Lake Stadium", city: "Kolkata" },
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=220&fit=crop",
  },
  ...[
    "sport-cricket",
    "sport-football",
    "sport-basketball",
    "sport-badminton",
    "sport-swimming",
    "sport-athletics",
    "sport-tennis",
    "sport-kabaddi",
  ].map((id) => ({
    _id: id,
    title:
      id.replace("sport-", "").replace(/^\w/, (c) => c.toUpperCase()) +
      " Championship",
    category: id.replace("sport-", ""),
    eventType: "team",
    fee: 500,
    teamSettings: { min: 5, max: 15 },
    startDate: "2025-06-01",
    venue: { name: "Stadium", city: "Delhi" },
    image: "",
  })),
  ...[
    "cultural-singing",
    "cultural-dancing",
    "cultural-fashion",
    "cultural-theatre",
    "cultural-comedy",
  ].map((id) => ({
    _id: id,
    title:
      id.replace("cultural-", "").replace(/^\w/, (c) => c.toUpperCase()) +
      " Event",
    category: id.replace("cultural-", ""),
    eventType: "solo",
    fee: 200,
    teamSettings: { min: 1, max: 1 },
    startDate: "2025-06-10",
    venue: { name: "Auditorium", city: "Mumbai" },
    image: "",
  })),
];

function Label({ children, required, hint }) {
  return (
    <div style={{ marginBottom: 7 }}>
      <span
        style={{
          fontSize: "0.68rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: T.slate,
          fontFamily: "'JetBrains Mono',monospace",
        }}
      >
        {children}
        {required && <span style={{ color: T.red, marginLeft: 3 }}>*</span>}
      </span>
      {hint && (
        <p
          style={{
            fontSize: "0.7rem",
            color: T.muted,
            margin: "3px 0 0",
            fontStyle: "italic",
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

function InputField({ label, required, hint, locked, lockedReason, ...p }) {
  const [f, setF] = useState(false);
  return (
    <div>
      {label && (
        <Label required={required} hint={hint}>
          {label}
        </Label>
      )}
      <div style={{ position: "relative" }}>
        <input
          {...p}
          readOnly={locked}
          onFocus={(e) => {
            if (!locked) {
              setF(true);
              p.onFocus?.(e);
            }
          }}
          onBlur={(e) => {
            setF(false);
            p.onBlur?.(e);
          }}
          style={{
            width: "100%",
            padding: `12px ${locked ? 44 : 16}px 12px 16px`,
            borderRadius: 10,
            outline: "none",
            fontSize: "0.9rem",
            fontFamily: "'DM Sans',sans-serif",
            color: locked ? T.muted : T.ink,
            backgroundColor: locked ? "#f8fafc" : f ? T.white : "#f8fafc",
            border: `1.5px solid ${locked ? T.border : f ? T.green : T.border}`,
            boxShadow: f && !locked ? "0 0 0 3px rgba(22,163,74,0.1)" : "none",
            transition: "all 0.2s",
            boxSizing: "border-box",
            cursor: locked ? "not-allowed" : "text",
            ...p.style,
          }}
        />
        {locked && (
          <span
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "0.75rem",
            }}
            title={lockedReason || "This field cannot be edited"}
          >
            🔒
          </span>
        )}
      </div>
      {locked && lockedReason && (
        <p
          style={{
            fontSize: "0.68rem",
            color: T.muted,
            margin: "4px 0 0",
            fontStyle: "italic",
          }}
        >
          {lockedReason}
        </p>
      )}
    </div>
  );
}

function InfoCard({ icon, title, items }) {
  return (
    <div
      style={{
        borderRadius: 16,
        backgroundColor: T.white,
        border: `1px solid ${T.border}`,
        boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "14px 20px",
          background: "linear-gradient(135deg,#f8fafc,#f1f5f9)",
          borderBottom: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span style={{ fontSize: "1.1rem" }}>{icon}</span>
        <span
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            color: T.ink,
            fontFamily: "'Sora',sans-serif",
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                flexShrink: 0,
                backgroundColor: T.greenBg,
                border: `1px solid ${T.greenB}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.8rem",
              }}
            >
              {item.icon}
            </div>
            <div>
              <p
                style={{
                  margin: "0 0 1px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: T.muted,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontFamily: "'JetBrains Mono',monospace",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: T.ink,
                }}
              >
                {item.value || "—"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  /* Editable fields only */
  const [form, setForm] = useState({ title: "", maxParticipants: "", registrationFee: "" });

  useEffect(() => {
    getEventById(id)
      .then((res) => {
        const e = res.data?.event || res.data;
        setEvent(e);
        setForm({
          title: e.title || "",
          maxParticipants: e.teamSettings?.maxMembers || e.maxParticipants || "",
          registrationFee: e.registrationFee || 0,
        });
      })
      .catch(() => setError("Event not found."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Event title is required.");
    setSaving(true);
    setError("");
    try {
      const updateData = {
        title: form.title,
        registrationFee: Number(form.registrationFee),
        isFree: Number(form.registrationFee) === 0,
      };

      if (event?.eventType === "team") {
        updateData.teamSettings = {
          ...event?.teamSettings,
          maxMembers: Number(form.maxParticipants),
        };
      } else {
        updateData.maxParticipants = Number(form.maxParticipants);
      }

      await updateEvent(id, updateData);
      setSuccess(true);
      setTimeout(() => navigate("/organizer/dashboard"), 1800);
    } catch (err) {
      setError(getError(err));
    } finally {
      setSaving(false);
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
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: `3px solid ${T.green}`,
            borderTopColor: "transparent",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        fontFamily: "'DM Sans',sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes spin   { to{transform:rotate(360deg)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes popIn  { 0%{transform:scale(0.8);opacity:0} 60%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
        @media(max-width:768px){ .edit-grid{grid-template-columns:1fr!important} }
      `}</style>

      {/* Top bar */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          backgroundColor: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${T.border}`,
          boxShadow: "0 1px 16px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "0 24px",
            height: 62,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                width: 34,
                height: 34,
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
                  fontFamily: "'Sora',sans-serif",
                  lineHeight: 1.1,
                }}
              >
                Edit Event
              </h1>
              <p
                style={{
                  margin: "2px 0 0",
                  fontSize: "0.7rem",
                  color: T.muted,
                }}
              >
                {event?.title || "Loading…"}
              </p>
            </div>
          </div>
          <span
            style={{
              fontSize: "0.62rem",
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: 20,
              backgroundColor: T.amberBg,
              color: T.amber,
              border: `1px solid ${T.amberB}`,
              fontFamily: "'JetBrains Mono',monospace",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Partial Edit Mode
          </span>
        </div>
        <div style={{ height: 3, backgroundColor: "#f1f5f9" }}>
          <div
            style={{
              height: "100%",
              width: "100%",
              background: "linear-gradient(90deg,#16a34a,#4ade80)",
              borderRadius: "0 3px 3px 0",
            }}
          />
        </div>
      </div>

      <div
        style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}
      >
        {/* Notice banner */}
        <div
          style={{
            padding: "14px 20px",
            borderRadius: 14,
            marginBottom: 28,
            background: "linear-gradient(135deg,#fffbeb,#fef3c7)",
            border: `1px solid ${T.amberB}`,
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            animation: "fadeUp 0.4s ease",
          }}
        >
          <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>⚠️</span>
          <div>
            <p
              style={{
                margin: "0 0 3px",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: T.amber,
                fontFamily: "'Sora',sans-serif",
              }}
            >
              Limited Edit Access
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "0.8rem",
                color: "#78350f",
                lineHeight: 1.6,
              }}
            >
              Only <strong>Title</strong>, <strong>Max Participants</strong> and{" "}
              <strong>Registration Fee</strong> can be updated after publishing.
              Other fields are locked to protect registered participants.
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 24,
            alignItems: "start",
          }}
          className="edit-grid"
        >
          {/* LEFT — Edit form */}
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
          >
            {/* Editable fields card */}
            <div
              style={{
                backgroundColor: T.white,
                borderRadius: 20,
                border: `2px solid ${T.greenB}`,
                boxShadow: "0 4px 20px rgba(22,163,74,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "18px 24px",
                  background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                  borderBottom: `1px solid ${T.greenB}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "linear-gradient(135deg,#16a34a,#4ade80)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    boxShadow: "0 3px 10px rgba(22,163,74,0.3)",
                  }}
                >
                  ✏️
                </div>
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.9rem",
                      fontWeight: 800,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                    }}
                  >
                    Editable Fields
                  </p>
                  <p
                    style={{
                      margin: "2px 0 0",
                      fontSize: "0.72rem",
                      color: T.green,
                    }}
                  >
                    These 3 fields can be updated anytime
                  </p>
                </div>
              </div>

              <div
                style={{
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                {/* Title */}
                <InputField
                  label="Event Title"
                  required
                  hint="Update the event name if needed"
                  placeholder="Enter event title"
                  value={form.title}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, title: e.target.value }));
                    setError("");
                  }}
                />

                {/* Max Participants */}
                <div>
                  <Label hint="Maximum number of participants or teams allowed">
                    Max Participants / Teams
                  </Label>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      border: `1.5px solid ${T.border}`,
                      borderRadius: 12,
                      overflow: "hidden",
                      backgroundColor: "#f8fafc",
                      maxWidth: 220,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          maxParticipants: Math.max(
                            1,
                            Number(p.maxParticipants) - 1,
                          ),
                        }))
                      }
                      style={{
                        width: 48,
                        height: 50,
                        border: "none",
                        borderRight: `1.5px solid ${T.border}`,
                        backgroundColor: "transparent",
                        cursor: "pointer",
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: T.slate,
                        transition: "all 0.15s",
                        flexShrink: 0,
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = T.greenBg;
                        e.currentTarget.style.color = T.green;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = T.slate;
                      }}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={form.maxParticipants}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          maxParticipants: e.target.value,
                        }))
                      }
                      style={{
                        flex: 1,
                        height: 50,
                        border: "none",
                        outline: "none",
                        textAlign: "center",
                        fontSize: "1.3rem",
                        fontWeight: 800,
                        color: T.green,
                        fontFamily: "'Sora',sans-serif",
                        backgroundColor: "transparent",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          maxParticipants: Number(p.maxParticipants) + 1,
                        }))
                      }
                      style={{
                        width: 48,
                        height: 50,
                        border: "none",
                        borderLeft: `1.5px solid ${T.border}`,
                        backgroundColor: "transparent",
                        cursor: "pointer",
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: T.slate,
                        transition: "all 0.15s",
                        flexShrink: 0,
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = T.greenBg;
                        e.currentTarget.style.color = T.green;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = T.slate;
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Registration Fee */}
                <div>
                  <Label hint="Update registration fee — existing registrations are not affected">
                    Registration Fee (₹)
                  </Label>
                  <div style={{ position: "relative", maxWidth: 280 }}>
                    <span
                      style={{
                        position: "absolute",
                        left: 14,
                        top: "50%",
                        transform: "translateY(-50%)",
                        fontSize: "1.1rem",
                        fontWeight: 900,
                        color: T.green,
                        fontFamily: "'Sora',sans-serif",
                        pointerEvents: "none",
                        zIndex: 1,
                      }}
                    >
                      ₹
                    </span>
                    <input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={form.registrationFee}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, registrationFee: e.target.value }))
                      }
                      style={{
                        width: "100%",
                        padding: "13px 16px 13px 36px",
                        borderRadius: 12,
                        outline: "none",
                        fontSize: "1.2rem",
                        fontWeight: 800,
                        fontFamily: "'Sora',sans-serif",
                        color: T.ink,
                        backgroundColor: "#f8fafc",
                        border: `1.5px solid ${T.border}`,
                        transition: "all 0.2s",
                        boxSizing: "border-box",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = T.green;
                        e.target.style.boxShadow =
                          "0 0 0 3px rgba(22,163,74,0.1)";
                        e.target.style.backgroundColor = T.white;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = T.border;
                        e.target.style.boxShadow = "none";
                        e.target.style.backgroundColor = "#f8fafc";
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                    }}
                  >
                    <div
                      style={{
                        padding: "5px 14px",
                        borderRadius: 20,
                        backgroundColor:
                          Number(form.registrationFee) > 0 ? T.greenBg : "#f8fafc",
                        border: `1px solid ${Number(form.registrationFee) > 0 ? T.greenB : T.border}`,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span>{Number(form.registrationFee) > 0 ? "💳" : "🎉"}</span>
                      <span
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          color: Number(form.registrationFee) > 0 ? T.green : T.muted,
                          fontFamily: "'Sora',sans-serif",
                        }}
                      >
                        {Number(form.registrationFee) > 0
                          ? `₹${Number(form.registrationFee).toLocaleString("en-IN")} per ${event?.eventType === "team" ? "team" : "participant"}`
                          : "Free Event"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Locked fields card */}
            <div
              style={{
                backgroundColor: T.white,
                borderRadius: 20,
                border: `1px solid ${T.border}`,
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  padding: "16px 24px",
                  background: "linear-gradient(135deg,#f8fafc,#f1f5f9)",
                  borderBottom: `1px solid ${T.border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>🔒</span>
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.88rem",
                      fontWeight: 800,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                    }}
                  >
                    Locked Fields
                  </p>
                  <p
                    style={{
                      margin: "2px 0 0",
                      fontSize: "0.72rem",
                      color: T.muted,
                    }}
                  >
                    Cannot be changed — participants have already registered
                    based on these
                  </p>
                </div>
              </div>
              <div
                style={{
                  padding: 24,
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                }}
                className="locked-grid"
              >
                {[
                  {
                    label: "Category",
                    value: event?.category,
                    icon: "🏷️",
                    reason:
                      "Changing category may confuse registered participants",
                  },
                  {
                    label: "Event Type",
                    value:
                      event?.eventType === "team" ? "Team Event" : "Solo Event",
                    icon: "⚙️",
                    reason: "Cannot change format after registrations begin",
                  },
                  {
                    label: "Start Date",
                    value: event?.startDate,
                    icon: "📅",
                    reason: "Participants have planned around this date",
                  },
                  {
                    label: "Venue",
                    value: event?.venue?.name
                      ? `${event.venue.name}, ${event.venue.city}`
                      : event?.location,
                    icon: "📍",
                    reason: "Venue change requires notifying all participants",
                  },
                ].map((field, i) => (
                  <div key={i}>
                    <InputField
                      label={field.label}
                      value={field.value || "—"}
                      locked
                      lockedReason={field.reason}
                      onChange={() => {}}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 10,
                  backgroundColor: T.redBg,
                  border: `1px solid ${T.redB}`,
                  fontSize: "0.85rem",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: "flex", gap: 12 }}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                style={{
                  padding: "12px 24px",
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
                ← Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                style={{
                  flex: 1,
                  padding: "13px",
                  borderRadius: 12,
                  border: "none",
                  background: saving
                    ? "#94a3b8"
                    : "linear-gradient(135deg,#16a34a,#4ade80)",
                  color: "#fff",
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  cursor: saving ? "not-allowed" : "pointer",
                  boxShadow: saving
                    ? "none"
                    : "0 4px 16px rgba(22,163,74,0.35)",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                onMouseOver={(e) => {
                  if (!saving) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 24px rgba(22,163,74,0.45)";
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = saving
                    ? "none"
                    : "0 4px 16px rgba(22,163,74,0.35)";
                }}
              >
                {saving ? (
                  <>
                    <div
                      style={{
                        width: 15,
                        height: 15,
                        borderRadius: "50%",
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#fff",
                        animation: "spin 0.8s linear infinite",
                      }}
                    />
                    Saving…
                  </>
                ) : (
                  "✓ Save Changes"
                )}
              </button>
            </div>
          </form>

          {/* RIGHT — Event summary */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              position: "sticky",
              top: 80,
            }}
          >
            {/* Event image preview */}
            {event?.image && (
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                }}
              >
                <img
                  src={event.image}
                  alt={event?.title}
                  style={{ width: "100%", height: 160, objectFit: "cover" }}
                />
              </div>
            )}

            <InfoCard
              icon="📋"
              title="Event Summary"
              items={[
                { icon: "🏷️", label: "Category", value: event?.category },
                {
                  icon: "⚙️",
                  label: "Format",
                  value:
                    event?.eventType === "team" ? "Team Event" : "Solo Event",
                },
                { icon: "📅", label: "Start Date", value: event?.startDate },
                {
                  icon: "📍",
                  label: "Venue",
                  value: event?.venue?.name || event?.location,
                },
                {
                  icon: "💰",
                  label: "Current Fee",
                  value:
                    Number(event?.registrationFee) > 0
                      ? formatCurrency(event?.registrationFee)
                      : "Free",
                },
              ]}
            />

            {/* What changes mean */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 16,
                background: "linear-gradient(135deg,#f0f9ff,#e0f2fe)",
                border: "1px solid #bae6fd",
              }}
            >
              <p
                style={{
                  margin: "0 0 10px",
                  fontSize: "0.82rem",
                  fontWeight: 800,
                  color: "#0369a1",
                  fontFamily: "'Sora',sans-serif",
                }}
              >
                ℹ️ What happens when you save?
              </p>
              {[
                "Title update is reflected immediately on the event page",
                "Max participant change affects new registrations only",
                "Fee change applies to future registrations only",
                "Already registered participants are not affected",
              ].map((note, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: i < 3 ? 8 : 0,
                  }}
                >
                  <span
                    style={{
                      color: "#0369a1",
                      fontSize: "0.75rem",
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    •
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.75rem",
                      color: "#075985",
                      lineHeight: 1.55,
                    }}
                  >
                    {note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success overlay */}
      {success && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999,
            backgroundColor: "rgba(15,23,42,0.6)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: T.white,
              borderRadius: 24,
              padding: "48px 40px",
              textAlign: "center",
              maxWidth: 380,
              width: "90%",
              boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
              animation: "popIn 0.4s ease",
            }}
          >
            <div style={{ fontSize: "3.5rem", marginBottom: 16 }}>✅</div>
            <h3
              style={{
                fontSize: "1.4rem",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora',sans-serif",
                margin: "0 0 10px",
              }}
            >
              Changes Saved!
            </h3>
            <p
              style={{
                color: T.slate,
                fontSize: "0.875rem",
                lineHeight: 1.7,
                margin: "0 0 24px",
              }}
            >
              Your event has been updated successfully. Redirecting to
              dashboard…
            </p>
            <div
              style={{
                width: 40,
                height: 4,
                borderRadius: 2,
                backgroundColor: T.greenBg,
                margin: "0 auto",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: T.green,
                  animation: "progress 1.8s linear forwards",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
          <style>{`@keyframes progress{from{width:0}to{width:100%}}`}</style>
        </div>
      )}

      <style>{`@media(max-width:600px){.locked-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
