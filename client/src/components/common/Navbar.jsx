import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { getInitials } from "../../utils/helpers.js";

const NAV_LINKS = [
  { label: "Home", href: "home" },
  { label: "Sports", href: "sports" },
  { label: "Events", href: "events" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [dropOpen, setDropOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const ids = ["home", "sports", "events"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 90 && rect.bottom >= 90) {
            setActive(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getDashLink = () => {
    if (user?.role === "admin") return "/admin/dashboard";
    if (user?.role === "organizer") return "/organizer/dashboard";
    return "/home";
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          transition: "all 0.3s ease",
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.97)"
            : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: scrolled
            ? "1px solid #e2e8f0"
            : "1px solid transparent",
          boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.06)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* ── Logo ── */}
          <Link
            to="/"
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "2px",
            }}
          >
            <span
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "1.35rem",
                fontWeight: 800,
                color: "#16a34a",
              }}
            >
              Campus
            </span>
            <span
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "1.35rem",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Connect
            </span>
          </Link>

          {/* ── Center Nav Links ── */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "4px" }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "10px",
                    fontSize: "0.875rem",
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "#16a34a" : "#374151",
                    backgroundColor: isActive ? "#f0fdf4" : "transparent",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = "#f8fafc";
                      e.currentTarget.style.color = "#16a34a";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#374151";
                    }
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* ── Right Side ── */}
          <div
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
            className="hidden-mobile"
          >
            {user ? (
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "6px 14px 6px 6px",
                    borderRadius: "50px",
                    backgroundColor: "#f8fafc",
                    border: "1.5px solid #e2e8f0",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.borderColor = "#86efac")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.borderColor = "#e2e8f0")
                  }
                >
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#16a34a",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}
                  >
                    {getInitials(user.name)}
                  </div>
                  <span
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "#374151",
                    }}
                  >
                    {user.name?.split(" ")[0]}
                  </span>
                  <span
                    style={{
                      fontSize: "0.58rem",
                      fontWeight: 800,
                      padding: "2px 6px",
                      borderRadius: "6px",
                      textTransform: "uppercase",
                      letterSpacing: "0.02em",
                      backgroundColor:
                        user.role === "admin"
                          ? "#f3e8ff"
                          : user.role === "organizer"
                            ? "#ffedd5"
                            : "#ecfdf5",
                      color:
                        user.role === "admin"
                          ? "#7c3aed"
                          : user.role === "organizer"
                            ? "#ea580c"
                            : "#10b981",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {user.role}
                  </span>
                  <span style={{ color: "#94a3b8", fontSize: "0.7rem" }}>
                    ▾
                  </span>
                </button>

                {/* Dropdown */}
                {dropOpen && (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "48px",
                      width: "200px",
                      borderRadius: "14px",
                      overflow: "hidden",
                      backgroundColor: "#ffffff",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      zIndex: 100,
                    }}
                  >
                    <div
                      style={{
                        padding: "14px 16px",
                        borderBottom: "1px solid #f1f5f9",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "#0f172a",
                        }}
                      >
                        {user.name}
                      </p>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "#94a3b8",
                          marginTop: "2px",
                        }}
                      >
                        {user.email}
                      </p>
                    </div>
                    <Link
                      to={getDashLink()}
                      onClick={() => setDropOpen(false)}
                      style={{
                        display: "block",
                        padding: "12px 16px",
                        fontSize: "0.875rem",
                        color: "#374151",
                        textDecoration: "none",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.backgroundColor = "#f8fafc")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setDropOpen(false)}
                      style={{
                        display: "block",
                        padding: "12px 16px",
                        fontSize: "0.875rem",
                        color: "#374151",
                        textDecoration: "none",
                        borderTop: "1px solid #f1f5f9",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.backgroundColor = "#f8fafc")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      👤 My Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        padding: "12px 16px",
                        fontSize: "0.875rem",
                        color: "#dc2626",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        borderTop: "1px solid #f1f5f9",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.backgroundColor = "#fef2f2")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* + Create */}
                <Link
                  to="/register"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 18px",
                    borderRadius: "10px",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    backgroundColor: "#f0fdf4",
                    color: "#16a34a",
                    border: "1.5px solid #86efac",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#dcfce7";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#f0fdf4";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span style={{ fontSize: "1.1rem", lineHeight: 1 }}>+</span>
                  Create
                </Link>

                {/* Login */}
                <Link
                  to="/login"
                  style={{
                    padding: "9px 20px",
                    borderRadius: "10px",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    backgroundColor: "#16a34a",
                    color: "#ffffff",
                    textDecoration: "none",
                    transition: "all 0.2s",
                    boxShadow: "0 2px 10px rgba(22,163,74,0.25)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#15803d";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 16px rgba(22,163,74,0.35)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#16a34a";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 10px rgba(22,163,74,0.25)";
                  }}
                >
                  Login
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              flexDirection: "column",
              gap: "5px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
            }}
            className="show-mobile"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  backgroundColor: "#374151",
                  borderRadius: "2px",
                  transition: "all 0.3s",
                  transform:
                    menuOpen && i === 0
                      ? "rotate(45deg) translateY(7px)"
                      : menuOpen && i === 2
                        ? "rotate(-45deg) translateY(-7px)"
                        : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        {menuOpen && (
          <div
            style={{
              backgroundColor: "#ffffff",
              borderTop: "1px solid #f1f5f9",
              padding: "16px 24px 24px",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "12px 0",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color: active === link.href ? "#16a34a" : "#374151",
                  background: "none",
                  border: "none",
                  borderBottom: "1px solid #f8fafc",
                  cursor: "pointer",
                }}
              >
                {link.label}
              </button>
            ))}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                marginTop: "16px",
              }}
            >
              {user ? (
                <button
                  onClick={handleLogout}
                  style={{
                    padding: "12px",
                    borderRadius: "10px",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    backgroundColor: "#fef2f2",
                    color: "#dc2626",
                    border: "1px solid #fecaca",
                    cursor: "pointer",
                  }}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      padding: "12px",
                      borderRadius: "10px",
                      textAlign: "center",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      backgroundColor: "#f0fdf4",
                      color: "#16a34a",
                      border: "1.5px solid #86efac",
                      textDecoration: "none",
                    }}
                  >
                    + Create
                  </Link>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      padding: "12px",
                      borderRadius: "10px",
                      textAlign: "center",
                      fontSize: "0.875rem",
                      fontWeight: 700,
                      backgroundColor: "#16a34a",
                      color: "#ffffff",
                      textDecoration: "none",
                    }}
                  >
                    Login
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Click outside to close dropdown */}
      {dropOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 998 }}
          onClick={() => setDropOpen(false)}
        />
      )}

      {/* Responsive styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .hidden-mobile { display: flex !important; }
        .show-mobile { display: none !important; }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
