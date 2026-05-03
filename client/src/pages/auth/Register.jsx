import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { registerUser, registerOrganizer } from "../../services/authService.js";
import { getError } from "../../utils/helpers.js";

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

function Field({ label, required, hint, children }) {
  return (
    <div>
      <div style={{ marginBottom: 7 }}>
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
          {label}
          {required && <span style={{ color: T.red, marginLeft: 3 }}>*</span>}
        </span>
        {hint && (
          <p
            style={{
              fontSize: "0.7rem",
              color: T.muted,
              margin: "2px 0 0",
              fontStyle: "italic",
            }}
          >
            {hint}
          </p>
        )}
      </div>
      {children}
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
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "1rem",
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
          padding: `12px 16px 12px ${icon ? 40 : 16}px`,
          borderRadius: 12,
          outline: "none",
          fontSize: "0.9rem",
          fontFamily: "'DM Sans', sans-serif",
          color: T.ink,
          backgroundColor: f ? T.white : "#f8fafc",
          border: `1.5px solid ${f ? T.green : T.border}`,
          boxShadow: f
            ? "0 0 0 4px rgba(22,163,74,0.1)"
            : "0 1px 3px rgba(0,0,0,0.04)",
          transition: "all 0.22s cubic-bezier(0.4,0,0.2,1)",
          boxSizing: "border-box",
          ...p.style,
        }}
      />
    </div>
  );
}

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "user",
    collegeName: "",
    collegeCity: "",
    collegeWebsite: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const set = (k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.role) {
      return setError("Please select a role (Student or Organizer)");
    }
    if (form.role === "organizer") {
      if (!form.collegeName.trim()) return setError("College Name is required for organizers.");
      if (!form.collegeCity.trim()) return setError("College City is required for organizers.");
    }
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters.");
    if (!/^\d{10}$/.test(form.phone))
      return setError("Please enter a valid 10-digit phone number.");
    setLoading(true);
    try {
      let res;
      if (form.role === "organizer") {
        res = await registerOrganizer(form);
        // Organizer needs admin approval first — show message, don't login yet
        navigate("/login", { state: { message: "Registration submitted! Await admin approval before logging in." } });
        return;
      } else {
        res = await registerUser(form);
        const { token, user } = res.data;
        login(token, user);
        navigate("/home");
      }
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
        background:
          "linear-gradient(160deg, #f0fdf4 0%, #f8fafc 40%, #f0f9ff 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 16px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin   { to { transform:rotate(360deg) } }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: 480,
          animation: "fadeUp 0.55s ease forwards",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "'Sora',sans-serif",
                fontSize: "1.7rem",
                fontWeight: 900,
                color: T.green,
              }}
            >
              Campus
            </span>
            <span
              style={{
                fontFamily: "'Sora',sans-serif",
                fontSize: "1.7rem",
                fontWeight: 900,
                color: T.ink,
              }}
            >
              Connect
            </span>
          </Link>
          <p style={{ fontSize: "0.8rem", color: T.muted, marginTop: 6 }}>
            India's #1 College Event Platform
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            backgroundColor: T.white,
            borderRadius: 24,
            border: `1px solid ${T.border}`,
            boxShadow:
              "0 8px 40px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
            overflow: "hidden",
          }}
        >
          {/* Card header strip */}
          <div
            style={{
              background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
              borderBottom: `1px solid ${T.greenB}`,
              padding: "20px 32px",
            }}
          >
            <h1
              style={{
                fontSize: "1.5rem",
                fontWeight: 900,
                color: T.ink,
                fontFamily: "'Sora',sans-serif",
                margin: "0 0 4px",
                letterSpacing: "-0.025em",
              }}
            >
              Create your account
            </h1>
            <p style={{ color: T.slate, fontSize: "0.85rem", margin: 0 }}>
              Join thousands of students & organizers on CampusConnect
            </p>
          </div>

          <div style={{ padding: "28px 32px" }}>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              {/* Name */}
              <Field label="Full Name" required>
                <Input
                  icon="👤"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  required
                />
              </Field>

              {/* Email */}
              <Field label="Email Address" required>
                <Input
                  icon="✉️"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  required
                />
              </Field>

              {/* Phone */}
              <Field
                label="Phone Number"
                required
                hint="10-digit mobile number — used for event notifications"
              >
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: 54,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRight: `1.5px solid ${T.border}`,
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: T.slate,
                      fontFamily: "'JetBrains Mono', monospace",
                      pointerEvents: "none",
                      zIndex: 1,
                    }}
                  >
                    +91
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="98765 43210"
                    value={form.phone}
                    onChange={(e) =>
                      set(
                        "phone",
                        e.target.value.replace(/\D/, "").slice(0, 10),
                      )
                    }
                    required
                    style={{
                      width: "100%",
                      padding: "12px 16px 12px 64px",
                      borderRadius: 12,
                      outline: "none",
                      fontSize: "0.9rem",
                      fontFamily: "'DM Sans', sans-serif",
                      color: T.ink,
                      backgroundColor: "#f8fafc",
                      border: `1.5px solid ${T.border}`,
                      boxSizing: "border-box",
                      transition: "all 0.22s",
                      letterSpacing: "0.05em",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = T.green;
                      e.target.style.boxShadow =
                        "0 0 0 4px rgba(22,163,74,0.1)";
                      e.target.style.backgroundColor = T.white;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = T.border;
                      e.target.style.boxShadow = "none";
                      e.target.style.backgroundColor = "#f8fafc";
                    }}
                  />
                  {form.phone.length === 10 && (
                    <span
                      style={{
                        position: "absolute",
                        right: 14,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        backgroundColor: T.green,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
              </Field>

              {/* Password */}
              <Field label="Password" required hint="Minimum 6 characters">
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    name="password"
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 48px 12px 16px",
                      borderRadius: 12,
                      outline: "none",
                      fontSize: "0.9rem",
                      fontFamily: "'DM Sans', sans-serif",
                      color: T.ink,
                      backgroundColor: "#f8fafc",
                      border: `1.5px solid ${T.border}`,
                      transition: "all 0.22s",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = T.green;
                      e.target.style.boxShadow =
                        "0 0 0 4px rgba(22,163,74,0.1)";
                      e.target.style.backgroundColor = T.white;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = T.border;
                      e.target.style.boxShadow = "none";
                      e.target.style.backgroundColor = "#f8fafc";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute",
                      right: 14,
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
                    {showPass ? "🙈" : "👁️"}
                  </button>
                </div>
                {/* Strength bar */}
                {form.password.length > 0 && (
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      gap: 4,
                      alignItems: "center",
                    }}
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 4,
                          borderRadius: 2,
                          backgroundColor:
                            i <=
                              Math.min(4, Math.ceil(form.password.length / 3))
                              ? [
                                "",
                                "#ef4444",
                                "#f59e0b",
                                "#16a34a",
                                "#16a34a",
                              ][
                              Math.min(
                                4,
                                Math.ceil(form.password.length / 3),
                              )
                              ]
                              : T.border,
                          transition: "background-color 0.3s",
                        }}
                      />
                    ))}
                    <span
                      style={{
                        fontSize: "0.62rem",
                        color: T.muted,
                        marginLeft: 6,
                        whiteSpace: "nowrap",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                      }}
                    >
                      {form.password.length < 4
                        ? "Weak"
                        : form.password.length < 8
                          ? "Fair"
                          : "Strong"}
                    </span>
                  </div>
                )}
              </Field>

              {/* Role */}
              <Field label="I am a" required>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 10,
                  }}
                >
                  {[
                    {
                      v: "user",
                      e: "🎓",
                      h: "Student",
                      d: "Browse & join events",
                    },
                    {
                      v: "organizer",
                      e: "🏫",
                      h: "Organizer",
                      d: "Create & manage events",
                    },
                  ].map((role) => {
                    const on = form.role === role.v;
                    return (
                      <button
                        key={role.v}
                        type="button"
                        onClick={() => set("role", role.v)}
                        style={{
                          padding: "14px 12px",
                          borderRadius: 14,
                          cursor: "pointer",
                          textAlign: "left",
                          border: `2px solid ${on ? T.green : T.border}`,
                          backgroundColor: on ? T.greenBg : "#f8fafc",
                          transition: "all 0.22s cubic-bezier(0.34,1.2,0.64,1)",
                          transform: on
                            ? "scale(1.02) translateY(-1px)"
                            : "scale(1)",
                          boxShadow: on
                            ? "0 6px 20px rgba(22,163,74,0.15)"
                            : "none",
                          position: "relative",
                        }}
                      >
                        {on && (
                          <span
                            style={{
                              position: "absolute",
                              top: -7,
                              right: -7,
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              backgroundColor: T.green,
                              color: "#fff",
                              border: `2px solid ${T.white}`,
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
                        <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>
                          {role.e}
                        </div>
                        <div
                          style={{
                            fontSize: "0.875rem",
                            fontWeight: 800,
                            color: on ? T.green : T.ink,
                            fontFamily: "'Sora',sans-serif",
                            marginBottom: 3,
                          }}
                        >
                          {role.h}
                        </div>
                        <div
                          style={{
                            fontSize: "0.7rem",
                            color: T.muted,
                            lineHeight: 1.3,
                          }}
                        >
                          {role.d}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Field>
 
               {/* Organizer specific fields */}
               {form.role === "organizer" && (
                 <div
                   style={{
                     display: "flex",
                     flexDirection: "column",
                     gap: 18,
                     padding: "20px",
                     backgroundColor: "#f8fafc",
                     borderRadius: 16,
                     border: `1.5px dashed ${T.greenB}`,
                     animation: "fadeUp 0.3s ease",
                   }}
                 >
                   <p
                     style={{
                       margin: "0 0 4px",
                       fontSize: "0.75rem",
                       fontWeight: 800,
                       color: T.green,
                       textTransform: "uppercase",
                       letterSpacing: "0.05em",
                     }}
                   >
                     College Details
                   </p>
                   <Field label="College Name" required>
                     <Input
                       icon="🏫"
                       placeholder="e.g. IIT Delhi"
                       value={form.collegeName}
                       onChange={(e) => set("collegeName", e.target.value)}
                     />
                   </Field>
                   <Field label="College City" required>
                     <Input
                       icon="📍"
                       placeholder="e.g. New Delhi"
                       value={form.collegeCity}
                       onChange={(e) => set("collegeCity", e.target.value)}
                     />
                   </Field>
                   <Field label="College Website" hint="Optional">
                     <Input
                       icon="🌐"
                       placeholder="https://www.college.edu"
                       value={form.collegeWebsite}
                       onChange={(e) => set("collegeWebsite", e.target.value)}
                     />
                   </Field>
                 </div>
               )}

              {/* Error */}
              {error && (
                <div
                  style={{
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
                  <span style={{ flexShrink: 0 }}>⚠️</span> {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: 12,
                  border: "none",
                  background: loading
                    ? "#94a3b8"
                    : "linear-gradient(135deg,#16a34a,#4ade80)",
                  color: "#fff",
                  fontSize: "0.95rem",
                  fontWeight: 800,
                  cursor: loading ? "not-allowed" : "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  boxShadow: loading
                    ? "none"
                    : "0 4px 20px rgba(22,163,74,0.35)",
                  transition: "all 0.25s",
                  marginTop: 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 28px rgba(22,163,74,0.45)";
                  }
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = loading
                    ? "none"
                    : "0 4px 20px rgba(22,163,74,0.35)";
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
                    Creating account…
                  </>
                ) : (
                  "Create Account →"
                )}
              </button>
            </form>

            <p
              style={{
                textAlign: "center",
                fontSize: "0.85rem",
                color: T.muted,
                marginTop: 20,
              }}
            >
              Already have an account?{" "}
              <Link
                to="/login"
                style={{
                  color: T.green,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
                onMouseOver={(e) =>
                  (e.target.style.textDecoration = "underline")
                }
                onMouseOut={(e) => (e.target.style.textDecoration = "none")}
              >
                Log in →
              </Link>
            </p>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.7rem",
            color: "#cbd5e1",
            marginTop: 20,
          }}
        >
          By registering, you agree to our{" "}
          <span style={{ color: T.muted, cursor: "pointer" }}>
            Terms of Service
          </span>{" "}
          &{" "}
          <span style={{ color: T.muted, cursor: "pointer" }}>
            Privacy Policy
          </span>
        </p>
      </div>
    </div>
  );
}
