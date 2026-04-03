import React, { useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createEvent } from "../../services/eventService.js";
import { getError } from "../../utils/helpers.js";

/* ─────────────────────────────────────
   DATA
───────────────────────────────────── */
const CATEGORIES = [
  { id: "cricket", label: "Cricket", emoji: "🏏", color: "#16a34a" },
  { id: "football", label: "Football", emoji: "⚽", color: "#2563eb" },
  { id: "basketball", label: "Basketball", emoji: "🏀", color: "#ea580c" },
  { id: "badminton", label: "Badminton", emoji: "🏸", color: "#7c3aed" },
  { id: "tennis", label: "Tennis", emoji: "🎾", color: "#ca8a04" },
  { id: "volleyball", label: "Volleyball", emoji: "🏐", color: "#0891b2" },
  { id: "swimming", label: "Swimming", emoji: "🏊", color: "#0284c7" },
  { id: "athletics", label: "Athletics", emoji: "🏃", color: "#dc2626" },
  { id: "kabaddi", label: "Kabaddi", emoji: "🤼", color: "#16a34a" },
  { id: "boxing", label: "Boxing", emoji: "🥊", color: "#374151" },
  { id: "singing", label: "Singing", emoji: "🎤", color: "#be185d" },
  { id: "dancing", label: "Dancing", emoji: "💃", color: "#7c3aed" },
  { id: "theatre", label: "Theatre", emoji: "🎭", color: "#1e293b" },
  { id: "fashion", label: "Fashion", emoji: "👗", color: "#b45309" },
  { id: "comedy", label: "Comedy", emoji: "😂", color: "#c2410c" },
  { id: "other", label: "Other", emoji: "🎯", color: "#374151" },
];

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Chandigarh",
  "Puducherry",
];

const STEPS = [
  { id: 1, label: "Basics", icon: "✦", desc: "Title, category & banner" },
  { id: 2, label: "Format", icon: "⊞", desc: "Solo or team event" },
  { id: 3, label: "Venue & Time", icon: "◎", desc: "Location and schedule" },
  { id: 4, label: "Registration", icon: "◈", desc: "Fees and eligibility" },
  { id: 5, label: "Prizes", icon: "★", desc: "Rewards and rules" },
];

const INIT = {
  title: "",
  description: "",
  category: "",
  eventType: "",
  teamSettings: { min: 2, max: 11 },
  venue: { name: "", address: "", city: "", state: "" },
  startDate: "",
  endDate: "",
  deadline: "",
  fee: "",
  eligibility: "",
  rules: "",
  prizes: [
    { pos: "1st", reward: "" },
    { pos: "2nd", reward: "" },
    { pos: "3rd", reward: "" },
  ],
  image: null,
};

/* ─────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────── */
const T = {
  green: "#16a34a",
  greenL: "#4ade80",
  greenBg: "#f0fdf4",
  greenB: "#bbf7d0",
  ink: "#0f172a",
  slate: "#475569",
  muted: "#94a3b8",
  border: "#e2e8f0",
  bg: "#f1f5f9",
  white: "#ffffff",
  red: "#ef4444",
  redBg: "#fef2f2",
  redB: "#fecaca",
};

