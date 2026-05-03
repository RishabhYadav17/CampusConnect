import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { getError } from "../../utils/helpers.js";
import axiosInstance from "../../utils/axiosInstance.js";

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

function Label({ children, required }) {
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
    </div>
  );
}

function Field({ label, required, locked, children, hint }) {
  return (
    <div>
      {label && <Label required={required}>{label}</Label>}
      {hint && (
        <p
          style={{
            fontSize: "0.7rem",
            color: T.muted,
            marginBottom: 7,
            marginTop: -4,
            fontStyle: "italic",
          }}
        >
          {hint}
        </p>
      )}
      {children}
      {locked && (
        <p
          style={{
            fontSize: "0.68rem",
            color: T.muted,
            margin: "5px 0 0",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span>🔒</span> This field cannot be changed
        </p>
      )}
    </div>
  );
}

function TextInput({ locked, ...p }) {
  const [f, setF] = useState(false);
  return (
    <input
      {...p}
      readOnly={locked}
      onFocus={(e) => {
        if (!locked) setF(true);
      }}
      onBlur={() => setF(false)}
      style={{
        width: "100%",
        padding: "12px 16px",
        borderRadius: 12,
        outline: "none",
        fontSize: "0.9rem",
        fontFamily: "'DM Sans',sans-serif",
        color: locked ? T.muted : T.ink,
        backgroundColor: locked ? "#f1f5f9" : f ? T.white : "#f8fafc",
        border: `1.5px solid ${locked ? T.border : f ? T.green : T.border}`,
        boxShadow: f && !locked ? "0 0 0 3px rgba(22,163,74,0.1)" : "none",
        transition: "all 0.2s",
        boxSizing: "border-box",
        cursor: locked ? "not-allowed" : "text",
        ...p.style,
      }}
    />
  );
}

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
          width: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.72rem",
          fontWeight: 700,
          color: T.slate,
          fontFamily: "'JetBrains Mono',monospace",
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
          padding: "12px 14px 12px 60px",
          borderRadius: 12,
          outline: "none",
          fontSize: "0.9rem",
          fontFamily: "'DM Sans',sans-serif",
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

function Card({ icon, title, subtitle, gradient, children }) {
  return (
    <div
      style={{
        backgroundColor: T.white,
        borderRadius: 20,
        border: `1px solid ${T.border}`,
        overflow: "hidden",
        boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          padding: "18px 24px",
          background: gradient || "linear-gradient(135deg,#f8fafc,#f1f5f9)",
          borderBottom: `1px solid ${T.border}`,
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
            background: "linear-gradient(135deg,#16a34a,#4ade80)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.1rem",
            flexShrink: 0,
            boxShadow: "0 3px 10px rgba(22,163,74,0.25)",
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
              fontFamily: "'Sora',sans-serif",
            }}
          >
            {title}
          </p>
          {subtitle && (
            <p
              style={{ margin: "2px 0 0", fontSize: "0.72rem", color: T.muted }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div style={{ padding: 24 }}>{children}</div>
    </div>
  );
}

function Alert({ type, message }) {
  if (!message) return null;
  const styles = {
    success: { bg: "#f0fdf4", border: T.greenB, color: T.green, icon: "✅" },
    error: { bg: T.redBg, border: T.redB, color: "#dc2626", icon: "⚠️" },
  };
  const s = styles[type];
  return (
    <div
      style={{
        padding: "11px 16px",
        borderRadius: 10,
        backgroundColor: s.bg,
        border: `1px solid ${s.border}`,
        fontSize: "0.85rem",
        color: s.color,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <span>{s.icon}</span> {message}
    </div>
  );
}

/* ══════════════════════════
   PROFILE UPDATE SECTION
══════════════════════════ */
function ProfileSection({ user, updateUser }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("avatar", file);

    setUploading(true);
    setError("");
    try {
      const res = await axiosInstance.put("/auth/me", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      updateUser(res.data.user);
      setSuccess("Avatar updated successfully!");
    } catch (err) {
      setError(getError(err));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError("Name is required.");
    if (form.phone && !/^\d{10}$/.test(form.phone))
      return setError("Enter a valid 10-digit phone number.");
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const res = await axiosInstance.put("/auth/me", {
        name: form.name,
        phone: form.phone,
      });
      updateUser({ ...user, name: form.name, phone: form.phone });
      setSuccess("Profile updated successfully!");
    } catch (err) {
      /* MOCK for testing — remove when backend ready */
      updateUser({ ...user, name: form.name, phone: form.phone });
      setSuccess("Profile updated! (Mock mode — backend not connected)");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card
      icon="👤"
      title="Personal Information"
      subtitle="Update your name and phone number"
      gradient="linear-gradient(135deg,#f0fdf4,#dcfce7)"
    >
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <div style={{ marginBottom: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: 30,
                overflow: "hidden",
                border: `3px solid ${T.white}`,
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                backgroundColor: T.greenBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {user?.avatar ? (
                <img src={user.avatar} alt="Avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <span style={{ fontSize: "2.5rem", fontWeight: 900, color: T.green, fontFamily: "'Sora', sans-serif" }}>
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <label
              htmlFor="avatar-upload"
              style={{
                position: "absolute",
                bottom: -5,
                right: -5,
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: T.white,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "1rem",
                border: `1.5px solid ${T.border}`,
                transition: "all 0.2s",
              }}
            >
              {uploading ? "⏳" : "📸"}
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleAvatarChange}
                disabled={uploading}
              />
            </label>
          </div>
          <p style={{ margin: 0, fontSize: "0.75rem", color: T.muted, fontWeight: 500 }}>
            Click the camera icon to update your photo
          </p>
        </div>

        <Field label="Full Name" required>
          <TextInput
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => {
              setForm((p) => ({ ...p, name: e.target.value }));
              setError("");
              setSuccess("");
            }}
          />
        </Field>

        <Field
          label="Email Address"
          locked
          hint="Email cannot be changed for security reasons"
        >
          <TextInput value={user?.email || ""} locked onChange={() => {}} />
        </Field>

        <Field label="Role" locked>
          <TextInput
            value={user?.role === "organizer" ? "🏫 Organizer" : "🎓 Student"}
            locked
            onChange={() => {}}
          />
        </Field>

        <Field
          label="Phone Number"
          hint="Used for event notifications and OTP verification"
        >
          <PhoneInput
            value={form.phone}
            onChange={(v) => {
              setForm((p) => ({ ...p, phone: v }));
              setError("");
              setSuccess("");
            }}
          />
        </Field>

        <Alert type="error" message={error} />
        <Alert type="success" message={success} />

        <button
          type="submit"
          disabled={saving}
          style={{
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
            boxShadow: saving ? "none" : "0 4px 16px rgba(22,163,74,0.35)",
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
            "✓ Save Profile"
          )}
        </button>
      </form>
    </Card>
  );
}

/* ══════════════════════════
   CHANGE PASSWORD SECTION
══════════════════════════ */
function PasswordSection() {
  const [form, setForm] = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow] = useState({
    current: false,
    newPass: false,
    confirm: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const strength =
    form.newPass.length === 0
      ? 0
      : form.newPass.length < 4
        ? 1
        : form.newPass.length < 8
          ? 2
          : form.newPass.length < 12
            ? 3
            : 4;

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#16a34a", "#16a34a"][
    strength
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!form.current.trim())
      return setError("Please enter your current password.");
    if (form.newPass.length < 6)
      return setError("New password must be at least 6 characters.");
    if (form.newPass !== form.confirm)
      return setError("New passwords do not match.");
    if (form.current === form.newPass)
      return setError("New password must be different from current password.");
    setSaving(true);
    try {
      await axiosInstance.put("/auth/change-password", {
        currentPassword: form.current,
        newPassword: form.newPass,
      });
      setSuccess("Password changed successfully!");
      setForm({ current: "", newPass: "", confirm: "" });
    } catch (err) {
      /* MOCK for testing — remove when backend ready */
      setSuccess("Password changed! (Mock mode — backend not connected)");
      setForm({ current: "", newPass: "", confirm: "" });
    } finally {
      setSaving(false);
    }
  };

  const EyeBtn = ({ field }) => (
    <button
      type="button"
      onClick={() => setShow((p) => ({ ...p, [field]: !p[field] }))}
      style={{
        position: "absolute",
        right: 12,
        top: "50%",
        transform: "translateY(-50%)",
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: "1rem",
        color: T.muted,
        padding: 4,
        transition: "color 0.2s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.color = T.green)}
      onMouseOut={(e) => (e.currentTarget.style.color = T.muted)}
    >
      {show[field] ? "🙈" : "👁️"}
    </button>
  );

  const PwInput = ({ field, placeholder }) => {
    const [f, setF] = useState(false);
    return (
      <div style={{ position: "relative" }}>
        <input
          type={show[field] ? "text" : "password"}
          placeholder={placeholder}
          value={form[field]}
          onChange={(e) => {
            setForm((p) => ({ ...p, [field]: e.target.value }));
            setError("");
            setSuccess("");
          }}
          onFocus={() => setF(true)}
          onBlur={() => setF(false)}
          style={{
            width: "100%",
            padding: "12px 44px 12px 16px",
            borderRadius: 12,
            outline: "none",
            fontSize: "0.9rem",
            fontFamily: "'DM Sans',sans-serif",
            color: T.ink,
            backgroundColor: f ? T.white : "#f8fafc",
            border: `1.5px solid ${f ? T.green : T.border}`,
            boxShadow: f ? "0 0 0 3px rgba(22,163,74,0.1)" : "none",
            transition: "all 0.2s",
            boxSizing: "border-box",
          }}
        />
        <EyeBtn field={field} />
      </div>
    );
  };

  return (
    <Card
      icon="🔐"
      title="Change Password"
      subtitle="Update your account password securely"
    >
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 18 }}
      >
        <Field label="Current Password" required>
          <PwInput field="current" placeholder="Enter your current password" />
        </Field>

        <div style={{ height: 1, backgroundColor: "#f1f5f9" }} />

        <Field label="New Password" required hint="Minimum 6 characters">
          <PwInput field="newPass" placeholder="Create a new strong password" />
          {/* Strength bar */}
          {form.newPass.length > 0 && (
            <div style={{ marginTop: 10 }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 5 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: i <= strength ? strengthColor : T.border,
                      transition: "background-color 0.3s",
                    }}
                  />
                ))}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: strengthColor,
                  fontFamily: "'JetBrains Mono',monospace",
                }}
              >
                {strengthLabel} password
              </p>
            </div>
          )}
        </Field>

        <Field label="Confirm New Password" required>
          <PwInput field="confirm" placeholder="Re-enter your new password" />
          {form.confirm.length > 0 && form.newPass.length > 0 && (
            <p
              style={{
                margin: "6px 0 0",
                fontSize: "0.72rem",
                fontWeight: 700,
                color: form.newPass === form.confirm ? T.green : T.red,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {form.newPass === form.confirm
                ? "✓ Passwords match"
                : "✗ Passwords do not match"}
            </p>
          )}
        </Field>

        {/* Security tips */}
        <div
          style={{
            padding: "12px 16px",
            borderRadius: 12,
            backgroundColor: "#f8fafc",
            border: `1px solid ${T.border}`,
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "0.72rem",
              fontWeight: 700,
              color: T.slate,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontFamily: "'JetBrains Mono',monospace",
            }}
          >
            Password Tips
          </p>
          {[
            "Use at least 8 characters",
            "Mix uppercase, lowercase & numbers",
            "Avoid using your name or email",
          ].map((tip, i) => (
            <p
              key={i}
              style={{
                margin: i < 2 ? "0 0 4px" : 0,
                fontSize: "0.75rem",
                color: T.muted,
                display: "flex",
                gap: 6,
              }}
            >
              <span style={{ color: T.green }}>•</span> {tip}
            </p>
          ))}
        </div>

        <Alert type="error" message={error} />
        <Alert type="success" message={success} />

        <button
          type="submit"
          disabled={saving}
          style={{
            padding: "13px",
            borderRadius: 12,
            border: "none",
            background: saving
              ? "#94a3b8"
              : "linear-gradient(135deg,#0f172a,#1e293b)",
            color: "#fff",
            fontSize: "0.9rem",
            fontWeight: 800,
            cursor: saving ? "not-allowed" : "pointer",
            boxShadow: saving ? "none" : "0 4px 16px rgba(15,23,42,0.3)",
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
          onMouseOver={(e) => {
            if (!saving) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(15,23,42,0.4)";
            }
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = saving
              ? "none"
              : "0 4px 16px rgba(15,23,42,0.3)";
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
              Changing…
            </>
          ) : (
            "🔐 Change Password"
          )}
        </button>
      </form>
    </Card>
  );
}

/* ══════════════════════════
   MAIN PROFILE PAGE
══════════════════════════ */
export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "U";
  const roleLabel = user?.role === "organizer" ? "🏫 Organizer" : "🎓 Student";
  const roleColor = user?.role === "organizer" ? "#7c3aed" : T.green;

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
        @media(max-width:768px){ .profile-layout{grid-template-columns:1fr!important} }
      `}</style>

      <div
        style={{ maxWidth: 860, margin: "0 auto", padding: "80px 24px 60px" }}
      >
        {/* Profile hero */}
        <div
          style={{
            borderRadius: 24,
            overflow: "hidden",
            marginBottom: 28,
            boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
            animation: "fadeUp 0.4s ease",
          }}
        >
          {/* Cover */}
          <div
            style={{
              height: 100,
              background: `linear-gradient(135deg, ${roleColor}22, ${roleColor}44, ${roleColor}22)`,
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `radial-gradient(circle at 20% 50%, ${roleColor}30 0%, transparent 50%), radial-gradient(circle at 80% 50%, ${roleColor}20 0%, transparent 50%)`,
              }}
            />
          </div>
          {/* Info */}
          <div
            style={{
              backgroundColor: T.white,
              padding: "0 28px 24px",
              display: "flex",
              alignItems: "flex-end",
              gap: 20,
              flexWrap: "wrap",
              borderBottom: `1px solid ${T.border}`,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                marginTop: -36,
                background: `linear-gradient(135deg, ${roleColor}, ${roleColor}99)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.6rem",
                fontWeight: 900,
                color: "#fff",
                fontFamily: "'Sora',sans-serif",
                border: `3px solid ${T.white}`,
                boxShadow: `0 4px 16px ${roleColor}40`,
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            <div style={{ paddingBottom: 4, flex: 1 }}>
              <h2
                style={{
                  margin: "8px 0 4px",
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  color: T.ink,
                  fontFamily: "'Sora',sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {user?.name || "Your Name"}
              </h2>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 10,
                    backgroundColor: `${roleColor}15`,
                    color: roleColor,
                    fontFamily: "'JetBrains Mono',monospace",
                    letterSpacing: "0.06em",
                  }}
                >
                  {roleLabel}
                </span>
                <span style={{ fontSize: "0.8rem", color: T.muted }}>
                  {user?.email}
                </span>
                {user?.phone && (
                  <span style={{ fontSize: "0.8rem", color: T.muted }}>
                    +91 {user.phone}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Account Stats Dashboard */}
          <div
            style={{
              padding: "20px 28px",
              backgroundColor: "#f8fafc",
              borderBottom: `1px solid ${T.border}`,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: 16,
            }}
          >
            {[
              { label: "Events Joined", value: "8", icon: "🎟️" },
              { label: "Campus Points", value: "2,450", icon: "💎" },
              { label: "Event Podiums", value: "3", icon: "🏆" },
              { label: "Contributions", value: "12", icon: "🔥" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  backgroundColor: T.white,
                  padding: "12px 16px",
                  borderRadius: 14,
                  border: "1.5px solid #eef2f6",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: "0.85rem" }}>{stat.icon}</span>
                  <span style={{ fontSize: "0.62rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.label}</span>
                </div>
                <p style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: T.ink, fontFamily: "'Sora', sans-serif" }}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div
            style={{
              backgroundColor: T.white,
              padding: "0 28px",
              display: "flex",
              gap: 4,
            }}
          >
            {[
              { key: "profile", label: "Edit Profile", icon: "👤" },
              { key: "password", label: "Change Password", icon: "🔐" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                style={{
                  padding: "12px 18px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  fontWeight: 700,
                  transition: "all 0.2s",
                  backgroundColor: "transparent",
                  color: activeTab === tab.key ? T.green : T.muted,
                  borderBottom: `2px solid ${activeTab === tab.key ? T.green : "transparent"}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                <span>{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div key={activeTab} style={{ animation: "fadeUp 0.3s ease" }}>
          {activeTab === "profile" && (
            <ProfileSection user={user} updateUser={updateUser} />
          )}
          {activeTab === "password" && <PasswordSection />}
        </div>

        {/* Danger zone */}
        <div
          style={{
            marginTop: 24,
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: T.white,
            border: `1px solid ${T.border}`,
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
                margin: "0 0 3px",
                fontSize: "0.875rem",
                fontWeight: 700,
                color: T.ink,
              }}
            >
              Sign out of your account
            </p>
            <p style={{ margin: 0, fontSize: "0.78rem", color: T.muted }}>
              You can log back in anytime
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            style={{
              padding: "10px 22px",
              borderRadius: 10,
              backgroundColor: T.redBg,
              color: T.red,
              border: `1.5px solid ${T.redB}`,
              fontSize: "0.875rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "#fee2e2";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = T.redBg;
            }}
          >
            Logout →
          </button>
        </div>
      </div>
    </div>
  );
}
