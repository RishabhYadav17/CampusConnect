import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getEventById } from "../../services/eventService.js";
import { createOrder, verifyPayment } from "../../services/paymentService.js";
import { registerForEvent } from "../../services/registrationService.js";
import { useAuth } from "../../hooks/useAuth.js";
import { formatDate, formatCurrency, getError } from "../../utils/helpers.js";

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
};

const EMPTY_MEMBER = {
  name: "",
  college: "",
  rollNo: "",
  email: "",
  phone: "",
};

/* ── Label ── */
function Label({ children, required, hint }) {
  return (
    <div style={{ marginBottom: 7 }}>
      <span
        style={{
          fontSize: "0.67rem",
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

/* ── Input ── */
function Input({ icon, ...p }) {
  const [f, setF] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 13,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "0.9rem",
            color: f ? T.green : T.muted,
            transition: "color 0.2s",
            pointerEvents: "none",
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
          padding: `11px 14px 11px ${icon ? 38 : 14}px`,
          borderRadius: 10,
          outline: "none",
          fontSize: "0.875rem",
          fontFamily: "'DM Sans', sans-serif",
          color: T.ink,
          backgroundColor: f ? T.white : "#f8fafc",
          border: `1.5px solid ${f ? T.green : T.border}`,
          boxShadow: f ? "0 0 0 3px rgba(22,163,74,0.1)" : "none",
          transition: "all 0.2s",
          boxSizing: "border-box",
          ...p.style,
        }}
      />
    </div>
  );
}

/* ── Phone Input ── */
function PhoneInput({ value, onChange }) {
  const [f, setF] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 48,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.72rem",
          fontWeight: 700,
          color: T.slate,
          fontFamily: "'JetBrains Mono', monospace",
          borderRight: `1.5px solid ${f ? T.green : T.border}`,
          zIndex: 1,
          pointerEvents: "none",
          transition: "border-color 0.2s",
        }}
      >
        +91
      </div>
      <input
        type="tel"
        maxLength={10}
        placeholder="10-digit number"
        value={value}
        onChange={(e) =>
          onChange(e.target.value.replace(/\D/, "").slice(0, 10))
        }
        onFocus={() => setF(true)}
        onBlur={() => setF(false)}
        style={{
          width: "100%",
          padding: "11px 14px 11px 58px",
          borderRadius: 10,
          outline: "none",
          fontSize: "0.875rem",
          fontFamily: "'DM Sans', sans-serif",
          color: T.ink,
          backgroundColor: f ? T.white : "#f8fafc",
          border: `1.5px solid ${f ? T.green : T.border}`,
          boxShadow: f ? "0 0 0 3px rgba(22,163,74,0.1)" : "none",
          transition: "all 0.2s",
          boxSizing: "border-box",
        }}
      />
      {value.length === 10 && (
        <span
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            width: 20,
            height: 20,
            borderRadius: "50%",
            backgroundColor: T.green,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.55rem",
            fontWeight: 800,
          }}
        >
          ✓
        </span>
      )}
    </div>
  );
}

