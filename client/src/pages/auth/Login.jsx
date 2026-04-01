import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { loginUser } from "../../services/authService.js";
import { getError } from "../../utils/helpers.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message || "";
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginUser(form);
      const { token, user } = res.data;
      login(token, user);

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (user.role === "organizer") {
        if (user.organizerStatus !== "approved") {
          alert("Your account is pending admin approval");
          return;
        }

        navigate("/organizer/dashboard");
      } else {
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
        backgroundColor: "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 16px 40px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .login-input:focus {
          border-color: #16a34a !important;
          box-shadow: 0 0 0 4px rgba(22,163,74,0.1) !important;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          animation: "fadeUp 0.6s ease forwards",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <Link to="/" style={{ textDecoration: "none" }}>
            <span
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "#16a34a",
              }}
            >
              Campus
            </span>
            <span
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Connect
            </span>
          </Link>
        </div>

        {/* Card */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "24px",
            border: "1px solid #e2e8f0",
            padding: "40px 36px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
          }}
        >
          <div style={{ marginBottom: "28px" }}>
            <h1
              style={{
                fontSize: "1.6rem",
                fontWeight: 800,
                color: "#0f172a",
                fontFamily: "'Sora', sans-serif",
                margin: "0 0 6px",
                letterSpacing: "-0.02em",
              }}
            >
              Welcome back 👋
            </h1>
            <p style={{ color: "#94a3b8", fontSize: "0.875rem", margin: 0 }}>
              Sign in to continue to CampusConnect
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#374151",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "7px",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                Email Address <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                className="login-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  border: "2px solid #e2e8f0",
                  backgroundColor: "#f8fafc",
                  fontSize: "0.95rem",
                  color: "#0f172a",
                  outline: "none",
                  transition: "all 0.2s",
                  boxSizing: "border-box",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              />
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "7px",
                }}
              >
                <label
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#374151",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  Password <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <Link
                  to="/forgot-password"
                  style={{
                    fontSize: "0.75rem",
                    color: "#16a34a",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.textDecoration = "underline")
                  }
                  onMouseOut={(e) => (e.target.style.textDecoration = "none")}
                >
                  Forgot password?
                </Link>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  className="login-input"
                  type={showPass ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 48px 12px 16px",
                    borderRadius: "12px",
                    border: "2px solid #e2e8f0",
                    backgroundColor: "#f8fafc",
                    fontSize: "0.95rem",
                    color: "#0f172a",
                    outline: "none",
                    transition: "all 0.2s",
                    boxSizing: "border-box",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1rem",
                    color: "#94a3b8",
                    padding: "4px",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = "#16a34a")}
                  onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
                >
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {successMessage && (
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  backgroundColor: "#f0fdf4",
                  color: "#16a34a",
                  border: "1px solid #bbf7d0",
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>✅</span> {successMessage}
              </div>
            )}

            {error && (
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: "10px",
                  backgroundColor: "#fef2f2",
                  color: "#dc2626",
                  border: "1px solid #fecaca",
                  fontSize: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "14px",
                borderRadius: "12px",
                border: "none",
                background: loading
                  ? "#94a3b8"
                  : "linear-gradient(135deg, #16a34a, #4ade80)",
                color: "#ffffff",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.25s",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: loading ? "none" : "0 4px 20px rgba(22,163,74,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                marginTop: "4px",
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
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#ffffff",
                      animation: "spin 0.8s linear infinite",
                    }}
                  />
                  Signing in…
                </>
              ) : (
                "Log In →"
              )}
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              fontSize: "0.875rem",
              color: "#94a3b8",
              marginTop: "20px",
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#16a34a",
                fontWeight: 700,
                textDecoration: "none",
              }}
              onMouseOver={(e) => (e.target.style.textDecoration = "underline")}
              onMouseOut={(e) => (e.target.style.textDecoration = "none")}
            >
              Sign up free →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