/* ─────────────────────────────────────
   PRIMITIVES
───────────────────────────────────── */
function Label({ children, required, hint }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <span
        style={{
          fontSize: "0.68rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: T.slate,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {children}
        {required && <span style={{ color: T.red, marginLeft: 3 }}>*</span>}
      </span>
      {hint && (
        <p
          style={{
            fontSize: "0.72rem",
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

function Input({ label, required, hint, icon, ...p }) {
  const [f, setF] = useState(false);
  return (
    <div>
      {label && (
        <Label required={required} hint={hint}>
          {label}
        </Label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: "0.95rem",
              color: f ? T.green : T.muted,
              transition: "color 0.2s",
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {icon}
          </span>
        )}
        <input
          {...p}
          onFocus={(e) => {
            setF(true);
            p.onFocus?.(e);
          }}
          onBlur={(e) => {
            setF(false);
            p.onBlur?.(e);
          }}
          style={{
            width: "100%",
            padding: `13px 16px 13px ${icon ? 40 : 16}px`,
            borderRadius: 12,
            outline: "none",
            fontSize: "0.9rem",
            fontFamily: "'DM Sans', sans-serif",
            color: T.ink,
            backgroundColor: f ? T.white : "#f8fafc",
            border: `1.5px solid ${f ? T.green : T.border}`,
            boxShadow: f
              ? `0 0 0 4px rgba(22,163,74,0.1), 0 2px 8px rgba(0,0,0,0.04)`
              : "0 1px 3px rgba(0,0,0,0.04)",
            transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
            boxSizing: "border-box",
            ...p.style,
          }}
        />
      </div>
    </div>
  );
}

function Textarea({ label, required, hint, rows = 4, ...p }) {
  const [f, setF] = useState(false);
  return (
    <div>
      {label && (
        <Label required={required} hint={hint}>
          {label}
        </Label>
      )}
      <textarea
        rows={rows}
        {...p}
        onFocus={(e) => {
          setF(true);
          p.onFocus?.(e);
        }}
        onBlur={(e) => {
          setF(false);
          p.onBlur?.(e);
        }}
        style={{
          width: "100%",
          padding: "13px 16px",
          borderRadius: 12,
          outline: "none",
          resize: "vertical",
          fontSize: "0.9rem",
          fontFamily: "'DM Sans', sans-serif",
          color: T.ink,
          lineHeight: 1.7,
          minHeight: 100,
          backgroundColor: f ? T.white : "#f8fafc",
          border: `1.5px solid ${f ? T.green : T.border}`,
          boxShadow: f
            ? `0 0 0 4px rgba(22,163,74,0.1)`
            : "0 1px 3px rgba(0,0,0,0.04)",
          transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

function Dropdown({ label, required, value, onChange, options, placeholder }) {
  const [f, setF] = useState(false);
  return (
    <div>
      {label && <Label required={required}>{label}</Label>}
      <select
        value={value}
        onChange={onChange}
        onFocus={() => setF(true)}
        onBlur={() => setF(false)}
        style={{
          width: "100%",
          padding: "13px 40px 13px 16px",
          borderRadius: 12,
          outline: "none",
          fontSize: "0.9rem",
          fontFamily: "'DM Sans', sans-serif",
          cursor: "pointer",
          color: value ? T.ink : T.muted,
          backgroundColor: f ? T.white : "#f8fafc",
          border: `1.5px solid ${f ? T.green : T.border}`,
          boxShadow: f
            ? `0 0 0 4px rgba(22,163,74,0.1)`
            : "0 1px 3px rgba(0,0,0,0.04)",
          transition: "all 0.22s",
          appearance: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 14px center",
          boxSizing: "border-box",
        }}
      >
        <option value="">{placeholder || "Select…"}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Row2({ children }) {
  return (
    <div
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
      className="row2"
    >
      {children}
    </div>
  );
}

/* ─ Section card with gradient header ─ */
function Card({ gradient, icon, title, subtitle, children, noPad = false }) {
  return (
    <div
      style={{
        borderRadius: 20,
        backgroundColor: T.white,
        border: `1px solid ${T.border}`,
        boxShadow: "0 2px 16px rgba(0,0,0,0.05), 0 1px 4px rgba(0,0,0,0.03)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "18px 26px",
          background: gradient || "linear-gradient(135deg,#f8fafc,#f1f5f9)",
          borderBottom: `1px solid rgba(0,0,0,0.06)`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.1rem",
            backgroundColor: "rgba(255,255,255,0.85)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          {icon}
        </div>
        <div>
          <p
            style={{
              margin: 0,
              fontSize: "0.9rem",
              fontWeight: 800,
              color: T.ink,
              fontFamily: "'Sora', sans-serif",
              lineHeight: 1.2,
            }}
          >
            {title}
          </p>
          {subtitle && (
            <p
              style={{
                margin: "3px 0 0",
                fontSize: "0.72rem",
                color: T.slate,
                lineHeight: 1.3,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div style={{ padding: noPad ? 0 : 26 }}>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────
   STEP 1 — BASICS
───────────────────────────────────── */
function S1({ form, set }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card
        gradient="linear-gradient(135deg,#ecfdf5,#d1fae5)"
        icon="✏️"
        title="Name your event"
        subtitle="A great title is the first thing participants notice — make it count"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Input
            label="Event Title"
            required
            hint="Be specific and exciting — 'Inter College Cricket Championship 2025' beats 'Cricket Event'"
            placeholder="e.g. Inter College Cricket Championship 2025"
            value={form.title}
            onChange={(e) => set((p) => ({ ...p, title: e.target.value }))}
          />
          <Textarea
            label="Description"
            required
            rows={5}
            hint="Tell participants what makes this unmissable"
            placeholder={
              "Describe the experience. The stakes. The vibe.\n\nWhat will participants take home — skills, trophies, memories? Be vivid, be specific, and make them want to show up."
            }
            value={form.description}
            onChange={(e) =>
              set((p) => ({ ...p, description: e.target.value }))
            }
          />
        </div>
      </Card>

      <Card
        gradient="linear-gradient(135deg,#fef9c3,#fef3c7)"
        icon="🏷️"
        title="Pick a Category"
        subtitle="Choose what best describes your event"
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(88px,1fr))",
            gap: 10,
          }}
        >
          {CATEGORIES.map((cat) => {
            const on = form.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => set((p) => ({ ...p, category: cat.id }))}
                style={{
                  padding: "12px 6px",
                  borderRadius: 14,
                  cursor: "pointer",
                  border: `2px solid ${on ? cat.color : T.border}`,
                  backgroundColor: on ? `${cat.color}12` : "#f8fafc",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  transition: "all 0.2s cubic-bezier(0.34,1.4,0.64,1)",
                  transform: on ? "scale(1.07) translateY(-2px)" : "scale(1)",
                  boxShadow: on ? `0 6px 20px ${cat.color}30` : "none",
                  position: "relative",
                }}
              >
                {on && (
                  <span
                    style={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      width: 18,
                      height: 18,
                      borderRadius: "50%",
                      backgroundColor: cat.color,
                      color: "#fff",
                      fontSize: "0.55rem",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #fff",
                    }}
                  >
                    ✓
                  </span>
                )}
                <span style={{ fontSize: "1.5rem", lineHeight: 1 }}>
                  {cat.emoji}
                </span>
                <span
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: on ? cat.color : T.slate,
                    fontFamily: "'DM Sans', sans-serif",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      <Card
        gradient="linear-gradient(135deg,#f0f9ff,#e0f2fe)"
        icon="🖼️"
        title="Event Banner"
        subtitle="A strong visual attracts 3× more registrations"
      >
        <input
          id="imgInput"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) =>
            set((p) => ({ ...p, image: e.target.files[0] || null }))
          }
        />
        <div
          onClick={() => document.getElementById("imgInput").click()}
          style={{
            border: `2px dashed ${T.greenB}`,
            borderRadius: 16,
            padding: "40px 24px",
            textAlign: "center",
            cursor: "pointer",
            background: "linear-gradient(135deg, #f0fdf4, #fafff9)",
            transition: "all 0.2s",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = T.green;
            e.currentTarget.style.background =
              "linear-gradient(135deg, #dcfce7, #f0fdf4)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = T.greenB;
            e.currentTarget.style.background =
              "linear-gradient(135deg, #f0fdf4, #fafff9)";
          }}
        >
          {form.image ? (
            <div>
              <img
                src={URL.createObjectURL(form.image)}
                alt="preview"
                style={{
                  maxHeight: 160,
                  borderRadius: 12,
                  objectFit: "cover",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
                }}
              />
              <p
                style={{
                  fontSize: "0.82rem",
                  color: T.green,
                  fontWeight: 700,
                  marginTop: 12,
                }}
              >
                ✓ {form.image.name}
              </p>
              <p
                style={{
                  fontSize: "0.72rem",
                  color: T.muted,
                  margin: "4px 0 0",
                }}
              >
                Click to change
              </p>
            </div>
          ) : (
            <>
              <div
                style={{ fontSize: "2.8rem", marginBottom: 10, lineHeight: 1 }}
              >
                🖼️
              </div>
              <p
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 800,
                  color: T.green,
                  margin: "0 0 4px",
                  fontFamily: "'Sora', sans-serif",
                }}
              >
                Upload your event banner
              </p>
              <p style={{ fontSize: "0.75rem", color: T.muted, margin: 0 }}>
                PNG or JPG · Max 5MB · Recommended 1200 × 630px
              </p>
              <div
                style={{
                  marginTop: 16,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 18px",
                  borderRadius: 20,
                  backgroundColor: T.green,
                  color: "#fff",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                }}
              >
                Choose File →
              </div>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ─────────────────────────────────────
   STEP 2 — FORMAT
───────────────────────────────────── */
function S2({ form, set }) {
  const isTeam = form.eventType === "team";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card
        gradient="linear-gradient(135deg,#faf5ff,#ede9fe)"
        icon="⚙️"
        title="Event Format"
        subtitle="How will participants compete in your event?"
      >
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}
        >
          {[
            {
              v: "solo",
              e: "🧍",
              h: "Solo Competition",
              d: "Each person competes individually. Best for singing, athletics, chess, and individual sport events.",
              g: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
              bc: "#16a34a",
            },
            {
              v: "team",
              e: "👥",
              h: "Team Competition",
              d: "Groups of players compete together. Perfect for cricket, football, basketball, and relay events.",
              g: "linear-gradient(135deg,#eff6ff,#dbeafe)",
              bc: "#2563eb",
            },
          ].map((opt) => {
            const on = form.eventType === opt.v;
            return (
              <button
                key={opt.v}
                type="button"
                onClick={() => set((p) => ({ ...p, eventType: opt.v }))}
                style={{
                  padding: "24px 20px",
                  borderRadius: 18,
                  cursor: "pointer",
                  textAlign: "left",
                  border: `2px solid ${on ? opt.bc : T.border}`,
                  background: on ? opt.g : "#f8fafc",
                  transition: "all 0.3s cubic-bezier(0.34,1.2,0.64,1)",
                  boxShadow: on ? `0 8px 28px ${opt.bc}20` : "none",
                  transform: on ? "translateY(-3px)" : "translateY(0)",
                  position: "relative",
                }}
              >
                {on && (
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      backgroundColor: opt.bc,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.65rem",
                      fontWeight: 800,
                    }}
                  >
                    ✓
                  </div>
                )}
                <div style={{ fontSize: "2.4rem", marginBottom: 12 }}>
                  {opt.e}
                </div>
                <div
                  style={{
                    fontSize: "1rem",
                    fontWeight: 800,
                    fontFamily: "'Sora', sans-serif",
                    color: on ? opt.bc : T.ink,
                    marginBottom: 8,
                  }}
                >
                  {opt.h}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: T.slate,
                    lineHeight: 1.6,
                  }}
                >
                  {opt.d}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      {isTeam && (
        <Card
          gradient="linear-gradient(135deg,#f0fdf4,#dcfce7)"
          icon="👥"
          title="Team Size Limits"
          subtitle="Define how many players form a valid team"
        >
          <p
            style={{
              fontSize: "0.85rem",
              color: T.slate,
              marginBottom: 22,
              lineHeight: 1.65,
            }}
          >
            Participants outside this range won't be able to register as a team.
          </p>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
          >
            {[
              {
                key: "min",
                label: "Minimum Players",
                sub: "Smallest valid team size",
                dec: (v) => Math.max(1, v - 1),
              },
              {
                key: "max",
                label: "Maximum Players",
                sub: "Largest valid team size",
                dec: (v) => Math.max(form.teamSettings.min, v - 1),
              },
            ].map((field) => (
              <div key={field.key}>
                <Label>{field.label}</Label>
                <p
                  style={{
                    fontSize: "0.72rem",
                    color: T.muted,
                    marginBottom: 12,
                    marginTop: -4,
                    fontStyle: "italic",
                  }}
                >
                  {field.sub}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: `1.5px solid ${T.border}`,
                    borderRadius: 14,
                    overflow: "hidden",
                    backgroundColor: T.white,
                    boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      set((p) => ({
                        ...p,
                        teamSettings: {
                          ...p.teamSettings,
                          [field.key]: field.dec(p.teamSettings[field.key]),
                        },
                      }))
                    }
                    style={{
                      width: 50,
                      height: 54,
                      border: "none",
                      borderRight: `1.5px solid ${T.border}`,
                      backgroundColor: "#f8fafc",
                      cursor: "pointer",
                      fontSize: "1.4rem",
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
                      e.currentTarget.style.backgroundColor = "#f8fafc";
                      e.currentTarget.style.color = T.slate;
                    }}
                  >
                    −
                  </button>
                  <div
                    style={{
                      flex: 1,
                      height: 54,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                      backgroundColor: T.white,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.6rem",
                        fontWeight: 900,
                        color: T.green,
                        fontFamily: "'Sora', sans-serif",
                        lineHeight: 1,
                      }}
                    >
                      {form.teamSettings[field.key]}
                    </span>
                    <span
                      style={{
                        fontSize: "0.6rem",
                        color: T.muted,
                        marginTop: 2,
                      }}
                    >
                      players
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      set((p) => ({
                        ...p,
                        teamSettings: {
                          ...p.teamSettings,
                          [field.key]:
                            field.key === "max"
                              ? p.teamSettings.max + 1
                              : Math.min(
                                  p.teamSettings.max,
                                  p.teamSettings.min + 1,
                                ),
                        },
                      }))
                    }
                    style={{
                      width: 50,
                      height: 54,
                      border: "none",
                      borderLeft: `1.5px solid ${T.border}`,
                      backgroundColor: "#f8fafc",
                      cursor: "pointer",
                      fontSize: "1.4rem",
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
                      e.currentTarget.style.backgroundColor = "#f8fafc";
                      e.currentTarget.style.color = T.slate;
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 20,
              padding: "13px 18px",
              borderRadius: 12,
              background: "linear-gradient(135deg,#f0fdf4,#ecfdf5)",
              border: `1px solid ${T.greenB}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>💡</span>
            <p
              style={{
                fontSize: "0.82rem",
                color: T.green,
                fontWeight: 600,
                margin: 0,
              }}
            >
              Each team must have <strong>{form.teamSettings.min}</strong> to{" "}
              <strong>{form.teamSettings.max}</strong> players to be eligible to
              register.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}

/* ─────────────────────────────────────
   STEP 3 — VENUE & DATES
───────────────────────────────────── */
function S3({ form, set }) {
  const showTL = form.deadline && form.startDate && form.endDate;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card
        gradient="linear-gradient(135deg,#fff7ed,#ffedd5)"
        icon="📍"
        title="Venue Details"
        subtitle="Let participants know exactly where to show up"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input
            label="Venue / Arena Name"
            required
            icon="🏟️"
            placeholder="e.g. Wankhede Stadium, City Sports Complex, College Ground"
            value={form.venue.name}
            onChange={(e) =>
              set((p) => ({
                ...p,
                venue: { ...p.venue, name: e.target.value },
              }))
            }
          />
          <Input
            label="Street Address"
            icon="📌"
            placeholder="e.g. 45 MG Road, Near City Mall"
            value={form.venue.address}
            onChange={(e) =>
              set((p) => ({
                ...p,
                venue: { ...p.venue, address: e.target.value },
              }))
            }
          />
          <Row2>
            <Input
              label="City"
              required
              icon="🌆"
              placeholder="e.g. Mumbai"
              value={form.venue.city}
              onChange={(e) =>
                set((p) => ({
                  ...p,
                  venue: { ...p.venue, city: e.target.value },
                }))
              }
            />
            <Dropdown
              label="State"
              required
              value={form.venue.state}
              onChange={(e) =>
                set((p) => ({
                  ...p,
                  venue: { ...p.venue, state: e.target.value },
                }))
              }
              options={STATES}
              placeholder="Select State"
            />
          </Row2>
        </div>
      </Card>

      <Card
        gradient="linear-gradient(135deg,#f0f9ff,#dbeafe)"
        icon="📅"
        title="Event Schedule"
        subtitle="Set your dates carefully — participants plan around them"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Row2>
            <Input
              label="Start Date & Time"
              required
              type="datetime-local"
              value={form.startDate}
              onChange={(e) =>
                set((p) => ({ ...p, startDate: e.target.value }))
              }
            />
            <Input
              label="End Date & Time"
              required
              type="datetime-local"
              value={form.endDate}
              onChange={(e) => set((p) => ({ ...p, endDate: e.target.value }))}
            />
          </Row2>
          <div style={{ maxWidth: 380 }}>
            <Input
              label="Registration Deadline"
              required
              type="datetime-local"
              hint="Last date & time for participants to register"
              value={form.deadline}
              onChange={(e) => set((p) => ({ ...p, deadline: e.target.value }))}
            />
          </div>

          {showTL && (
            <div
              style={{
                padding: "20px 22px",
                borderRadius: 16,
                background: "linear-gradient(135deg, #f8fafc, #f1f5f9)",
                border: `1px solid ${T.border}`,
              }}
            >
              <p
                style={{
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  color: T.muted,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                  marginBottom: 18,
                }}
              >
                📌 Event Timeline
              </p>
              <div style={{ display: "flex", alignItems: "center" }}>
                {[
                  {
                    label: "Registration\nCloses",
                    date: form.deadline,
                    color: "#f59e0b",
                    bg: "#fffbeb",
                  },
                  {
                    label: "Event\nBegins",
                    date: form.startDate,
                    color: "#16a34a",
                    bg: "#f0fdf4",
                  },
                  {
                    label: "Event\nEnds",
                    date: form.endDate,
                    color: "#64748b",
                    bg: "#f8fafc",
                  },
                ].map((item, i) => (
                  <React.Fragment key={i}>
                    <div style={{ textAlign: "center", flex: "0 0 auto" }}>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: "50%",
                          backgroundColor: item.color,
                          margin: "0 auto 8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: "0.8rem",
                          fontWeight: 800,
                          fontFamily: "'Sora', sans-serif",
                          boxShadow: `0 4px 16px ${item.color}50`,
                          border: `3px solid ${item.bg}`,
                        }}
                      >
                        {i + 1}
                      </div>
                      <p
                        style={{
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          color: item.color,
                          whiteSpace: "pre",
                          textAlign: "center",
                          margin: "0 0 4px",
                          lineHeight: 1.3,
                        }}
                      >
                        {item.label}
                      </p>
                      <p
                        style={{
                          fontSize: "0.62rem",
                          color: T.muted,
                          margin: 0,
                          fontWeight: 600,
                        }}
                      >
                        {new Date(item.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </p>
                    </div>
                    {i < 2 && (
                      <div
                        style={{
                          flex: 1,
                          height: 3,
                          margin: "0 6px 40px",
                          background: `linear-gradient(90deg,${["#f59e0b,#16a34a", "#16a34a,#64748b"][i]})`,
                          borderRadius: 3,
                        }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

/* ─────────────────────────────────────
   STEP 4 — REGISTRATION
───────────────────────────────────── */
function S4({ form, set, isFree = false }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* ── Fee section: hidden for free events ── */}
      {isFree ? (
        <div
          style={{
            borderRadius: 20,
            overflow: "hidden",
            border: `2px solid ${T.greenB}`,
            backgroundColor: T.white,
            boxShadow: "0 2px 16px rgba(22,163,74,0.08)",
          }}
        >
          <div
            style={{
              padding: "20px 26px",
              background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
              borderBottom: `1px solid ${T.greenB}`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "linear-gradient(135deg,#16a34a,#4ade80)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                flexShrink: 0,
                boxShadow: "0 4px 14px rgba(22,163,74,0.3)",
              }}
            >
              🎉
            </div>
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.95rem",
                  fontWeight: 800,
                  color: T.ink,
                  fontFamily: "'Sora',sans-serif",
                }}
              >
                This is a Free Event
              </p>
              <p
                style={{
                  margin: "3px 0 0",
                  fontSize: "0.75rem",
                  color: T.slate,
                }}
              >
                No registration fee — open to all participants
              </p>
            </div>
            <div
              style={{
                marginLeft: "auto",
                padding: "6px 18px",
                borderRadius: 20,
                background: "linear-gradient(135deg,#16a34a,#4ade80)",
                color: "#fff",
                fontSize: "0.82rem",
                fontWeight: 800,
                fontFamily: "'Sora',sans-serif",
                boxShadow: "0 3px 10px rgba(22,163,74,0.3)",
              }}
            >
              ₹0 / FREE
            </div>
          </div>
          <div style={{ padding: "20px 26px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 14,
              }}
            >
              {[
                {
                  icon: "⚡",
                  title: "Instant Access",
                  desc: "Participants join immediately after registration",
                },
                {
                  icon: "📈",
                  title: "Higher Turnout",
                  desc: "Free events get 4× more registrations on average",
                },
                {
                  icon: "✅",
                  title: "No Setup",
                  desc: "No payment gateway setup required",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 14,
                    backgroundColor: "#f8fafc",
                    border: `1px solid ${T.border}`,
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.3rem",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    {item.icon}
                  </span>
                  <p
                    style={{
                      margin: "0 0 4px",
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.72rem",
                      color: T.muted,
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <Card
          gradient="linear-gradient(135deg,#f0fdf4,#dcfce7)"
          icon="💰"
          title="Registration Fee"
          subtitle="Set a competitive price — higher stakes attract serious participants"
        >
          <div style={{ maxWidth: 380 }}>
            <Label
              required
              hint={
                form.fee > 0
                  ? `₹${form.fee} per ${form.eventType === "team" ? "team" : "participant"}`
                  : "Enter the amount participants will pay to register"
              }
            >
              Entry Fee (₹)
            </Label>
            <div style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: 16,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "1.1rem",
                  fontWeight: 900,
                  color: T.green,
                  fontFamily: "'Sora', sans-serif",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              >
                ₹
              </span>
              <input
                type="number"
                min="1"
                placeholder="500"
                value={form.fee}
                onChange={(e) => set((p) => ({ ...p, fee: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "16px 16px 16px 38px",
                  borderRadius: 14,
                  outline: "none",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  fontFamily: "'Sora', sans-serif",
                  color: T.ink,
                  backgroundColor: "#f8fafc",
                  border: `1.5px solid ${T.border}`,
                  transition: "all 0.2s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = T.green;
                  e.target.style.boxShadow = "0 0 0 4px rgba(22,163,74,0.1)";
                  e.target.style.backgroundColor = T.white;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = T.border;
                  e.target.style.boxShadow = "none";
                  e.target.style.backgroundColor = "#f8fafc";
                }}
              />
            </div>
            {form.fee > 0 && (
              <div
                style={{
                  marginTop: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    padding: "7px 18px",
                    borderRadius: 20,
                    backgroundColor: T.greenBg,
                    border: `1.5px solid ${T.greenB}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                  }}
                >
                  <span>💳</span>
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: T.green,
                      fontFamily: "'Sora',sans-serif",
                    }}
                  >
                    ₹{Number(form.fee).toLocaleString("en-IN")} per{" "}
                    {form.eventType === "team" ? "team" : "participant"}
                  </span>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

      <Card
        gradient="linear-gradient(135deg,#fdf4ff,#fae8ff)"
        icon="✅"
        title="Eligibility Criteria"
        subtitle="Who is welcome to participate in this event?"
      >
        <Textarea
          label="Eligibility Requirements"
          required
          rows={6}
          hint="Be clear — ambiguous rules lead to disputes"
          placeholder={
            "Spell out exactly who can register:\n\n• Open to all full-time undergraduate students\n• Valid college ID card mandatory at the venue\n• Age limit: 18–26 years\n• Maximum 2 teams per college\n• Students with backlogs may participate"
          }
          value={form.eligibility}
          onChange={(e) => set((p) => ({ ...p, eligibility: e.target.value }))}
        />
      </Card>
    </div>
  );
}

/* ─────────────────────────────────────
   STEP 5 — PRIZES & RULES
───────────────────────────────────── */
function S5({ form, set }) {
  const MEDALS = [
    {
      bg: "linear-gradient(135deg,#fbbf24,#d97706)",
      glow: "rgba(251,191,36,0.35)",
      icon: "🥇",
      shadow: "#d97706",
    },
    {
      bg: "linear-gradient(135deg,#cbd5e1,#94a3b8)",
      glow: "rgba(148,163,184,0.35)",
      icon: "🥈",
      shadow: "#94a3b8",
    },
    {
      bg: "linear-gradient(135deg,#fb923c,#ea580c)",
      glow: "rgba(251,146,60,0.35)",
      icon: "🥉",
      shadow: "#ea580c",
    },
  ];
  const PLACEHOLDERS = [
    "₹25,000 cash + Gold Trophy + Certificate of Excellence",
    "₹15,000 cash + Silver Trophy + Certificate",
    "₹10,000 cash + Bronze Trophy + Certificate",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Card
        gradient="linear-gradient(135deg,#fefce8,#fef9c3)"
        icon="🏆"
        title="Prize Structure"
        subtitle="Attractive prizes drive serious participants — be generous"
      >
        <p
          style={{
            fontSize: "0.85rem",
            color: T.slate,
            marginBottom: 20,
            lineHeight: 1.65,
          }}
        >
          Specify what winners take home. Include cash amounts, trophies,
          certificates or sponsor goodies.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {form.prizes.map((prize, i) => {
            const medal = i < 3 ? MEDALS[i] : null;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "16px 18px",
                  borderRadius: 16,
                  backgroundColor: "#fafafa",
                  border: `1px solid ${T.border}`,
                  transition: "all 0.2s",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = T.white;
                  e.currentTarget.style.boxShadow =
                    "0 4px 16px rgba(0,0,0,0.06)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#fafafa";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Medal */}
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 15,
                    flexShrink: 0,
                    background: medal
                      ? medal.bg
                      : "linear-gradient(135deg,#e2e8f0,#cbd5e1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    boxShadow: medal ? `0 4px 16px ${medal.glow}` : "none",
                  }}
                >
                  {medal ? medal.icon : `${i + 1}`}
                </div>

                {/* Pos label */}
                <div style={{ width: 72, flexShrink: 0 }}>
                  <p
                    style={{
                      margin: "0 0 1px",
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      color: T.muted,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    Position
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.85rem",
                      fontWeight: 800,
                      color: T.ink,
                    }}
                  >
                    {prize.pos} Place
                  </p>
                </div>

                {/* Reward input */}
                <input
                  type="text"
                  placeholder={
                    PLACEHOLDERS[i] || `Reward for ${prize.pos} place`
                  }
                  value={prize.reward}
                  onChange={(e) => {
                    const updated = [...form.prizes];
                    updated[i] = { ...updated[i], reward: e.target.value };
                    set((p) => ({ ...p, prizes: updated }));
                  }}
                  style={{
                    flex: 1,
                    padding: "11px 14px",
                    borderRadius: 10,
                    border: `1.5px solid ${T.border}`,
                    backgroundColor: T.white,
                    fontSize: "0.875rem",
                    fontFamily: "'DM Sans', sans-serif",
                    color: T.ink,
                    outline: "none",
                    transition: "all 0.2s",
                    boxSizing: "border-box",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = T.green;
                    e.target.style.boxShadow = `0 0 0 4px rgba(22,163,74,0.08)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = T.border;
                    e.target.style.boxShadow = "none";
                  }}
                />

                {i > 2 && (
                  <button
                    type="button"
                    onClick={() =>
                      set((p) => ({
                        ...p,
                        prizes: p.prizes.filter((_, j) => j !== i),
                      }))
                    }
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 8,
                      border: "none",
                      backgroundColor: T.redBg,
                      color: T.red,
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      flexShrink: 0,
                      transition: "all 0.15s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.backgroundColor = "#fee2e2")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.backgroundColor = T.redBg)
                    }
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })}

          <button
            type="button"
            onClick={() =>
              set((p) => ({
                ...p,
                prizes: [
                  ...p.prizes,
                  { pos: `${p.prizes.length + 1}th`, reward: "" },
                ],
              }))
            }
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              cursor: "pointer",
              border: `2px dashed ${T.greenB}`,
              background: "linear-gradient(135deg,#f0fdf4,#f8fff8)",
              color: T.green,
              fontSize: "0.85rem",
              fontWeight: 700,
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg,#dcfce7,#f0fdf4)";
              e.currentTarget.style.borderColor = T.green;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(135deg,#f0fdf4,#f8fff8)";
              e.currentTarget.style.borderColor = T.greenB;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span style={{ fontSize: "1.1rem" }}>+</span>
            Add Special Prize
          </button>
        </div>
      </Card>

      <Card
        gradient="linear-gradient(135deg,#f0f9ff,#e0f2fe)"
        icon="📋"
        title="Rules & Regulations"
        subtitle="Clear rules protect everyone and ensure fair competition"
      >
        <Textarea
          label="Event Rules"
          required
          rows={8}
          hint="Use numbered points for clarity"
          placeholder={
            "Write fair, unambiguous rules that protect all participants:\n\n1. All participants must carry a valid college ID card at the venue.\n2. Teams must report at least 30 minutes before their scheduled time.\n3. Use of performance-enhancing substances is strictly prohibited.\n4. Any misconduct or unsportsmanlike behaviour leads to disqualification.\n5. The decision of the organizing committee is final and binding.\n6. Participants must adhere to the dress code specified for the event."
          }
          value={form.rules}
          onChange={(e) => set((p) => ({ ...p, rules: e.target.value }))}
        />
      </Card>
    </div>
  );
}

/* ─────────────────────────────────────
   REVIEW
───────────────────────────────────── */
function Review({ form, isFree }) {
  const cat = CATEGORIES.find((c) => c.id === form.category);
  const details = [
    {
      icon: "⚙️",
      label: "Format",
      value:
        form.eventType === "team"
          ? `Team · ${form.teamSettings.min}–${form.teamSettings.max} players`
          : "Solo",
    },
    {
      icon: "📍",
      label: "Venue",
      value:
        [form.venue.name, form.venue.city, form.venue.state]
          .filter(Boolean)
          .join(", ") || "—",
    },
    {
      icon: "📅",
      label: "Event Dates",
      value:
        form.startDate && form.endDate
          ? `${new Date(form.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} → ${new Date(form.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`
          : "—",
    },
    {
      icon: "⏰",
      label: "Reg. Deadline",
      value: form.deadline
        ? new Date(form.deadline).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "—",
    },
    {
      icon: "💰",
      label: "Entry Fee",
      value: isFree
        ? "🎉 Free Event"
        : form.fee > 0
          ? `₹${Number(form.fee).toLocaleString("en-IN")} per ${form.eventType === "team" ? "team" : "participant"}`
          : "—",
    },
    {
      icon: "🏆",
      label: "Prizes Defined",
      value: `${form.prizes.filter((p) => p.reward).length} prize${form.prizes.filter((p) => p.reward).length !== 1 ? "s" : ""} added`,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {/* Banner */}
      <div
        style={{
          borderRadius: 22,
          overflow: "hidden",
          background:
            "linear-gradient(135deg,#0f172a 0%,#1a2744 50%,#0d2218 100%)",
          padding: "30px 28px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(22,163,74,0.12) 0%,transparent 70%)",
          }}
        />
        <p
          style={{
            fontSize: "0.62rem",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#4ade80",
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: 12,
          }}
        >
          ✦ Ready to go live
        </p>
        <h2
          style={{
            fontSize: "1.6rem",
            fontWeight: 900,
            color: "#ffffff",
            fontFamily: "'Sora', sans-serif",
            margin: "0 0 10px",
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}
        >
          {form.title || "Untitled Event"}
        </h2>
        {cat && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "5px 14px",
              borderRadius: 20,
              backgroundColor: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)",
              fontSize: "0.82rem",
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            {cat.emoji} {cat.label}
          </span>
        )}
      </div>

      {/* Details grid */}
      <div
        style={{
          borderRadius: 18,
          backgroundColor: T.white,
          border: `1px solid ${T.border}`,
          boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}
      >
        {details.map((row, i) => (
          <div
            key={row.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 22px",
              borderBottom:
                i < details.length - 1 ? `1px solid #f8fafc` : "none",
              transition: "background 0.15s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#fafffe")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = T.white)
            }
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: T.greenBg,
                border: `1px solid ${T.greenB}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.9rem",
                flexShrink: 0,
              }}
            >
              {row.icon}
            </div>
            <div>
              <p
                style={{
                  margin: "0 0 2px",
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  color: T.muted,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {row.label}
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: T.ink,
                }}
              >
                {row.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tip */}
      <div
        style={{
          padding: "14px 18px",
          borderRadius: 14,
          background: "linear-gradient(135deg,#fffbeb,#fef9c3)",
          border: "1px solid #fde68a",
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
        }}
      >
        <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>💡</span>
        <p
          style={{
            fontSize: "0.8rem",
            color: "#92400e",
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          Once published, your event goes live to all students on CampusConnect.
          You can still edit details or unpublish it anytime from your Organizer
          Dashboard.
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN
───────────────────────────────────── */
export default function CreateEvent() {
  const navigate = useNavigate();
  const { type } = useParams();
  const isFree = type === "free";

  // For free events, pre-set fee to 0
  const [form, setForm] = useState({ ...INIT, fee: isFree ? "0" : "" });
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const topRef = useRef(null);

  // For free events, relabel step 4 to skip fee mention
  const activeSteps = STEPS.map((s) =>
    s.id === 4 && isFree
      ? { ...s, label: "Eligibility", desc: "Who can participate" }
      : s,
  );

  const isReview = step === STEPS.length + 1;
  const progress = isReview ? 100 : ((step - 1) / STEPS.length) * 100;

  const scrollTop = () =>
    topRef.current?.scrollIntoView({ behavior: "smooth" });

  const validate = () => {
    setError("");
    const fail = (msg) => {
      setError(msg);
      return false;
    };
    if (step === 1) {
      if (!form.title.trim()) return fail("Please enter an event title.");
      if (!form.description.trim()) return fail("Please write a description.");
      if (!form.category) return fail("Please select a category.");
    }
    if (step === 2 && !form.eventType)
      return fail("Please select Solo or Team format.");
    if (step === 3) {
      if (!form.venue.name.trim()) return fail("Please enter the venue name.");
      if (!form.venue.city.trim()) return fail("Please enter the city.");
      if (!form.venue.state) return fail("Please select the state.");
      if (!form.startDate) return fail("Please set the start date and time.");
      if (!form.endDate) return fail("Please set the end date and time.");
      if (!form.deadline) return fail("Please set the registration deadline.");
    }
    if (step === 4) {
      if (!isFree && form.fee === "")
        return fail("Please enter the entry fee.");
      if (!form.eligibility.trim())
        return fail("Please define eligibility criteria.");
    }
    if (step === 5 && !form.rules.trim())
      return fail("Please add the event rules.");
    return true;
  };

  const next = () => {
    if (validate()) {
      setStep((s) => Math.min(s + 1, STEPS.length + 1));
      scrollTop();
    }
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
    scrollTop();
  };

  const submit = async () => {
  setLoading(true);
  setError("");

  try {
    const fd = new FormData();

    // Basic fields
    fd.append("title", form.title);
    fd.append("description", form.description);
    fd.append("category", form.category);
    fd.append("eventType", form.eventType);

    // Team settings (FIXED keys)
    fd.append(
      "teamSettings",
      JSON.stringify({
        minMembers: form.teamSettings.min,
        maxMembers: form.teamSettings.max,
      })
    );

    // Venue
    fd.append("venue", JSON.stringify(form.venue));

    // Dates
    fd.append("startDate", form.startDate);
    fd.append("endDate", form.endDate);

    fd.append("registrationDeadline", form.deadline);
    fd.append("registrationFee", Number(form.fee));
    fd.append("isFree", isFree);

    // Other fields
    fd.append("eligibility", form.eligibility);
    fd.append("rules", form.rules);

    // Prizes
    fd.append("prizes", JSON.stringify(form.prizes));

    // Image
    if (form.image) {
      fd.append("banner", form.image);
    }

    // API call
    await createEvent(fd);

    // Redirect
    navigate("/organizer/dashboard");

  } catch (err) {
    setError(getError(err));
  } finally {
    setLoading(false);
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "'DM Sans', sans-serif",
        backgroundColor: "#f1f5f9",
        backgroundImage: `
        radial-gradient(ellipse at 20% 0%, rgba(22,163,74,0.05) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 100%, rgba(22,163,74,0.04) 0%, transparent 50%)
      `,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes spin { to { transform:rotate(360deg); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width:600px) { .row2 { grid-template-columns:1fr!important; } .create-layout { grid-template-columns:1fr!important; } }
        @media (max-width:780px) { .create-layout { grid-template-columns:1fr!important; } .sidebar-col { display:none!important; } }
        input[type='datetime-local']::-webkit-calendar-picker-indicator { cursor:pointer; opacity:0.6; }
      `}</style>

      <div ref={topRef} />

      {/* ── TOP HEADER ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(226,232,240,0.8)",
          boxShadow: "0 1px 20px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "0 28px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              type="button"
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
                fontFamily: "'DM Sans', sans-serif",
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
              ←
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  flexShrink: 0,
                  background: "linear-gradient(135deg,#16a34a,#4ade80)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.95rem",
                  boxShadow: "0 3px 10px rgba(22,163,74,0.35)",
                }}
              >
                🎪
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <h1
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 800,
                      color: T.ink,
                      fontFamily: "'Sora', sans-serif",
                      margin: 0,
                      lineHeight: 1.1,
                    }}
                  >
                    {isReview ? "Review & Publish" : "Create New Event"}
                  </h1>
                  {!isReview && (
                    <span
                      style={{
                        fontSize: "0.58rem",
                        fontWeight: 800,
                        padding: "2px 8px",
                        borderRadius: 8,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        fontFamily: "'JetBrains Mono',monospace",
                        backgroundColor: isFree ? "#f0fdf4" : "#fffbeb",
                        color: isFree ? "#16a34a" : "#d97706",
                        border: isFree
                          ? "1px solid #bbf7d0"
                          : "1px solid #fde68a",
                      }}
                    >
                      {isFree ? "FREE" : "PAID"}
                    </span>
                  )}
                </div>
                <p
                  style={{
                    fontSize: "0.7rem",
                    color: T.muted,
                    margin: "2px 0 0",
                    lineHeight: 1,
                  }}
                >
                  {isReview
                    ? "Check everything before going live"
                    : activeSteps[step - 1]?.label +
                      " · Step " +
                      step +
                      " of " +
                      STEPS.length}
                </p>
              </div>
            </div>
          </div>

          {/* Progress capsules */}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {STEPS.map((s) => (
              <div
                key={s.id}
                style={{
                  height: 7,
                  borderRadius: 4,
                  transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
                  width: step === s.id ? 30 : 7,
                  backgroundColor:
                    step > s.id ? T.green : step === s.id ? T.green : T.border,
                }}
              />
            ))}
            <div
              style={{
                height: 7,
                borderRadius: 4,
                width: 7,
                transition: "all 0.35s",
                backgroundColor: isReview ? T.green : T.border,
              }}
            />
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, backgroundColor: "#f1f5f9" }}>
          <div
            style={{
              height: "100%",
              borderRadius: "0 3px 3px 0",
              width: `${progress}%`,
              transition: "width 0.45s cubic-bezier(0.4,0,0.2,1)",
              background: "linear-gradient(90deg,#16a34a,#4ade80,#16a34a)",
              backgroundSize: "200% 100%",
              animation: "shimmer 2s linear infinite",
            }}
          />
        </div>
      </div>

      {/* ── LAYOUT ── */}
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "32px 28px 110px",
          display: "grid",
          gridTemplateColumns: "190px 1fr",
          gap: 28,
          alignItems: "start",
        }}
        className="create-layout"
      >
        {/* ── SIDEBAR ── */}
        <div style={{ position: "sticky", top: 88 }} className="sidebar-col">
          <div
            style={{
              backgroundColor: T.white,
              borderRadius: 20,
              border: `1px solid ${T.border}`,
              padding: "8px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
            }}
          >
            {activeSteps.map((s) => {
              const done = step > s.id;
              const active = step === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => done && (setStep(s.id), scrollTop())}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 12,
                    marginBottom: 2,
                    cursor: done ? "pointer" : "default",
                    border: `1px solid ${active ? T.greenB : "transparent"}`,
                    backgroundColor: active ? T.greenBg : "transparent",
                    transition: "all 0.2s",
                    textAlign: "left",
                  }}
                  onMouseOver={(e) => {
                    if (done && !active)
                      e.currentTarget.style.backgroundColor = "#f8fafc";
                  }}
                  onMouseOut={(e) => {
                    if (done && !active)
                      e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 8,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: done ? "0.7rem" : "0.75rem",
                      backgroundColor: done
                        ? T.green
                        : active
                          ? T.ink
                          : "#f1f5f9",
                      color: done || active ? "#fff" : T.muted,
                      fontWeight: 800,
                      transition: "all 0.2s",
                      boxShadow: active
                        ? "0 3px 10px rgba(15,23,42,0.2)"
                        : "none",
                    }}
                  >
                    {done ? "✓" : s.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        lineHeight: 1.2,
                        color: active ? T.green : done ? T.ink : T.muted,
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {s.label}
                    </p>
                    {active && (
                      <p
                        style={{
                          margin: "2px 0 0",
                          fontSize: "0.62rem",
                          color: T.green,
                          lineHeight: 1,
                        }}
                      >
                        {s.desc}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}

            {/* Publish step */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                borderRadius: 12,
                marginTop: 4,
                border: `1px solid ${isReview ? "#bbf7d0" : "transparent"}`,
                backgroundColor: isReview ? T.greenBg : "transparent",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 8,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.75rem",
                  background: isReview
                    ? "linear-gradient(135deg,#16a34a,#4ade80)"
                    : "#f1f5f9",
                  color: isReview ? "#fff" : T.muted,
                  boxShadow: isReview
                    ? "0 3px 10px rgba(22,163,74,0.3)"
                    : "none",
                }}
              >
                🚀
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: isReview ? T.green : T.muted,
                }}
              >
                Publish
              </p>
            </div>
          </div>

          {/* Completion indicator */}
          <div
            style={{
              marginTop: 16,
              padding: "14px 16px",
              borderRadius: 16,
              backgroundColor: T.white,
              border: `1px solid ${T.border}`,
              boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
            }}
          >
            <p
              style={{
                fontSize: "0.62rem",
                fontWeight: 700,
                color: T.muted,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: 10,
              }}
            >
              Progress
            </p>
            <div
              style={{
                position: "relative",
                height: 8,
                backgroundColor: "#f1f5f9",
                borderRadius: 4,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: "100%",
                  borderRadius: 4,
                  width: `${progress}%`,
                  background: "linear-gradient(90deg,#16a34a,#4ade80)",
                  transition: "width 0.4s ease",
                  boxShadow: "0 2px 6px rgba(22,163,74,0.4)",
                }}
              />
            </div>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: T.green,
                marginTop: 8,
              }}
            >
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>

        {/* ── FORM CONTENT ── */}
        <div
          style={{ animation: "slideUp 0.3s ease forwards", minWidth: 0 }}
          key={step}
        >
          {step === 1 && <S1 form={form} set={setForm} />}
          {step === 2 && <S2 form={form} set={setForm} />}
          {step === 3 && <S3 form={form} set={setForm} />}
          {step === 4 && <S4 form={form} set={setForm} isFree={isFree} />}
          {step === 5 && <S5 form={form} set={setForm} />}
          {isReview && <Review form={form} isFree={isFree} />}
        </div>
      </div>

      {/* ── STICKY BOTTOM NAV ── */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(226,232,240,0.8)",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.07)",
          padding: "12px 28px",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* Back */}
          <button
            type="button"
            onClick={back}
            disabled={step === 1}
            style={{
              padding: "11px 24px",
              borderRadius: 12,
              border: `1.5px solid ${T.border}`,
              backgroundColor: "#f8fafc",
              color: step === 1 ? "#cbd5e1" : T.slate,
              fontSize: "0.875rem",
              fontWeight: 700,
              cursor: step === 1 ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              fontFamily: "'DM Sans', sans-serif",
              flexShrink: 0,
            }}
            onMouseOver={(e) => {
              if (step > 1) {
                e.currentTarget.style.backgroundColor = T.greenBg;
                e.currentTarget.style.borderColor = T.greenB;
              }
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#f8fafc";
              e.currentTarget.style.borderColor = T.border;
            }}
          >
            ← Back
          </button>

          {/* Error / Dots */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {error ? (
              <div
                style={{
                  padding: "9px 16px",
                  borderRadius: 10,
                  maxWidth: 420,
                  backgroundColor: T.redBg,
                  border: `1px solid ${T.redB}`,
                  fontSize: "0.8rem",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                }}
              >
                <span style={{ flexShrink: 0 }}>⚠️</span>
                <span style={{ lineHeight: 1.4 }}>{error}</span>
              </div>
            ) : (
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                {STEPS.map((s) => (
                  <div
                    key={s.id}
                    style={{
                      height: 6,
                      borderRadius: 3,
                      transition: "all 0.35s",
                      width: step === s.id ? 24 : 6,
                      backgroundColor:
                        step > s.id
                          ? T.green
                          : step === s.id
                            ? T.green
                            : T.border,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Next / Publish */}
          {isReview ? (
            <button
              type="button"
              onClick={submit}
              disabled={loading}
              style={{
                padding: "12px 28px",
                borderRadius: 12,
                border: "none",
                background: loading
                  ? "#94a3b8"
                  : "linear-gradient(135deg,#16a34a,#4ade80)",
                color: "#ffffff",
                fontSize: "0.9rem",
                fontWeight: 800,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: loading ? "none" : "0 4px 20px rgba(22,163,74,0.4)",
                transition: "all 0.2s",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: 8,
                whiteSpace: "nowrap",
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 28px rgba(22,163,74,0.5)";
                }
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = loading
                  ? "none"
                  : "0 4px 20px rgba(22,163,74,0.4)";
              }}
            >
              {loading ? (
                <>
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      animation: "spin 0.8s linear infinite",
                    }}
                  />
                  Publishing…
                </>
              ) : (
                "🚀 Publish Event"
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              style={{
                padding: "12px 28px",
                borderRadius: 12,
                border: "none",
                backgroundColor: T.green,
                color: "#ffffff",
                fontSize: "0.9rem",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 4px 16px rgba(22,163,74,0.35)",
                transition: "all 0.2s",
                flexShrink: 0,
                whiteSpace: "nowrap",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "#15803d";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(22,163,74,0.45)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = T.green;
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 16px rgba(22,163,74,0.35)";
              }}
            >
              {step === STEPS.length ? "Review →" : "Continue →"}
            </button>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
      `}</style>
    </div>
  );
}