/* ── Member Card ── */
function MemberCard({ member, index, onChange, onRemove, canRemove }) {
  const [open, setOpen] = useState(true);
  const isFirst = index === 0;
  return (
    <div
      style={{
        borderRadius: 14,
        overflow: "hidden",
        border: `1.5px solid ${isFirst ? T.greenB : T.border}`,
        backgroundColor: isFirst ? T.greenBg : T.white,
        boxShadow: isFirst
          ? "0 4px 14px rgba(22,163,74,0.1)"
          : "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "12px 16px",
          cursor: "pointer",
          background: isFirst
            ? "linear-gradient(135deg,#f0fdf4,#dcfce7)"
            : "linear-gradient(135deg,#f8fafc,#f1f5f9)",
          borderBottom: `1px solid ${isFirst ? T.greenB : T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        onClick={() => setOpen(!open)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              flexShrink: 0,
              background: isFirst
                ? "linear-gradient(135deg,#16a34a,#4ade80)"
                : "linear-gradient(135deg,#64748b,#475569)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.78rem",
              fontWeight: 800,
              color: "#fff",
              boxShadow: isFirst
                ? "0 3px 8px rgba(22,163,74,0.3)"
                : "0 2px 6px rgba(0,0,0,0.15)",
            }}
          >
            {index + 1}
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "0.82rem",
                fontWeight: 800,
                color: T.ink,
                fontFamily: "'Sora',sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {isFirst ? "Team Captain" : `Player ${index + 1}`}
              {isFirst && (
                <span
                  style={{
                    fontSize: "0.58rem",
                    padding: "2px 7px",
                    borderRadius: 8,
                    backgroundColor: T.green,
                    color: "#fff",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                  }}
                >
                  CAPTAIN
                </span>
              )}
            </p>
            {member.name && (
              <p
                style={{
                  margin: "2px 0 0",
                  fontSize: "0.7rem",
                  color: T.slate,
                }}
              >
                {member.name}
              </p>
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {canRemove && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              style={{
                width: 26,
                height: 26,
                borderRadius: 7,
                border: "none",
                backgroundColor: T.redBg,
                color: T.red,
                cursor: "pointer",
                fontSize: "0.7rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          )}
          <span
            style={{
              color: T.muted,
              fontSize: "0.7rem",
              display: "block",
              transition: "transform 0.2s",
              transform: open ? "rotate(180deg)" : "rotate(0)",
            }}
          >
            ▾
          </span>
        </div>
      </div>

      {/* Fields */}
      {open && (
        <div
          style={{
            padding: "16px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
          className="mg"
        >
          <div style={{ gridColumn: "1/-1" }}>
            <Label required>Full Name</Label>
            <Input
              icon="👤"
              placeholder="Full name as per college ID"
              value={member.name}
              onChange={(e) => onChange("name", e.target.value)}
            />
          </div>
          <div>
            <Label required>College / Institution</Label>
            <Input
              icon="🏫"
              placeholder="College name"
              value={member.college}
              onChange={(e) => onChange("college", e.target.value)}
            />
          </div>
          <div>
            <Label required>Roll Number</Label>
            <Input
              icon="🎫"
              placeholder="e.g. 22BCS101"
              value={member.rollNo}
              onChange={(e) => onChange("rollNo", e.target.value)}
            />
          </div>
          <div>
            <Label required>Email</Label>
            <Input
              icon="✉️"
              type="email"
              placeholder="email@college.com"
              value={member.email}
              onChange={(e) => onChange("email", e.target.value)}
            />
          </div>
          <div>
            <Label required>Phone</Label>
            <PhoneInput
              value={member.phone}
              onChange={(v) => onChange("phone", v)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN EVENT DETAIL PAGE
══════════════════════════════════════ */
export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  /* ── Event data ── */
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  /* ── Registration modal state ── */
  const [showModal, setShowModal] = useState(false);
  const [regStep, setRegStep] = useState(1); // 1=type, 2=details, 3=confirm
  const [regType, setRegType] = useState("solo");
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [_success, setSuccess] = useState(false);

  /* ── Solo form ── */
  const [solo, setSolo] = useState({
    name: "",
    college: "",
    rollNo: "",
    email: "",
    phone: "",
  });

  /* ── Team form ── */
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([
    { ...EMPTY_MEMBER },
    { ...EMPTY_MEMBER },
  ]);

  useEffect(() => {
    // ── MOCK DATA (delete lines 1-42 below when backend is ready) ──
    const MOCK = [
      {
        _id: "event1",
        title: "Inter College Cricket Championship 2025",
        description:
          "The biggest inter-college cricket tournament of the year. Teams from 50+ colleges compete in T20 format for the ultimate glory. Exciting matches, top-level competition and unforgettable moments await every participant and spectator.",
        category: "Cricket",
        eventType: "team",
        teamSettings: { minMembers: 11, maxMembers: 15 },
        fee: 500,
        startDate: "2025-04-15T09:00",
        endDate: "2025-04-20T18:00",
        registrationDeadline: "2025-04-10T23:59",
        venue: {
          name: "Wankhede Stadium",
          address: "D Road, Churchgate",
          city: "Mumbai",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=400&fit=crop",
        rules:
          "1. All participants must carry valid college ID.\n2. Teams must report 30 minutes before match.\n3. No. of players on field: 11. Substitutes allowed: 4.\n4. Decision of organizing committee is final and binding.",
        eligibility:
          "• Open to all undergraduate students\n• Valid college ID mandatory at venue\n• Age limit: 18–26 years\n• Maximum 2 teams per college",
        prizes: [
          { pos: "1st", reward: "₹25,000 + Gold Trophy + Certificate" },
          { pos: "2nd", reward: "₹15,000 + Silver Trophy + Certificate" },
          { pos: "3rd", reward: "₹10,000 + Bronze Trophy + Certificate" },
        ],
        organizer: { name: "CampusConnect Sports Cell" },
      },
      {
        _id: "event2",
        title: "Naach Utsav — Inter College Dance Fest",
        description:
          "Showcase your dance talent on the biggest college stage. Solo, duet and group categories across Bollywood, classical, hip-hop and fusion. Perform in front of a 2000-strong audience and celebrity judges.",
        category: "Dancing",
        eventType: "solo",
        fee: 0,
        startDate: "2025-05-05T10:00",
        endDate: "2025-05-05T20:00",
        registrationDeadline: "2025-05-01T23:59",
        venue: {
          name: "NSCI Dome",
          address: "Worli",
          city: "Mumbai",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop",
        rules:
          "1. Performance time: 5–7 minutes per entry.\n2. Music must be submitted 48 hours before event.\n3. Vulgarity will lead to disqualification.",
        eligibility:
          "• Open to all college students\n• Valid college ID required\n• One entry per category per college",
        prizes: [
          { pos: "1st", reward: "₹20,000 + Gold Trophy" },
          { pos: "2nd", reward: "₹12,000 + Silver Trophy" },
          { pos: "3rd", reward: "₹8,000 + Bronze Trophy" },
        ],
        organizer: { name: "CampusConnect Cultural Cell" },
      },
      {
        _id: "event3",
        title: "Sur Sangram — National Vocal Championship",
        description:
          "A stage for the finest voices in college India. Solo vocals, classical recitals and Bollywood covers. Perform before celebrity judges and a packed audience of 1500+ students.",
        category: "Singing",
        eventType: "solo",
        fee: 200,
        startDate: "2025-04-20T11:00",
        endDate: "2025-04-20T21:00",
        registrationDeadline: "2025-04-15T23:59",
        venue: {
          name: "Siri Fort Auditorium",
          address: "August Kranti Marg",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
        rules:
          "1. Performance time: 3–5 minutes.\n2. Backing tracks allowed, live instruments preferred.\n3. Original compositions get bonus points.",
        eligibility:
          "• Open to all college students\n• Age 18–25 years\n• One participant per college per category",
        prizes: [
          { pos: "1st", reward: "₹15,000 + Trophy + Recording Opportunity" },
          { pos: "2nd", reward: "₹10,000 + Trophy" },
          { pos: "3rd", reward: "₹5,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Music Society" },
      },
      {
        _id: "event4",
        title: "National College Football League 2025",
        description:
          "The most prestigious inter-college football tournament in India. 32 teams battle in a league format followed by knockouts. Show us the beautiful game at its finest.",
        category: "Football",
        eventType: "team",
        teamSettings: { minMembers: 11, maxMembers: 16 },
        fee: 1000,
        startDate: "2025-04-22T08:00",
        endDate: "2025-04-28T20:00",
        registrationDeadline: "2025-04-18T23:59",
        venue: {
          name: "Salt Lake Stadium",
          address: "Bidhannagar",
          city: "Kolkata",
          state: "West Bengal",
        },
        image:
          "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=400&fit=crop",
        rules:
          "1. FIFA rules apply with minor modifications.\n2. Each match: 2 halves of 30 minutes.\n3. Yellow/Red card system strictly enforced.",
        eligibility:
          "• Full-time college students only\n• Valid college ID mandatory\n• Max 1 team per college",
        prizes: [
          { pos: "1st", reward: "₹50,000 + Championship Trophy" },
          { pos: "2nd", reward: "₹30,000 + Trophy" },
          { pos: "3rd", reward: "₹20,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Football Federation" },
      },
      // Sports section events
      {
        _id: "sport-cricket",
        title: "Inter College Cricket Championship",
        description:
          "Annual inter-college cricket tournament. Teams from across the state compete in T20 format.",
        category: "Cricket",
        eventType: "team",
        teamSettings: { minMembers: 11, maxMembers: 15 },
        fee: 500,
        startDate: "2025-04-15T09:00",
        endDate: "2025-04-20T18:00",
        registrationDeadline: "2025-04-10T23:59",
        venue: {
          name: "Wankhede Stadium",
          address: "D Road",
          city: "Mumbai",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=400&fit=crop",
        rules:
          "1. Valid college ID mandatory.\n2. Report 30 min before match.\n3. 11 players per side, 4 substitutes allowed.",
        eligibility:
          "• Undergraduate students only\n• Valid college ID required\n• Max 2 teams per college",
        prizes: [
          { pos: "1st", reward: "₹25,000 + Trophy" },
          { pos: "2nd", reward: "₹15,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Sports Cell" },
      },
      {
        _id: "sport-football",
        title: "National College Football League",
        description:
          "The most prestigious inter-college football tournament. 32 teams, league + knockout format.",
        category: "Football",
        eventType: "team",
        teamSettings: { minMembers: 11, maxMembers: 16 },
        fee: 1000,
        startDate: "2025-04-22T08:00",
        endDate: "2025-04-28T18:00",
        registrationDeadline: "2025-04-18T23:59",
        venue: {
          name: "Salt Lake Stadium",
          address: "Bidhannagar",
          city: "Kolkata",
          state: "West Bengal",
        },
        image:
          "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=400&fit=crop",
        rules:
          "1. FIFA rules apply.\n2. 2 halves of 30 minutes each.\n3. Yellow/Red cards enforced.",
        eligibility:
          "• Full-time college students\n• Valid ID mandatory\n• Max 1 team per college",
        prizes: [
          { pos: "1st", reward: "₹50,000 + Championship Trophy" },
          { pos: "2nd", reward: "₹30,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Football Federation" },
      },
      {
        _id: "sport-basketball",
        title: "Inter College Basketball Cup",
        description:
          "Fast-paced inter-college basketball tournament. 5v5 format, FIBA rules. Compete for the championship.",
        category: "Basketball",
        eventType: "team",
        teamSettings: { minMembers: 5, maxMembers: 10 },
        fee: 800,
        startDate: "2025-05-03T09:00",
        endDate: "2025-05-05T18:00",
        registrationDeadline: "2025-04-28T23:59",
        venue: {
          name: "SRMC Court",
          address: "Poonamallee High Rd",
          city: "Chennai",
          state: "Tamil Nadu",
        },
        image:
          "https://images.unsplash.com/photo-1546519638405-a3b14f4cfdf4?w=800&h=400&fit=crop",
        rules:
          "1. FIBA rules apply.\n2. 4 quarters of 10 minutes.\n3. Proper sports shoes mandatory.",
        eligibility:
          "• College students only\n• Valid ID required\n• Max 1 team per college",
        prizes: [
          { pos: "1st", reward: "₹20,000 + Trophy" },
          { pos: "2nd", reward: "₹12,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Sports Cell" },
      },
      {
        _id: "sport-badminton",
        title: "All India College Badminton Open",
        description:
          "National-level college badminton tournament. Singles and doubles categories. Battle for top ranking.",
        category: "Badminton",
        eventType: "solo",
        fee: 300,
        startDate: "2025-05-10T08:00",
        endDate: "2025-05-12T18:00",
        registrationDeadline: "2025-05-05T23:59",
        venue: {
          name: "Siri Fort Stadium",
          address: "August Kranti Marg",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1613918431703-aa50889e3be8?w=800&h=400&fit=crop",
        rules:
          "1. BWF rules apply.\n2. Best of 3 sets format.\n3. Players must bring own rackets.",
        eligibility:
          "• College students only\n• Valid ID required\n• Max 2 entries per college",
        prizes: [
          { pos: "1st", reward: "₹15,000 + Trophy" },
          { pos: "2nd", reward: "₹8,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Sports Cell" },
      },
      {
        _id: "sport-swimming",
        title: "University Aquatics Championship",
        description:
          "Compete in multiple swimming events — freestyle, butterfly, backstroke and relay. Olympic-standard pool.",
        category: "Swimming",
        eventType: "solo",
        fee: 400,
        startDate: "2025-05-18T07:00",
        endDate: "2025-05-18T18:00",
        registrationDeadline: "2025-05-12T23:59",
        venue: {
          name: "Nehru Pool",
          address: "NSCI Complex",
          city: "Pune",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=400&fit=crop",
        rules:
          "1. FINA rules apply.\n2. Proper swimwear mandatory.\n3. Medical certificate required.",
        eligibility: "• College students\n• Valid ID required\n• Age 18-25",
        prizes: [
          { pos: "1st", reward: "₹12,000 + Gold Medal" },
          { pos: "2nd", reward: "₹8,000 + Silver Medal" },
        ],
        organizer: { name: "CampusConnect Aquatics" },
      },
      {
        _id: "sport-athletics",
        title: "Inter University Track & Field Meet",
        description:
          "Test your speed, strength and stamina. 100m, 200m, 400m, long jump, high jump and relay events.",
        category: "Athletics",
        eventType: "solo",
        fee: 200,
        startDate: "2025-06-01T06:00",
        endDate: "2025-06-02T18:00",
        registrationDeadline: "2025-05-25T23:59",
        venue: {
          name: "Jawaharlal Nehru Stadium",
          address: "Lodhi Road",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=400&fit=crop",
        rules:
          "1. IAAF rules apply.\n2. Proper athletic gear required.\n3. Medical clearance needed.",
        eligibility:
          "• College students\n• Valid ID required\n• Max 2 entries per event",
        prizes: [
          { pos: "1st", reward: "₹10,000 + Gold Medal" },
          { pos: "2nd", reward: "₹6,000 + Silver Medal" },
        ],
        organizer: { name: "CampusConnect Athletics" },
      },
      {
        _id: "sport-tennis",
        title: "College Tennis Grand Prix",
        description:
          "Singles and doubles tennis tournament across clay and hard courts. Compete against the best college players.",
        category: "Tennis",
        eventType: "solo",
        fee: 500,
        startDate: "2025-06-08T08:00",
        endDate: "2025-06-10T18:00",
        registrationDeadline: "2025-06-02T23:59",
        venue: {
          name: "R.K. Khanna Complex",
          address: "Africa Avenue",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
        rules:
          "1. ITF rules apply.\n2. Best of 3 sets.\n3. Players must bring own rackets.",
        eligibility: "• College students\n• Valid ID required",
        prizes: [
          { pos: "1st", reward: "₹15,000 + Trophy" },
          { pos: "2nd", reward: "₹8,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Tennis" },
      },
      {
        _id: "sport-kabaddi",
        title: "National College Kabaddi League",
        description:
          "The ultimate test of strength, agility and teamwork. 7v7 format, standard kabaddi rules. Show your raiding skills.",
        category: "Kabaddi",
        eventType: "team",
        teamSettings: { minMembers: 7, maxMembers: 12 },
        fee: 600,
        startDate: "2025-06-15T09:00",
        endDate: "2025-06-17T18:00",
        registrationDeadline: "2025-06-10T23:59",
        venue: {
          name: "Thyagaraj Stadium",
          address: "INA",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&h=400&fit=crop",
        rules:
          "1. Standard kabaddi rules.\n2. 7 players on field.\n3. 20-minute halves.",
        eligibility:
          "• College students\n• Valid ID required\n• Max 1 team per college",
        prizes: [
          { pos: "1st", reward: "₹20,000 + Trophy" },
          { pos: "2nd", reward: "₹12,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Kabaddi Federation" },
      },
      // Cultural section events
      {
        _id: "cultural-singing",
        title: "Sur Sangram - National Vocal Championship",
        description:
          "A stage for the finest voices in college India. Solo vocals, classical recitals and Bollywood covers. Perform before celebrity judges.",
        category: "Singing",
        eventType: "solo",
        fee: 200,
        startDate: "2025-04-20T11:00",
        endDate: "2025-04-20T21:00",
        registrationDeadline: "2025-04-15T23:59",
        venue: {
          name: "Siri Fort Auditorium",
          address: "August Kranti Marg",
          city: "Delhi",
          state: "Delhi",
        },
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
        rules:
          "1. Performance: 3-5 minutes.\n2. Backing tracks allowed.\n3. No vulgarity.",
        eligibility: "• All college students\n• Age 18-25",
        prizes: [
          { pos: "1st", reward: "₹15,000 + Trophy" },
          { pos: "2nd", reward: "₹10,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Music Society" },
      },
      {
        _id: "cultural-dancing",
        title: "Naach Utsav - Inter College Dance Fest",
        description:
          "Showcase your dance talent. Solo, duet and group categories across Bollywood, classical and hip-hop styles.",
        category: "Dancing",
        eventType: "solo",
        fee: 0,
        startDate: "2025-05-05T10:00",
        endDate: "2025-05-05T20:00",
        registrationDeadline: "2025-05-01T23:59",
        venue: {
          name: "NSCI Dome",
          address: "Worli",
          city: "Mumbai",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&h=400&fit=crop",
        rules:
          "1. Performance: 5-7 minutes.\n2. Music submitted 48hrs before.\n3. No vulgarity.",
        eligibility: "• All college students\n• Valid ID required",
        prizes: [
          { pos: "1st", reward: "₹20,000 + Trophy" },
          { pos: "2nd", reward: "₹12,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Cultural Cell" },
      },
      {
        _id: "cultural-fashion",
        title: "Campus Runway - College Fashion Week",
        description:
          "Walk the ramp in your own designs. Theme-based categories with celebrity judges on the panel.",
        category: "Fashion",
        eventType: "solo",
        fee: 300,
        startDate: "2025-05-14T14:00",
        endDate: "2025-05-14T21:00",
        registrationDeadline: "2025-05-08T23:59",
        venue: {
          name: "JW Marriott Ballroom",
          address: "Vittal Mallya Road",
          city: "Bangalore",
          state: "Karnataka",
        },
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
        rules:
          "1. Walk time: 2-3 minutes.\n2. Outfit must be original creation.\n3. No borrowed outfits.",
        eligibility: "• All college students\n• Age 18-26",
        prizes: [
          { pos: "1st", reward: "₹25,000 + Trophy" },
          { pos: "2nd", reward: "₹15,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Fashion Club" },
      },
      {
        _id: "cultural-theatre",
        title: "Naatak Mela - College Drama Competition",
        description:
          "One-act plays, street theatre and monologues. Hindi and English categories. ₹50K prize pool.",
        category: "Theatre",
        eventType: "team",
        teamSettings: { minMembers: 3, maxMembers: 12 },
        fee: 500,
        startDate: "2025-05-22T10:00",
        endDate: "2025-05-23T20:00",
        registrationDeadline: "2025-05-15T23:59",
        venue: {
          name: "Prithvi Theatre",
          address: "Juhu Church Road",
          city: "Mumbai",
          state: "Maharashtra",
        },
        image:
          "https://images.unsplash.com/photo-1503095396549-807759245b35?w=800&h=400&fit=crop",
        rules:
          "1. Performance: 20-30 minutes.\n2. Script must be original.\n3. Props must be safe.",
        eligibility: "• All college students\n• Valid ID required",
        prizes: [
          { pos: "1st", reward: "₹25,000 + Trophy" },
          { pos: "2nd", reward: "₹15,000 + Trophy" },
          { pos: "3rd", reward: "₹10,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Drama Society" },
      },
      {
        _id: "cultural-comedy",
        title: "Hasa De - Open Mic Championship",
        description:
          "Open mic, roast battles and improv nights. 5 minutes to make the crowd lose it. Are you funny enough?",
        category: "Comedy",
        eventType: "solo",
        fee: 150,
        startDate: "2025-06-05T18:00",
        endDate: "2025-06-05T23:00",
        registrationDeadline: "2025-05-30T23:59",
        venue: {
          name: "The Comedy Store",
          address: "Church Street",
          city: "Bangalore",
          state: "Karnataka",
        },
        image:
          "https://images.unsplash.com/photo-1527224538127-2104bb71c51b?w=800&h=400&fit=crop",
        rules:
          "1. Set time: 5 minutes.\n2. No hate speech.\n3. Audience respect mandatory.",
        eligibility: "• All college students\n• Age 18+",
        prizes: [
          { pos: "1st", reward: "₹10,000 + Trophy" },
          { pos: "2nd", reward: "₹6,000 + Trophy" },
        ],
        organizer: { name: "CampusConnect Comedy Club" },
      },
    ];
    const mockEvent = MOCK.find((e) => e._id === id);
    if (mockEvent) {
      setEvent(mockEvent);
      setLoading(false);
      return;
    }
    // ── END MOCK DATA ──

    // Real backend call (uncomment when backend is ready)
    getEventById(id)
      .then((res) => setEvent(res.data?.event || res.data))
      .catch(() => setPageError("Event not found or server is down."))
      .finally(() => setLoading(false));
  }, [id]);

  /* Auto-fill solo form from logged-in user when available */
  useEffect(() => {
    setSolo((p) => ({
      ...p,
      name: p.name || user?.name || "",
      email: p.email || user?.email || "",
    }));
  }, [user]);

  const updateMember = (i, key, val) =>
    setMembers((prev) =>
      prev.map((m, j) => (j === i ? { ...m, [key]: val } : m)),
    );

  const addMember = () => {
    const max = event?.teamSettings?.maxMembers || 11;
    if (members.length < max) setMembers((p) => [...p, { ...EMPTY_MEMBER }]);
  };

  const removeMember = (i) => {
    const min = event?.teamSettings?.minMembers || 2;
    if (members.length > min) setMembers((p) => p.filter((_, j) => j !== i));
  };

  const openModal = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    setShowModal(true);
    setRegStep(1);
    setError("");
    setSuccess(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setRegStep(1);
    setError("");
  };

  /* ── Validation ── */
  const validateStep2 = () => {
    setError("");
    const fail = (msg) => {
      setError(msg);
      return false;
    };
    if (regType === "solo") {
      if (!solo.name.trim()) return fail("Please enter your full name.");
      if (!solo.college.trim()) return fail("Please enter your college name.");
      if (!solo.rollNo.trim()) return fail("Please enter your roll number.");
      if (!solo.email.trim()) return fail("Please enter your email address.");
      if (!/^\d{10}$/.test(solo.phone))
        return fail("Please enter a valid 10-digit phone number.");
    } else {
      if (!teamName.trim()) return fail("Please enter a team name.");
      const min = event?.teamSettings?.minMembers || 2;
      if (members.length < min)
        return fail(`Minimum ${min} team members required.`);
      for (let i = 0; i < members.length; i++) {
        const m = members[i];
        if (!m.name.trim())
          return fail(`Member ${i + 1}: Full name is required.`);
        if (!m.college.trim())
          return fail(`Member ${i + 1}: College name is required.`);
        if (!m.rollNo.trim())
          return fail(`Member ${i + 1}: Roll number is required.`);
        if (!m.email.trim()) return fail(`Member ${i + 1}: Email is required.`);
        if (!/^\d{10}$/.test(m.phone))
          return fail(`Member ${i + 1}: Valid 10-digit phone required.`);
      }
    }
    return true;
  };

  /* ── Submit registration ── */
  const handleRegister = async () => {
    setPaying(true);
    setError("");
    try {
      const payload = {
        eventId: id,
        registrationType: regType,
        ...(regType === "solo"
          ? { participantInfo: { ...solo } }
          : { teamName, teamMembers: members }),
      };
      if (event?.fee > 0) {
        const orderRes = await createOrder({ eventId: id, amount: event.fee });
        const { orderId, amount, currency } = orderRes.data;
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount,
          currency,
          name: "CampusConnect",
          description: event.title,
          order_id: orderId,
          handler: async (response) => {
            try {
              await verifyPayment({ ...response, ...payload });
              setSuccess(true);
              setRegStep(4);
            } catch {
              setError("Payment verification failed. Contact support.");
            }
          },
          prefill: { name: user?.name, email: user?.email },
          theme: { color: "#16a34a" },
        };
        new window.Razorpay(options).open();
      } else {
        await registerForEvent(payload);
        setSuccess(true);
        setRegStep(4);
      }
    } catch (err) {
      setError(getError(err));
    } finally {
      setPaying(false);
    }
  };

  /* ── Loading / Error ── */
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
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `3px solid ${T.green}`,
            borderTopColor: "transparent",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );

  if (pageError || !event)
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
        }}
      >
        <p style={{ fontSize: "3rem" }}>😕</p>
        <p style={{ color: T.red, fontWeight: 600 }}>
          {pageError || "Event not found."}
        </p>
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
        @keyframes spin   { to{transform:rotate(360deg)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pop    { 0%{transform:scale(0.85)} 60%{transform:scale(1.08)} 100%{transform:scale(1)} }
        @keyframes slideIn{ from{opacity:0;transform:translateX(100%)} to{opacity:1;transform:translateX(0)} }
        @media(max-width:600px){ .mg{grid-template-columns:1fr!important} .det-grid{grid-template-columns:1fr!important} }
      `}</style>

      {/* ── HERO BANNER ── */}
      {event.image && (
        <div
          style={{
            width: "100%",
            height: 300,
            overflow: "hidden",
            position: "relative",
          }}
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
                "linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 60%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* ── CONTENT ── */}
      <div
        style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px 80px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 320px",
            gap: 32,
            alignItems: "start",
          }}
          className="det-grid"
        >
          {/* ── LEFT: Event Info ── */}
          <div>
            {/* Category badge */}
            {event.category && (
              <span
                style={{
                  display: "inline-block",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: T.green,
                  fontFamily: "'JetBrains Mono', monospace",
                  backgroundColor: T.greenBg,
                  border: `1px solid ${T.greenB}`,
                  borderRadius: 20,
                  padding: "4px 14px",
                  marginBottom: 14,
                }}
              >
                {event.category}
              </span>
            )}

            <h1
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora', sans-serif",
                letterSpacing: "-0.03em",
                margin: "0 0 20px",
                lineHeight: 1.15,
              }}
            >
              {event.title}
            </h1>

            <p
              style={{
                fontSize: "1rem",
                color: T.slate,
                lineHeight: 1.8,
                marginBottom: 32,
              }}
            >
              {event.description}
            </p>

            {/* Info grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginBottom: 32,
              }}
            >
              {[
                {
                  icon: "📅",
                  label: "Start Date",
                  value: formatDate(event.startDate || event.date),
                },
                {
                  icon: "📅",
                  label: "End Date",
                  value: formatDate(event.endDate) || "—",
                },
                {
                  icon: "📍",
                  label: "Venue",
                  value: event.venue?.name || event.location || "TBA",
                },
                { icon: "🏙️", label: "City", value: event.venue?.city || "—" },
                {
                  icon: "⏰",
                  label: "Reg. Deadline",
                  value: formatDate(event.registrationDeadline) || "—",
                },
                {
                  icon: "🏫",
                  label: "Organizer",
                  value: event.organizer?.name || "CampusConnect",
                },
              ]
                .filter((i) => i.value && i.value !== "—")
                .map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      backgroundColor: T.white,
                      border: `1px solid ${T.border}`,
                      boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
                    }}
                  >
                    <p
                      style={{
                        margin: "0 0 3px",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        color: T.muted,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {item.icon} {item.label}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.875rem",
                        fontWeight: 700,
                        color: T.ink,
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
            </div>

            {/* Rules */}
            {event.rules && (
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: T.white,
                  border: `1px solid ${T.border}`,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  marginBottom: 24,
                }}
              >
                <h3
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    color: T.ink,
                    fontFamily: "'Sora', sans-serif",
                    margin: "0 0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  📋 Rules & Regulations
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: T.slate,
                    lineHeight: 1.8,
                    margin: 0,
                    whiteSpace: "pre-line",
                  }}
                >
                  {event.rules}
                </p>
              </div>
            )}

            {/* Eligibility */}
            {event.eligibility && (
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: T.greenBg,
                  border: `1px solid ${T.greenB}`,
                  boxShadow: "0 2px 12px rgba(22,163,74,0.08)",
                }}
              >
                <h3
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 800,
                    color: T.green,
                    fontFamily: "'Sora', sans-serif",
                    margin: "0 0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  ✅ Eligibility Criteria
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: T.slate,
                    lineHeight: 1.8,
                    margin: 0,
                    whiteSpace: "pre-line",
                  }}
                >
                  {event.eligibility}
                </p>
              </div>
            )}
          </div>

          {/* ── RIGHT: Registration Card ── */}
          <div style={{ position: "sticky", top: 88 }}>
            <div
              style={{
                backgroundColor: T.white,
                borderRadius: 22,
                border: `1px solid ${T.border}`,
                boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
                overflow: "hidden",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  padding: "20px 22px",
                  background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                  borderBottom: `1px solid ${T.greenB}`,
                }}
              >
                <p
                  style={{
                    margin: "0 0 4px",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: T.green,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  Registration Open
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    color: T.ink,
                    fontFamily: "'Sora', sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {event.fee > 0 ? formatCurrency(event.fee) : "Free"}
                </p>
                {event.fee > 0 && (
                  <p
                    style={{
                      margin: "4px 0 0",
                      fontSize: "0.75rem",
                      color: T.slate,
                    }}
                  >
                    per {event.eventType === "team" ? "team" : "participant"}
                  </p>
                )}
              </div>

              <div style={{ padding: "20px 22px" }}>
                {/* Event type badge */}
                {event.eventType && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 14px",
                      borderRadius: 10,
                      marginBottom: 16,
                      backgroundColor: "#f8fafc",
                      border: `1px solid ${T.border}`,
                    }}
                  >
                    <span>{event.eventType === "team" ? "👥" : "🧍"}</span>
                    <span
                      style={{
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        color: T.slate,
                      }}
                    >
                      {event.eventType === "team"
                        ? `Team Event · ${event.teamSettings?.minMembers}–${event.teamSettings?.maxMembers} players`
                        : "Solo Event"}
                    </span>
                  </div>
                )}

                {/* Quick info */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    marginBottom: 20,
                  }}
                >
                  {[
                    {
                      icon: "📅",
                      text: formatDate(event.startDate || event.date),
                    },
                    {
                      icon: "📍",
                      text:
                        [event.venue?.name, event.venue?.city]
                          .filter(Boolean)
                          .join(", ") ||
                        event.location ||
                        "TBA",
                    },
                    event.registrationDeadline && {
                      icon: "⏰",
                      text: `Deadline: ${formatDate(event.registrationDeadline)}`,
                    },
                  ]
                    .filter(Boolean)
                    .map((item, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: "0.85rem" }}>{item.icon}</span>
                        <span
                          style={{
                            fontSize: "0.78rem",
                            color: T.slate,
                            fontWeight: 500,
                          }}
                        >
                          {item.text}
                        </span>
                      </div>
                    ))}
                </div>

                {/* CTA button */}
                <button
                  onClick={openModal}
                  style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: 12,
                    border: "none",
                    background: "linear-gradient(135deg,#16a34a,#4ade80)",
                    color: "#fff",
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    cursor: "pointer",
                    transition: "all 0.25s",
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 4px 20px rgba(22,163,74,0.35)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 28px rgba(22,163,74,0.45)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 20px rgba(22,163,74,0.35)";
                  }}
                >
                  {event.fee > 0
                    ? `💳 Pay & Register`
                    : "✅ Register Now — Free"}
                </button>

                <p
                  style={{
                    textAlign: "center",
                    fontSize: "0.72rem",
                    color: T.muted,
                    marginTop: 12,
                  }}
                >
                  {user
                    ? `Registering as ${user.name}`
                    : "Login required to register"}
                </p>

                {/* View Results button */}
                <Link
                  to={`/events/${event._id}/results`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    marginTop: 10,
                    padding: "11px",
                    borderRadius: 12,
                    textDecoration: "none",
                    backgroundColor: "#fffbeb",
                    border: "1.5px solid #fde68a",
                    color: "#d97706",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#fef3c7";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#fffbeb";
                  }}
                >
                  🏆 View Results
                </Link>
              </div>
            </div>

            {/* Prizes preview */}
            {event.prizes?.some((p) => p.reward) && (
              <div
                style={{
                  marginTop: 16,
                  padding: "18px 20px",
                  borderRadius: 18,
                  backgroundColor: T.white,
                  border: `1px solid ${T.border}`,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                }}
              >
                <p
                  style={{
                    margin: "0 0 14px",
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    color: T.ink,
                    fontFamily: "'Sora', sans-serif",
                  }}
                >
                  🏆 Prizes
                </p>
                {event.prizes
                  .filter((p) => p.reward)
                  .map((prize, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: i < event.prizes.length - 1 ? 8 : 0,
                      }}
                    >
                      <span style={{ fontSize: "1.2rem" }}>
                        {["🥇", "🥈", "🥉"][i] || "🏅"}
                      </span>
                      <div>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: T.muted,
                            fontFamily: "'JetBrains Mono', monospace",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                          }}
                        >
                          {prize.pos || prize.position} Place
                        </p>
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: T.ink,
                          }}
                        >
                          {prize.reward}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════
          REGISTRATION MODAL
      ════════════════════════════════════════ */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            backgroundColor: "rgba(15,23,42,0.7)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 600,
              backgroundColor: T.white,
              borderRadius: "24px 24px 0 0",
              maxHeight: "92vh",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              animation: "slideIn 0.35s cubic-bezier(0.34,1.1,0.64,1)",
              boxShadow: "0 -8px 40px rgba(0,0,0,0.2)",
            }}
          >
            {/* Modal header */}
            <div
              style={{
                padding: "16px 24px",
                background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                borderBottom: `1px solid ${T.greenB}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
              }}
            >
              <div>
                <p
                  style={{
                    margin: "0 0 2px",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: T.green,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {
                    ["", "Step 1 of 3", "Step 2 of 3", "Step 3 of 3", ""][
                      regStep
                    ]
                  }
                </p>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1rem",
                    fontWeight: 800,
                    color: T.ink,
                    fontFamily: "'Sora', sans-serif",
                  }}
                >
                  {regStep === 1 && "How are you participating?"}
                  {regStep === 2 &&
                    (regType === "solo" ? "Your Details" : "Team Details")}
                  {regStep === 3 && "Confirm Registration"}
                  {regStep === 4 && "You're In! 🎉"}
                </h3>
              </div>
              <button
                onClick={closeModal}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  border: "none",
                  backgroundColor: "rgba(0,0,0,0.08)",
                  color: T.slate,
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ✕
              </button>
            </div>

            {/* Progress bar */}
            <div
              style={{ height: 3, backgroundColor: "#f1f5f9", flexShrink: 0 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: "0 3px 3px 0",
                  width: `${[0, 33, 66, 100, 100][regStep]}%`,
                  background: "linear-gradient(90deg,#16a34a,#4ade80)",
                  transition: "width 0.4s ease",
                }}
              />
            </div>

            {/* Modal body */}
            <div
              style={{ overflowY: "auto", padding: "20px 24px 24px", flex: 1 }}
            >
              {/* ── STEP 1: TYPE ── */}
              {regStep === 1 && (
                <div style={{ animation: "fadeUp 0.3s ease" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                      marginBottom: 20,
                    }}
                  >
                    {[
                      {
                        v: "solo",
                        e: "🧍",
                        h: "Solo",
                        d: "You compete individually",
                        c: "#16a34a",
                        g: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                      },
                      {
                        v: "team",
                        e: "👥",
                        h: "Team",
                        d: "Compete as a group",
                        c: "#2563eb",
                        g: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                      },
                    ].map((opt) => {
                      const on = regType === opt.v;
                      return (
                        <button
                          key={opt.v}
                          type="button"
                          onClick={() => setRegType(opt.v)}
                          style={{
                            padding: "20px 16px",
                            borderRadius: 16,
                            cursor: "pointer",
                            textAlign: "left",
                            border: `2px solid ${on ? opt.c : T.border}`,
                            background: on ? opt.g : "#f8fafc",
                            transition:
                              "all 0.25s cubic-bezier(0.34,1.2,0.64,1)",
                            transform: on
                              ? "translateY(-2px)"
                              : "translateY(0)",
                            boxShadow: on ? `0 6px 20px ${opt.c}20` : "none",
                            position: "relative",
                          }}
                        >
                          {on && (
                            <div
                              style={{
                                position: "absolute",
                                top: 10,
                                right: 10,
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                backgroundColor: opt.c,
                                color: "#fff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "0.55rem",
                                fontWeight: 800,
                              }}
                            >
                              ✓
                            </div>
                          )}
                          <div style={{ fontSize: "2rem", marginBottom: 8 }}>
                            {opt.e}
                          </div>
                          <div
                            style={{
                              fontSize: "0.95rem",
                              fontWeight: 800,
                              color: on ? opt.c : T.ink,
                              fontFamily: "'Sora', sans-serif",
                              marginBottom: 4,
                            }}
                          >
                            {opt.h}
                          </div>
                          <div style={{ fontSize: "0.75rem", color: T.slate }}>
                            {opt.d}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {regType === "team" && event.teamSettings && (
                    <div
                      style={{
                        padding: "12px 16px",
                        borderRadius: 12,
                        marginBottom: 16,
                        background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                        border: "1px solid #bfdbfe",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span>ℹ️</span>
                      <p
                        style={{
                          fontSize: "0.8rem",
                          color: "#1d4ed8",
                          fontWeight: 600,
                          margin: 0,
                        }}
                      >
                        This event needs{" "}
                        <strong>{event.teamSettings.minMembers}</strong> to{" "}
                        <strong>{event.teamSettings.maxMembers}</strong> team
                        members.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setRegStep(2)}
                    style={{
                      width: "100%",
                      padding: "13px",
                      borderRadius: 12,
                      border: "none",
                      background: "linear-gradient(135deg,#16a34a,#4ade80)",
                      color: "#fff",
                      fontSize: "0.9rem",
                      fontWeight: 800,
                      cursor: "pointer",
                      boxShadow: "0 4px 16px rgba(22,163,74,0.35)",
                      transition: "all 0.2s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = "translateY(-1px)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 20px rgba(22,163,74,0.45)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 16px rgba(22,163,74,0.35)";
                    }}
                  >
                    Continue as{" "}
                    {regType === "solo" ? "Solo Participant" : "Team"} →
                  </button>
                </div>
              )}

              {/* ── STEP 2: DETAILS ── */}
              {regStep === 2 && (
                <div style={{ animation: "fadeUp 0.3s ease" }}>
                  {/* Solo form */}
                  {regType === "solo" && (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 16,
                      }}
                    >
                      {/* Info banner */}
                      <div
                        style={{
                          padding: "12px 16px",
                          borderRadius: 12,
                          background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                          border: "1px solid #bbf7d0",
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                        }}
                      >
                        <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>
                          🧍
                        </span>
                        <div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.82rem",
                              fontWeight: 700,
                              color: "#16a34a",
                              fontFamily: "'Sora',sans-serif",
                            }}
                          >
                            Solo Registration
                          </p>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.72rem",
                              color: "#64748b",
                            }}
                          >
                            Fill in your details exactly as on your college ID
                          </p>
                        </div>
                      </div>

                      {/* Form grid */}
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: 14,
                        }}
                        className="mg"
                      >
                        {/* Full Name - full width, EDITABLE */}
                        <div style={{ gridColumn: "1/-1" }}>
                          <Label required>Full Name</Label>
                          <Input
                            icon="👤"
                            placeholder="Enter your full name as on college ID"
                            value={solo.name}
                            onChange={(e) =>
                              setSolo((p) => ({ ...p, name: e.target.value }))
                            }
                          />
                        </div>

                        {/* College */}
                        <div>
                          <Label required>College / Institution</Label>
                          <Input
                            icon="🏫"
                            placeholder="e.g. Delhi University"
                            value={solo.college}
                            onChange={(e) =>
                              setSolo((p) => ({
                                ...p,
                                college: e.target.value,
                              }))
                            }
                          />
                        </div>

                        {/* Roll Number */}
                        <div>
                          <Label required>Roll Number</Label>
                          <Input
                            icon="🎫"
                            placeholder="e.g. 22BCS101"
                            value={solo.rollNo}
                            onChange={(e) =>
                              setSolo((p) => ({ ...p, rollNo: e.target.value }))
                            }
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <Label required>Email Address</Label>
                          <Input
                            icon="✉️"
                            type="email"
                            placeholder="your@email.com"
                            value={solo.email}
                            onChange={(e) =>
                              setSolo((p) => ({ ...p, email: e.target.value }))
                            }
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <Label required>Phone Number</Label>
                          <PhoneInput
                            value={solo.phone}
                            onChange={(v) =>
                              setSolo((p) => ({ ...p, phone: v }))
                            }
                          />
                        </div>
                      </div>

                      {/* Required fields note */}
                      <p
                        style={{
                          fontSize: "0.7rem",
                          color: "#94a3b8",
                          margin: 0,
                        }}
                      >
                        Fields marked{" "}
                        <span style={{ color: "#ef4444" }}>*</span> are required
                      </p>
                    </div>
                  )}

                  {/* Team form */}
                  {regType === "team" && (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div>
                        <Label
                          required
                          hint="Pick a unique, memorable team name"
                        >
                          Team Name
                        </Label>
                        <div style={{ position: "relative" }}>
                          <span
                            style={{
                              position: "absolute",
                              left: 13,
                              top: "50%",
                              transform: "translateY(-50%)",
                              fontSize: "1rem",
                              color: T.muted,
                              pointerEvents: "none",
                            }}
                          >
                            🏳️
                          </span>
                          <input
                            type="text"
                            placeholder="e.g. The Thunder Strikers"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            style={{
                              width: "100%",
                              padding: "12px 14px 12px 40px",
                              borderRadius: 12,
                              outline: "none",
                              fontSize: "1rem",
                              fontWeight: 700,
                              fontFamily: "'Sora', sans-serif",
                              color: T.ink,
                              backgroundColor: "#f8fafc",
                              border: `1.5px solid ${T.border}`,
                              transition: "all 0.2s",
                              boxSizing: "border-box",
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = T.green;
                              e.target.style.boxShadow = `0 0 0 3px rgba(22,163,74,0.1)`;
                              e.target.style.backgroundColor = T.white;
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = T.border;
                              e.target.style.boxShadow = "none";
                              e.target.style.backgroundColor = "#f8fafc";
                            }}
                          />
                        </div>
                      </div>

                      {/* Members header */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            color: T.slate,
                          }}
                        >
                          Team Members · {members.length} added
                        </p>
                        {members.length <
                          (event.teamSettings?.maxMembers || 11) && (
                          <button
                            type="button"
                            onClick={addMember}
                            style={{
                              padding: "6px 14px",
                              borderRadius: 8,
                              border: `1.5px solid ${T.greenB}`,
                              backgroundColor: T.greenBg,
                              color: T.green,
                              fontSize: "0.78rem",
                              fontWeight: 700,
                              cursor: "pointer",
                              transition: "all 0.2s",
                            }}
                            onMouseOver={(e) =>
                              (e.currentTarget.style.backgroundColor =
                                "#dcfce7")
                            }
                            onMouseOut={(e) =>
                              (e.currentTarget.style.backgroundColor =
                                T.greenBg)
                            }
                          >
                            + Add Member
                          </button>
                        )}
                      </div>

                      {members.map((m, i) => (
                        <MemberCard
                          key={i}
                          member={m}
                          index={i}
                          canRemove={
                            i > 0 &&
                            members.length >
                              (event.teamSettings?.minMembers || 2)
                          }
                          onChange={(k, v) => updateMember(i, k, v)}
                          onRemove={() => removeMember(i)}
                        />
                      ))}
                    </div>
                  )}

                  {error && (
                    <div
                      style={{
                        marginTop: 14,
                        padding: "10px 14px",
                        borderRadius: 10,
                        backgroundColor: T.redBg,
                        border: `1px solid ${T.redB}`,
                        fontSize: "0.82rem",
                        color: "#dc2626",
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                      }}
                    >
                      <span>⚠️</span> {error}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                    <button
                      type="button"
                      onClick={() => {
                        setRegStep(1);
                        setError("");
                      }}
                      style={{
                        padding: "12px 20px",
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
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep2()) setRegStep(3);
                      }}
                      style={{
                        flex: 1,
                        padding: "12px",
                        borderRadius: 12,
                        border: "none",
                        background: "linear-gradient(135deg,#16a34a,#4ade80)",
                        color: "#fff",
                        fontSize: "0.9rem",
                        fontWeight: 800,
                        cursor: "pointer",
                        boxShadow: "0 4px 16px rgba(22,163,74,0.35)",
                        transition: "all 0.2s",
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.boxShadow =
                          "0 6px 20px rgba(22,163,74,0.45)";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow =
                          "0 4px 16px rgba(22,163,74,0.35)";
                      }}
                    >
                      Review & Confirm →
                    </button>
                  </div>
                </div>
              )}

              {/* ── STEP 3: CONFIRM ── */}
              {regStep === 3 && (
                <div style={{ animation: "fadeUp 0.3s ease" }}>
                  {/* Summary */}
                  <div
                    style={{
                      borderRadius: 16,
                      border: `1px solid ${T.border}`,
                      backgroundColor: T.white,
                      overflow: "hidden",
                      marginBottom: 16,
                      boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div
                      style={{
                        padding: "14px 18px",
                        background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                        borderBottom: `1px solid ${T.greenB}`,
                      }}
                    >
                      <p
                        style={{
                          margin: "0 0 2px",
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          color: T.green,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        ✦ Registration Summary
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.95rem",
                          fontWeight: 800,
                          color: T.ink,
                          fontFamily: "'Sora', sans-serif",
                        }}
                      >
                        {event.title}
                      </p>
                    </div>
                    {[
                      {
                        icon: "⚙️",
                        label: "Type",
                        value:
                          regType === "solo"
                            ? "🧍 Solo Participant"
                            : `👥 Team — ${teamName}`,
                      },
                      ...(regType === "solo"
                        ? [
                            { icon: "👤", label: "Name", value: solo.name },
                            {
                              icon: "🏫",
                              label: "College",
                              value: solo.college,
                            },
                            {
                              icon: "🎫",
                              label: "Roll No.",
                              value: solo.rollNo,
                            },
                            { icon: "✉️", label: "Email", value: solo.email },
                            {
                              icon: "📱",
                              label: "Phone",
                              value: `+91 ${solo.phone}`,
                            },
                          ]
                        : []),
                      {
                        icon: "💰",
                        label: "Entry Fee",
                        value:
                          event.fee > 0 ? formatCurrency(event.fee) : "🎉 Free",
                      },
                      {
                        icon: "📅",
                        label: "Date",
                        value: formatDate(event.startDate || event.date),
                      },
                      {
                        icon: "📍",
                        label: "Venue",
                        value: event.venue?.name || event.location || "TBA",
                      },
                    ].map((row, i, arr) => (
                      <div
                        key={row.label}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "11px 18px",
                          borderBottom:
                            i < arr.length - 1 ? "1px solid #f8fafc" : "none",
                        }}
                      >
                        <div
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 8,
                            backgroundColor: T.greenBg,
                            border: `1px solid ${T.greenB}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.8rem",
                            flexShrink: 0,
                          }}
                        >
                          {row.icon}
                        </div>
                        <div>
                          <p
                            style={{
                              margin: "0 0 1px",
                              fontSize: "0.6rem",
                              fontWeight: 700,
                              color: T.muted,
                              textTransform: "uppercase",
                              letterSpacing: "0.1em",
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            {row.label}
                          </p>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.85rem",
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

                  {/* Team members list */}
                  {regType === "team" && (
                    <div
                      style={{
                        borderRadius: 14,
                        border: `1px solid ${T.border}`,
                        overflow: "hidden",
                        marginBottom: 16,
                      }}
                    >
                      <div
                        style={{
                          padding: "10px 16px",
                          backgroundColor: "#f8fafc",
                          borderBottom: `1px solid ${T.border}`,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: "0.82rem",
                            fontWeight: 800,
                            color: T.ink,
                            fontFamily: "'Sora', sans-serif",
                          }}
                        >
                          👥 Team: {teamName}
                        </p>
                      </div>
                      {members.map((m, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "10px 16px",
                            borderBottom:
                              i < members.length - 1
                                ? "1px solid #f8fafc"
                                : "none",
                          }}
                        >
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: 7,
                              flexShrink: 0,
                              background:
                                i === 0
                                  ? "linear-gradient(135deg,#16a34a,#4ade80)"
                                  : "linear-gradient(135deg,#64748b,#475569)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.7rem",
                              fontWeight: 800,
                              color: "#fff",
                            }}
                          >
                            {i + 1}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "0.82rem",
                                fontWeight: 700,
                                color: T.ink,
                                display: "flex",
                                alignItems: "center",
                                gap: 6,
                              }}
                            >
                              {m.name}
                              {i === 0 && (
                                <span
                                  style={{
                                    fontSize: "0.56rem",
                                    padding: "2px 6px",
                                    borderRadius: 7,
                                    backgroundColor: T.green,
                                    color: "#fff",
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontWeight: 700,
                                  }}
                                >
                                  CAPTAIN
                                </span>
                              )}
                            </p>
                            <p
                              style={{
                                margin: "1px 0 0",
                                fontSize: "0.7rem",
                                color: T.muted,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {m.college} · {m.rollNo}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      padding: "11px 14px",
                      borderRadius: 10,
                      marginBottom: 14,
                      background: "linear-gradient(135deg,#fffbeb,#fef9c3)",
                      border: "1px solid #fde68a",
                      display: "flex",
                      gap: 8,
                    }}
                  >
                    <span style={{ flexShrink: 0 }}>💡</span>
                    <p
                      style={{
                        fontSize: "0.76rem",
                        color: "#92400e",
                        margin: 0,
                        lineHeight: 1.6,
                      }}
                    >
                      By registering you confirm all details are accurate and
                      agree to the event rules.
                      {event.fee > 0 && " Payment via Razorpay."}
                    </p>
                  </div>

                  {error && (
                    <div
                      style={{
                        padding: "10px 14px",
                        borderRadius: 10,
                        marginBottom: 12,
                        backgroundColor: T.redBg,
                        border: `1px solid ${T.redB}`,
                        fontSize: "0.82rem",
                        color: "#dc2626",
                        display: "flex",
                        gap: 7,
                      }}
                    >
                      <span>⚠️</span> {error}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      type="button"
                      onClick={() => {
                        setRegStep(2);
                        setError("");
                      }}
                      style={{
                        padding: "12px 20px",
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
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleRegister}
                      disabled={paying}
                      style={{
                        flex: 1,
                        padding: "13px",
                        borderRadius: 12,
                        border: "none",
                        background: paying
                          ? "#94a3b8"
                          : "linear-gradient(135deg,#16a34a,#4ade80)",
                        color: "#fff",
                        fontSize: "0.9rem",
                        fontWeight: 800,
                        cursor: paying ? "not-allowed" : "pointer",
                        boxShadow: paying
                          ? "none"
                          : "0 4px 16px rgba(22,163,74,0.35)",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                      onMouseOver={(e) => {
                        if (!paying) {
                          e.currentTarget.style.transform = "translateY(-1px)";
                          e.currentTarget.style.boxShadow =
                            "0 6px 20px rgba(22,163,74,0.45)";
                        }
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = paying
                          ? "none"
                          : "0 4px 16px rgba(22,163,74,0.35)";
                      }}
                    >
                      {paying ? (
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
                          Processing…
                        </>
                      ) : event.fee > 0 ? (
                        `💳 Pay ${formatCurrency(event.fee)} & Register`
                      ) : (
                        "✅ Confirm Registration"
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* ── STEP 4: SUCCESS ── */}
              {regStep === 4 && (
                <div
                  style={{
                    textAlign: "center",
                    padding: "16px 0 8px",
                    animation: "fadeUp 0.4s ease",
                  }}
                >
                  <div
                    style={{
                      fontSize: "4rem",
                      marginBottom: 16,
                      animation: "pop 0.5s ease",
                      display: "block",
                    }}
                  >
                    🎉
                  </div>
                  <h3
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: 900,
                      color: T.ink,
                      fontFamily: "'Sora', sans-serif",
                      margin: "0 0 10px",
                    }}
                  >
                    You're registered!
                  </h3>
                  <p
                    style={{
                      color: T.slate,
                      fontSize: "0.875rem",
                      lineHeight: 1.7,
                      maxWidth: 340,
                      margin: "0 auto 24px",
                    }}
                  >
                    Your spot is confirmed for <strong>{event.title}</strong>. A
                    confirmation has been sent to your email.
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: 10,
                      justifyContent: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        closeModal();
                        navigate("/my-registrations");
                      }}
                      style={{
                        padding: "11px 24px",
                        borderRadius: 12,
                        border: "none",
                        background: "linear-gradient(135deg,#16a34a,#4ade80)",
                        color: "#fff",
                        fontSize: "0.875rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        boxShadow: "0 4px 14px rgba(22,163,74,0.35)",
                      }}
                    >
                      My Registrations →
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      style={{
                        padding: "11px 24px",
                        borderRadius: 12,
                        border: `1.5px solid ${T.border}`,
                        backgroundColor: "#f8fafc",
                        color: T.slate,
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
