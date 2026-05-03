import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { getEventById } from "../../services/eventService.js";
import { createOrder, verifyPayment } from "../../services/paymentService.js";
import { registerForEvent } from "../../services/registrationService.js";
import { formatDate, formatCurrency, getError } from "../../utils/helpers.js";

const T = {
  green: "#16a34a",
  greenL: "#4ade80",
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
  rollNumber: "",
  email: "",
  phone: "",
};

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

function PhoneInput({ value, onChange }) {
  const [f, setF] = useState(false);
  return (
    <div style={{ position: "relative", display: "flex" }}>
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
    </div>
  );
}

function MemberCard({ member, index, onChange, onRemove, canRemove, isFirst }) {
  const [open, setOpen] = useState(true);
  const labels = [
    "Captain",
    "Player 2",
    "Player 3",
    "Player 4",
    "Player 5",
    "Player 6",
    "Player 7",
    "Player 8",
    "Player 9",
    "Player 10",
    "Player 11",
  ];

  return (
    <div
      style={{
        borderRadius: 16,
        border: `1.5px solid ${isFirst ? T.greenB : T.border}`,
        backgroundColor: isFirst ? T.greenBg : T.white,
        overflow: "hidden",
        transition: "all 0.2s",
        boxShadow: isFirst
          ? "0 4px 16px rgba(22,163,74,0.1)"
          : "0 1px 6px rgba(0,0,0,0.04)",
      }}
    >
      {/* Member header */}
      <div
        style={{
          padding: "13px 18px",
          background: isFirst
            ? "linear-gradient(135deg,#f0fdf4,#dcfce7)"
            : "linear-gradient(135deg,#f8fafc,#f1f5f9)",
          borderBottom: `1px solid ${isFirst ? T.greenB : T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
        }}
        onClick={() => setOpen(!open)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              flexShrink: 0,
              background: isFirst
                ? "linear-gradient(135deg,#16a34a,#4ade80)"
                : "linear-gradient(135deg,#64748b,#475569)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
              fontWeight: 800,
              color: "#fff",
              boxShadow: isFirst
                ? "0 3px 10px rgba(22,163,74,0.3)"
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
                fontFamily: "'Sora', sans-serif",
              }}
            >
              {labels[index] || `Player ${index + 1}`}
              {isFirst && (
                <span
                  style={{
                    marginLeft: 8,
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 10,
                    backgroundColor: T.green,
                    color: "#fff",
                    fontFamily: "'JetBrains Mono', monospace",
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
                  fontSize: "0.72rem",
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
                width: 28,
                height: 28,
                borderRadius: 8,
                border: "none",
                backgroundColor: T.redBg,
                color: T.red,
                cursor: "pointer",
                fontSize: "0.75rem",
                transition: "all 0.15s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
          <span
            style={{
              color: T.muted,
              fontSize: "0.7rem",
              transition: "transform 0.2s",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              display: "block",
            }}
          >
            ▾
          </span>
        </div>
      </div>

      {/* Member fields */}
      {open && (
        <div
          style={{
            padding: "18px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
          className="member-grid"
        >
          <div style={{ gridColumn: "1 / -1" }}>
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
              value={member.rollNumber}
              onChange={(e) => onChange("rollNumber", e.target.value)}
            />
          </div>
          <div>
            <Label required>Email Address</Label>
            <Input
              icon="✉️"
              type="email"
              placeholder="college@email.com"
              value={member.email}
              onChange={(e) => onChange("email", e.target.value)}
            />
          </div>
          <div>
            <Label required>Phone Number</Label>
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

export default function EventRegistration() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regType, setRegType] = useState("solo"); // 'solo' | 'team'
  const [step, setStep] = useState(1); // 1=type, 2=details, 3=confirm
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPaymentDashboard, setShowPaymentDashboard] = useState(false);
  const [razorpayOptions, setRazorpayOptions] = useState(null);

  // Solo form
  const [solo, setSolo] = useState({
    college: "",
    rollNumber: "",
    email: user?.email || "",
    phone: "",
  });

  // Team form
  const [teamName, setTeamName] = useState("");
  const [members, setMembers] = useState([
    { ...EMPTY_MEMBER },
    { ...EMPTY_MEMBER },
  ]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Dynamically load Razorpay script
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    getEventById(id)
      .then((res) => setEvent(res.data?.event || res.data))
      .catch(() => setError("Event not found."))
      .finally(() => setLoading(false));

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [id, user, navigate]);

  const updateMember = (i, key, val) => {
    setMembers((prev) =>
      prev.map((m, j) => (j === i ? { ...m, [key]: val } : m)),
    );
  };

  const addMember = () => {
    const max = event?.teamSettings?.maxMembers || 11;
    if (members.length >= max) return;
    setMembers((prev) => [...prev, { ...EMPTY_MEMBER }]);
  };

  const removeMember = (i) => {
    if (members.length <= (event?.teamSettings?.minMembers || 2)) return;
    setMembers((prev) => prev.filter((_, j) => j !== i));
  };

  const validateStep2 = () => {
    setError("");
    if (regType === "solo") {
      if (!solo.college.trim())
        return setError("Please enter your college name.") || false;
      if (!solo.rollNumber.trim())
        return setError("Please enter your roll number.") || false;
      if (!solo.email.trim())
        return setError("Please enter your email.") || false;
      if (!/^\d{10}$/.test(solo.phone))
        return setError("Please enter a valid 10-digit phone number.") || false;
    } else {
      if (!teamName.trim())
        return setError("Please enter a team name.") || false;
      const minM = event?.teamSettings?.minMembers || 2;
      if (members.length < minM)
        return setError(`Minimum ${minM} team members required.`) || false;
      for (let i = 0; i < members.length; i++) {
        const m = members[i];
        if (!m.name.trim())
          return setError(`Member ${i + 1}: Name is required.`) || false;
        if (!m.college.trim())
          return setError(`Member ${i + 1}: College is required.`) || false;
        if (!m.rollNumber.trim())
          return setError(`Member ${i + 1}: Roll number is required.`) || false;
        if (!m.email.trim())
          return setError(`Member ${i + 1}: Email is required.`) || false;
        if (!/^\d{10}$/.test(m.phone))
          return (
            setError(`Member ${i + 1}: Valid phone number required.`) || false
          );
      }
    }
    return true;
  };

  const handleRegister = async () => {
    setPaying(true);
    setError("");
    try {
      const payload = {
        eventId: id,
        registrationType: regType,
        ...(regType === "solo"
          ? { participantInfo: solo }
          : { teamName, teamMembers: members }),
      };

      if (event?.registrationFee > 0) {
        // Step 1: Create registration first (status: confirmed, paymentStatus: pending)
        const regRes = await registerForEvent({ ...payload });
        const regId = regRes.data.registration._id;

        // Step 2: Create Razorpay order using registration ID
        const orderRes = await createOrder({ registrationId: regId });
        const { order, keyId, prefill } = orderRes.data;
        const { orderId, amount, currency } = order;

        const options = {
          key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
          amount,
          currency,
          name: "CampusConnect",
          description: event.title,
          order_id: orderId,
          handler: async (response) => {
            try {
              // Step 3: Verify payment (backend will link to registration)
              await verifyPayment({ ...response });
              setShowPaymentDashboard(false);
              setSuccess(true);
              setStep(3);
            } catch {
              setError("Payment verification failed. Contact support.");
            }
          },
          prefill: prefill || { name: user?.name, email: user?.email },
          theme: { color: "#16a34a" },
        };
        setRazorpayOptions(options);
        setShowPaymentDashboard(true);
      } else {
        await registerForEvent({ ...payload });
        setSuccess(true);
        setStep(3);
      }
    } catch (err) {
      setError(getError(err));
    } finally {
      setPaying(false);
    }
  };

  const startPayment = (method) => {
    if (!window.Razorpay) {
      setError("Payment gateway is still loading. Please try again in a moment.");
      return;
    }
    if (!razorpayOptions) return;
    const rzp = new window.Razorpay(razorpayOptions);
    rzp.open();
  };


  const PaymentDashboard = () => {
    if (!showPaymentDashboard) return null;

    return (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(15, 23, 42, 0.7)",
          backdropFilter: "blur(8px)",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
          animation: "fadeUp 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: 500,
            width: "100%",
            backgroundColor: "#fff",
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "24px 30px",
              background: "linear-gradient(135deg, #10b981, #059669)",
              color: "#fff",
              position: "relative",
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "1.25rem",
                fontWeight: 900,
                fontFamily: "'Sora', sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Secure Checkout
            </h2>
            <p style={{ margin: "4px 0 0", fontSize: "0.85rem", opacity: 0.9 }}>
              Order ID: {razorpayOptions?.order_id}
            </p>
            <button
              onClick={() => setShowPaymentDashboard(false)}
              style={{
                position: "absolute",
                top: 24,
                right: 24,
                background: "rgba(255,255,255,0.2)",
                border: "none",
                color: "#fff",
                width: 32,
                height: 32,
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "1.2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ padding: 30 }}>
            {/* Price Summary */}
            <div
              style={{
                backgroundColor: "#f8fafc",
                borderRadius: 16,
                padding: "16px 20px",
                marginBottom: 24,
                border: "1.5px solid #e2e8f0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    margin: "0 0 2px",
                  }}
                >
                  Amount to Pay
                </p>
                <p
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 900,
                    color: "#0f172a",
                    margin: 0,
                    fontFamily: "'Sora', sans-serif",
                  }}
                >
                  {formatCurrency(razorpayOptions?.amount / 100)}
                </p>
              </div>
              <div style={{ textAlign: "right" }}>
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 20,
                    backgroundColor: "#dcfce7",
                    color: "#16a34a",
                    fontSize: "0.65rem",
                    fontWeight: 800,
                  }}
                >
                  SECURE SSL
                </span>
              </div>
            </div>

            <p
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#475569",
                marginBottom: 12,
              }}
            >
              Select Payment Method
            </p>

            {/* Methods */}
            <div style={{ display: "grid", gap: 12 }}>
              {[
                { id: "upi", icon: "📱", label: "UPI / QR Code", desc: "Google Pay, PhonePe, Paytm" },
                { id: "card", icon: "💳", label: "Cards", desc: "Visa, Mastercard, RuPay" },
                { id: "netbanking", icon: "🏦", label: "Netbanking", desc: "All major Indian banks" }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => startPayment(m.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "16px",
                    borderRadius: 16,
                    border: "1.5px solid #e2e8f0",
                    backgroundColor: "#fff",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = "#10b981";
                    e.currentTarget.style.backgroundColor = "#f0fdf4";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = "#e2e8f0";
                    e.currentTarget.style.backgroundColor = "#fff";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: "#f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.25rem",
                    }}
                  >
                    {m.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontWeight: 700, color: "#0f172a", fontSize: "0.95rem" }}>
                      {m.label}
                    </p>
                    <p style={{ margin: "2px 0 0", fontSize: "0.75rem", color: "#64748b" }}>
                      {m.desc}
                    </p>
                  </div>
                  <span style={{ fontSize: "1.2rem", color: "#cbd5e1" }}>→</span>
                </button>
              ))}
            </div>

            <div
              style={{
                marginTop: 24,
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: "0.7rem", color: "#94a3b8", fontWeight: 600 }}>
                Powered by
              </span>
              <span style={{ fontWeight: 800, color: '#2563eb', fontSize: '0.9rem', fontStyle: 'italic' }}>Razorpay</span>
            </div>
          </div>
        </div>
      </div>
    );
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
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `3px solid ${T.green}`,
            borderTopColor: "transparent",
            animation: "spin 0.8s linear infinite",
          }}
        />
      </div>
    );

  if (!event)
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p style={{ color: T.red }}>Event not found.</p>
      </div>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#f0fdf4 0%,#f8fafc 50%,#f0f9ff 100%)",
        fontFamily: "'DM Sans', sans-serif",
        paddingBottom: 60,
      }}
    >
      <PaymentDashboard />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes spin   { to{transform:rotate(360deg)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pop    { 0%{transform:scale(0.8)} 60%{transform:scale(1.1)} 100%{transform:scale(1)} }
        @media(max-width:600px){ .member-grid{grid-template-columns:1fr!important} }
      `}</style>

      {/* ── TOP BAR ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${T.border}`,
          boxShadow: "0 1px 16px rgba(0,0,0,0.05)",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "0 24px",
            height: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              type="button"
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
                  fontSize: "0.9rem",
                  fontWeight: 800,
                  color: T.ink,
                  fontFamily: "'Sora',sans-serif",
                  margin: 0,
                  lineHeight: 1.1,
                }}
              >
                Event Registration
              </h1>
              <p
                style={{
                  fontSize: "0.7rem",
                  color: T.muted,
                  margin: "2px 0 0",
                }}
              >
                {event.title}
              </p>
            </div>
          </div>
          {/* Step indicators */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {["Type", "Details", "Confirm"].map((s, i) => {
              const done = step > i + 1,
                active = step === i + 1;
              return (
                <React.Fragment key={s}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      opacity: done || active ? 1 : 0.35,
                    }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        backgroundColor: done
                          ? T.green
                          : active
                            ? T.ink
                            : T.border,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.55rem",
                        fontWeight: 800,
                        color: "#fff",
                        transition: "all 0.2s",
                      }}
                    >
                      {done ? "✓" : i + 1}
                    </div>
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        color: active ? T.ink : T.muted,
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {s}
                    </span>
                  </div>
                  {i < 2 && (
                    <div
                      style={{
                        width: 20,
                        height: 1.5,
                        backgroundColor: step > i + 1 ? T.green : T.border,
                        borderRadius: 2,
                      }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
        {/* Progress */}
        <div style={{ height: 3, backgroundColor: "#f1f5f9" }}>
          <div
            style={{
              height: "100%",
              borderRadius: "0 3px 3px 0",
              width: `${(step / 3) * 100}%`,
              background: "linear-gradient(90deg,#16a34a,#4ade80)",
              transition: "width 0.4s ease",
            }}
          />
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 24px" }}>
        {/* ── EVENT SUMMARY CARD ── */}
        <div
          style={{
            borderRadius: 18,
            overflow: "hidden",
            marginBottom: 24,
            border: `1px solid ${T.border}`,
            boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
          }}
        >
          {event.image && (
            <div style={{ height: 120, overflow: "hidden" }}>
              <img
                src={event.image}
                alt={event.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          )}
          <div
            style={{
              padding: "16px 20px",
              background: event.image
                ? T.white
                : "linear-gradient(135deg,#f0fdf4,#dcfce7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <p
                style={{
                  margin: "0 0 4px",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  color: T.green,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                📋 Registering for
              </p>
              <h2
                style={{
                  margin: 0,
                  fontSize: "1.05rem",
                  fontWeight: 800,
                  color: T.ink,
                  fontFamily: "'Sora',sans-serif",
                }}
              >
                {event.title}
              </h2>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  backgroundColor: event.registrationFee > 0 ? T.ink : T.greenBg,
                  border: `1px solid ${event.registrationFee > 0 ? T.ink : T.greenB}`,
                }}
              >
                <span
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    color: event.registrationFee > 0 ? "#fff" : T.green,
                    fontFamily: "'Sora',sans-serif",
                  }}
                >
                  {event.registrationFee > 0 ? formatCurrency(event.registrationFee) : "🎉 Free"}
                </span>
              </div>
              {event.startDate && (
                <div
                  style={{
                    padding: "6px 14px",
                    borderRadius: 20,
                    backgroundColor: "#f8fafc",
                    border: `1px solid ${T.border}`,
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: T.slate,
                    }}
                  >
                    📅 {formatDate(event.startDate)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── SUCCESS STATE ── */}
        {success && (
          <div
            style={{
              textAlign: "center",
              padding: "48px 32px",
              backgroundColor: T.white,
              borderRadius: 24,
              border: `1px solid ${T.greenB}`,
              boxShadow: "0 8px 40px rgba(22,163,74,0.12)",
              animation: "fadeUp 0.5s ease",
            }}
          >
            <div
              style={{
                fontSize: "4rem",
                marginBottom: 16,
                animation: "pop 0.5s ease",
              }}
            >
              🎉
            </div>
            <h2
              style={{
                fontSize: "1.5rem",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora',sans-serif",
                margin: "0 0 12px",
              }}
            >
              You're registered!
            </h2>
            <p
              style={{
                color: T.slate,
                fontSize: "0.9rem",
                lineHeight: 1.7,
                maxWidth: 380,
                margin: "0 auto 28px",
              }}
            >
              Your spot is confirmed for <strong>{event.title}</strong>. A
              confirmation has been sent to your email.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                onClick={() => navigate("/my-registrations")}
                style={{
                  padding: "12px 28px",
                  borderRadius: 12,
                  border: "none",
                  background: "linear-gradient(135deg,#16a34a,#4ade80)",
                  color: "#fff",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(22,163,74,0.35)",
                }}
              >
                My Registrations →
              </button>
              <button
                type="button"
                onClick={() => navigate("/home")}
                style={{
                  padding: "12px 28px",
                  borderRadius: 12,
                  border: `1.5px solid ${T.border}`,
                  backgroundColor: "#f8fafc",
                  color: T.slate,
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Browse More Events
              </button>
            </div>
          </div>
        )}

        {!success && (
          <>
            {/* ── STEP 1: REGISTRATION TYPE ── */}
            {step === 1 && (
              <div style={{ animation: "fadeUp 0.35s ease" }}>
                <div style={{ marginBottom: 24 }}>
                  <p
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: T.green,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontFamily: "'JetBrains Mono', monospace",
                      margin: "0 0 8px",
                    }}
                  >
                    Step 1 of 3
                  </p>
                  <h2
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                      margin: "0 0 6px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    How are you participating?
                  </h2>
                  <p
                    style={{
                      color: T.slate,
                      fontSize: "0.875rem",
                      margin: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    Choose whether you're competing alone or as part of a team.
                  </p>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    marginBottom: 28,
                  }}
                >
                  {[
                    {
                      v: "solo",
                      e: "🧍",
                      h: "Solo",
                      sub: "Individual",
                      d: "You compete on your own. Your performance, your glory.",
                      color: "#16a34a",
                      g: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                      bc: T.greenB,
                    },
                    {
                      v: "team",
                      e: "👥",
                      h: "Team",
                      sub: "Group",
                      d: "Form a team and compete together towards a shared win.",
                      color: "#2563eb",
                      g: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                      bc: "#bfdbfe",
                    },
                  ].map((opt) => {
                    const on = regType === opt.v;
                    return (
                      <button
                        key={opt.v}
                        type="button"
                        onClick={() => setRegType(opt.v)}
                        style={{
                          padding: "24px 20px",
                          borderRadius: 20,
                          cursor: "pointer",
                          textAlign: "left",
                          border: `2px solid ${on ? opt.color : T.border}`,
                          background: on ? opt.g : "#f8fafc",
                          transition: "all 0.3s cubic-bezier(0.34,1.2,0.64,1)",
                          boxShadow: on ? `0 8px 28px ${opt.color}20` : "none",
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
                              backgroundColor: opt.color,
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.6rem",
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
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            marginBottom: 8,
                          }}
                        >
                          <span
                            style={{
                              fontSize: "1.1rem",
                              fontWeight: 900,
                              fontFamily: "'Sora',sans-serif",
                              color: on ? opt.color : T.ink,
                            }}
                          >
                            {opt.h}
                          </span>
                          <span
                            style={{
                              fontSize: "0.62rem",
                              fontWeight: 700,
                              padding: "2px 8px",
                              borderRadius: 10,
                              backgroundColor: on ? opt.color : T.border,
                              color: on ? "#fff" : T.muted,
                              fontFamily: "'JetBrains Mono', monospace",
                            }}
                          >
                            {opt.sub}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: "0.8rem",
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

                {/* Team size note */}
                {regType === "team" && event.teamSettings && (
                  <div
                    style={{
                      padding: "13px 18px",
                      borderRadius: 12,
                      background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
                      border: "1px solid #bfdbfe",
                      marginBottom: 20,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span>ℹ️</span>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "#1d4ed8",
                        fontWeight: 600,
                        margin: 0,
                      }}
                    >
                      This event requires{" "}
                      <strong>{event.teamSettings.minMembers}</strong> to{" "}
                      <strong>{event.teamSettings.maxMembers}</strong> team
                      members.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStep(2)}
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
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 4px 20px rgba(22,163,74,0.35)",
                    transition: "all 0.2s",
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
                  Continue with {regType === "solo" ? "Solo" : "Team"}{" "}
                  Registration →
                </button>
              </div>
            )}

            {/* ── STEP 2: DETAILS ── */}
            {step === 2 && (
              <div style={{ animation: "fadeUp 0.35s ease" }}>
                <div style={{ marginBottom: 24 }}>
                  <p
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: T.green,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontFamily: "'JetBrains Mono', monospace",
                      margin: "0 0 8px",
                    }}
                  >
                    Step 2 of 3
                  </p>
                  <h2
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                      margin: "0 0 6px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {regType === "solo"
                      ? "Your Participant Info"
                      : "Team Details"}
                  </h2>
                  <p
                    style={{
                      color: T.slate,
                      fontSize: "0.875rem",
                      margin: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    {regType === "solo"
                      ? "Fill in your details exactly as on your college ID card."
                      : "Enter details for each team member. The first member is the team captain."}
                  </p>
                </div>

                {/* Registration type badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 14px",
                    borderRadius: 20,
                    marginBottom: 22,
                    backgroundColor: regType === "solo" ? T.greenBg : "#eff6ff",
                    border: `1px solid ${regType === "solo" ? T.greenB : "#bfdbfe"}`,
                  }}
                >
                  <span>{regType === "solo" ? "🧍" : "👥"}</span>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: regType === "solo" ? T.green : "#2563eb",
                      fontFamily: "'JetBrains Mono', monospace",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {regType === "solo"
                      ? "Solo Registration"
                      : "Team Registration"}
                  </span>
                </div>

                {/* SOLO FORM */}
                {regType === "solo" && (
                  <div
                    style={{
                      backgroundColor: T.white,
                      borderRadius: 20,
                      border: `1px solid ${T.border}`,
                      boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        padding: "16px 22px",
                        background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                        borderBottom: `1px solid ${T.greenB}`,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: "linear-gradient(135deg,#16a34a,#4ade80)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1rem",
                          boxShadow: "0 3px 10px rgba(22,163,74,0.3)",
                        }}
                      >
                        🧍
                      </div>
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
                          Participant Information
                        </p>
                        <p
                          style={{
                            margin: "2px 0 0",
                            fontSize: "0.7rem",
                            color: T.slate,
                          }}
                        >
                          Your details as on your college ID
                        </p>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "22px",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 16,
                      }}
                      className="member-grid"
                    >
                      <div style={{ gridColumn: "1/-1" }}>
                        <Label required>Full Name</Label>
                        <Input
                          icon="👤"
                          placeholder="Name as on college ID"
                          value={user?.name || ""}
                          style={{ backgroundColor: "#f1f5f9", color: T.muted }}
                          readOnly
                        />
                        <p
                          style={{
                            fontSize: "0.68rem",
                            color: T.muted,
                            marginTop: 4,
                            fontStyle: "italic",
                          }}
                        >
                          Auto-filled from your account
                        </p>
                      </div>
                      <div>
                        <Label required>College / Institution</Label>
                        <Input
                          icon="🏫"
                          placeholder="Your college name"
                          value={solo.college}
                          onChange={(e) =>
                            setSolo((p) => ({ ...p, college: e.target.value }))
                          }
                        />
                      </div>
                      <div>
                        <Label required>Roll Number</Label>
                        <Input
                          icon="🎫"
                          placeholder="e.g. 22BCS101"
                          value={solo.rollNumber}
                          onChange={(e) =>
                            setSolo((p) => ({ ...p, rollNumber: e.target.value }))
                          }
                        />
                      </div>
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
                      <div>
                        <Label required>Phone Number</Label>
                        <PhoneInput
                          value={solo.phone}
                          onChange={(v) => setSolo((p) => ({ ...p, phone: v }))}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TEAM FORM */}
                {regType === "team" && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    }}
                  >
                    {/* Team name */}
                    <div
                      style={{
                        backgroundColor: T.white,
                        borderRadius: 18,
                        border: `1px solid ${T.border}`,
                        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                        padding: "20px 22px",
                      }}
                    >
                      <Label
                        required
                        hint="Choose a unique, memorable team name"
                      >
                        Team Name
                      </Label>
                      <div style={{ position: "relative" }}>
                        <span
                          style={{
                            position: "absolute",
                            left: 14,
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
                            padding: "13px 16px 13px 42px",
                            borderRadius: 12,
                            outline: "none",
                            fontSize: "1rem",
                            fontWeight: 700,
                            fontFamily: "'Sora',sans-serif",
                            color: T.ink,
                            backgroundColor: "#f8fafc",
                            border: `1.5px solid ${T.border}`,
                            transition: "all 0.2s",
                            boxSizing: "border-box",
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = T.green;
                            e.target.style.boxShadow = `0 0 0 4px rgba(22,163,74,0.1)`;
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

                    {/* Members */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 4,
                      }}
                    >
                      <div>
                        <p
                          style={{
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            color: T.muted,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            fontFamily: "'JetBrains Mono', monospace",
                            margin: "0 0 3px",
                          }}
                        >
                          Team Members
                        </p>
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: T.slate,
                            margin: 0,
                            fontWeight: 500,
                          }}
                        >
                          {members.length} member
                          {members.length !== 1 ? "s" : ""} added
                          {event.teamSettings &&
                            ` · Min ${event.teamSettings.minMembers}, Max ${event.teamSettings.maxMembers}`}
                        </p>
                      </div>
                      {members.length <
                        (event.teamSettings?.maxMembers || 11) && (
                        <button
                          type="button"
                          onClick={addMember}
                          style={{
                            padding: "8px 16px",
                            borderRadius: 10,
                            border: `1.5px solid ${T.greenB}`,
                            backgroundColor: T.greenBg,
                            color: T.green,
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            fontFamily: "'DM Sans', sans-serif",
                            transition: "all 0.2s",
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                          }}
                          onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = "#dcfce7";
                            e.currentTarget.style.transform =
                              "translateY(-1px)";
                          }}
                          onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = T.greenBg;
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          <span style={{ fontSize: "1rem" }}>+</span> Add Member
                        </button>
                      )}
                    </div>

                    {members.map((m, i) => (
                      <MemberCard
                        key={i}
                        member={m}
                        index={i}
                        isFirst={i === 0}
                        canRemove={
                          i > 0 &&
                          members.length > (event.teamSettings?.minMembers || 2)
                        }
                        onChange={(key, val) => updateMember(i, key, val)}
                        onRemove={() => removeMember(i)}
                      />
                    ))}
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div
                    style={{
                      marginTop: 16,
                      padding: "11px 16px",
                      borderRadius: 10,
                      backgroundColor: T.redBg,
                      border: `1px solid ${T.redB}`,
                      fontSize: "0.83rem",
                      color: "#dc2626",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span>⚠️</span> {error}
                  </div>
                )}

                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setError("");
                    }}
                    style={{
                      padding: "13px 24px",
                      borderRadius: 12,
                      border: `1.5px solid ${T.border}`,
                      backgroundColor: "#f8fafc",
                      color: T.slate,
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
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
                      if (validateStep2()) setStep(3);
                    }}
                    style={{
                      flex: 1,
                      padding: "13px 24px",
                      borderRadius: 12,
                      border: "none",
                      background: "linear-gradient(135deg,#16a34a,#4ade80)",
                      color: "#fff",
                      fontSize: "0.95rem",
                      fontWeight: 800,
                      cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      boxShadow: "0 4px 20px rgba(22,163,74,0.35)",
                      transition: "all 0.2s",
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
                    Review & Confirm →
                  </button>
                </div>
              </div>
            )}

            {/* ── STEP 3: CONFIRM ── */}
            {step === 3 && (
              <div style={{ animation: "fadeUp 0.35s ease" }}>
                <div style={{ marginBottom: 24 }}>
                  <p
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: T.green,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      fontFamily: "'JetBrains Mono', monospace",
                      margin: "0 0 8px",
                    }}
                  >
                    Step 3 of 3
                  </p>
                  <h2
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 900,
                      color: T.ink,
                      fontFamily: "'Sora',sans-serif",
                      margin: "0 0 6px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Confirm & Register
                  </h2>
                  <p
                    style={{
                      color: T.slate,
                      fontSize: "0.875rem",
                      margin: 0,
                      lineHeight: 1.6,
                    }}
                  >
                    Review your registration details before confirming.
                  </p>
                </div>

                {/* Summary card */}
                <div
                  style={{
                    backgroundColor: T.white,
                    borderRadius: 20,
                    border: `1px solid ${T.border}`,
                    boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                    overflow: "hidden",
                    marginBottom: 20,
                  }}
                >
                  {/* Header */}
                  <div
                    style={{
                      padding: "16px 22px",
                      background: "linear-gradient(135deg,#f0fdf4,#dcfce7)",
                      borderBottom: `1px solid ${T.greenB}`,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        color: T.green,
                        margin: "0 0 4px",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      ✦ Registration Summary
                    </p>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: "1rem",
                        fontWeight: 800,
                        color: T.ink,
                        fontFamily: "'Sora',sans-serif",
                      }}
                    >
                      {event.title}
                    </h3>
                  </div>

                  {/* Details */}
                  <div style={{ padding: "6px 0" }}>
                    {[
                      {
                        icon: "⚙️",
                        label: "Registration Type",
                        value:
                          regType === "solo"
                            ? "🧍 Solo Participant"
                            : `👥 Team — ${teamName}`,
                      },
                      ...(regType === "team"
                        ? [
                            {
                              icon: "👥",
                              label: "Team Size",
                              value: `${members.length} member${members.length !== 1 ? "s" : ""}`,
                            },
                          ]
                        : []),
                      {
                        icon: "💰",
                        label: "Entry Fee",
                        value:
                          event.registrationFee > 0
                            ? formatCurrency(event.registrationFee)
                            : "🎉 Free Event",
                      },
                      {
                        icon: "📅",
                        label: "Event Date",
                        value: formatDate(event.startDate),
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
                          padding: "12px 22px",
                          borderBottom:
                            i < arr.length - 1 ? `1px solid #f8fafc` : "none",
                        }}
                      >
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 9,
                            flexShrink: 0,
                            backgroundColor: T.greenBg,
                            border: `1px solid ${T.greenB}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.85rem",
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
                </div>

                {/* Team member summary */}
                {regType === "team" && (
                  <div
                    style={{
                      backgroundColor: T.white,
                      borderRadius: 18,
                      border: `1px solid ${T.border}`,
                      boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                      overflow: "hidden",
                      marginBottom: 20,
                    }}
                  >
                    <div
                      style={{
                        padding: "12px 20px",
                        background: "linear-gradient(135deg,#f8fafc,#f1f5f9)",
                        borderBottom: `1px solid ${T.border}`,
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.82rem",
                          fontWeight: 800,
                          color: T.ink,
                          fontFamily: "'Sora',sans-serif",
                        }}
                      >
                        👥 Team Members ({members.length})
                      </p>
                    </div>
                    {members.map((m, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "11px 20px",
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          borderBottom:
                            i < members.length - 1
                              ? `1px solid #f8fafc`
                              : "none",
                        }}
                      >
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            flexShrink: 0,
                            background:
                              i === 0
                                ? "linear-gradient(135deg,#16a34a,#4ade80)"
                                : "linear-gradient(135deg,#64748b,#475569)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.72rem",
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
                              fontSize: "0.85rem",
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
                                  fontSize: "0.58rem",
                                  padding: "2px 7px",
                                  borderRadius: 8,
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
                              margin: "2px 0 0",
                              fontSize: "0.72rem",
                              color: T.muted,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {m.college} · {m.rollNumber}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Terms note */}
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    marginBottom: 20,
                    background: "linear-gradient(135deg,#fffbeb,#fef9c3)",
                    border: "1px solid #fde68a",
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ flexShrink: 0, fontSize: "1rem" }}>💡</span>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      color: "#92400e",
                      lineHeight: 1.65,
                      margin: 0,
                    }}
                  >
                    By registering, you confirm that all details are accurate
                    and agree to the event rules.
                    {event.registrationFee > 0 &&
                      " Payment will be processed securely via Razorpay."}
                  </p>
                </div>

                {error && (
                  <div
                    style={{
                      padding: "11px 16px",
                      borderRadius: 10,
                      marginBottom: 16,
                      backgroundColor: T.redBg,
                      border: `1px solid ${T.redB}`,
                      fontSize: "0.83rem",
                      color: "#dc2626",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span>⚠️</span> {error}
                  </div>
                )}

                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(2);
                      setError("");
                    }}
                    style={{
                      padding: "13px 24px",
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
                      padding: "14px 24px",
                      borderRadius: 12,
                      border: "none",
                      background: paying
                        ? "#94a3b8"
                        : "linear-gradient(135deg,#16a34a,#4ade80)",
                      color: "#fff",
                      fontSize: "0.95rem",
                      fontWeight: 800,
                      cursor: paying ? "not-allowed" : "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                      boxShadow: paying
                        ? "none"
                        : "0 4px 20px rgba(22,163,74,0.35)",
                      transition: "all 0.2s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                    onMouseOver={(e) => {
                      if (!paying) {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow =
                          "0 8px 28px rgba(22,163,74,0.45)";
                      }
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = paying
                        ? "none"
                        : "0 4px 20px rgba(22,163,74,0.35)";
                    }}
                  >
                    {paying ? (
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
                        Processing…
                      </>
                    ) : event.registrationFee > 0 ? (
                      `💳 Pay ${formatCurrency(event.registrationFee)} & Register`
                    ) : (
                      "✅ Confirm Registration"
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
