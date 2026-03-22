import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      style={{ borderTop: "1px solid #1c1c28", backgroundColor: "#0a0a0f" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#e8a820",
              fontSize: "1.25rem",
            }}
          >
            Campus
          </span>
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#f7f0e0",
              fontSize: "1.25rem",
            }}
          >
            Connect
          </span>
          <p
            className="mt-3 text-sm"
            style={{ color: "#ede0c4", opacity: 0.5 }}
          >
            Connecting students with college events across India.
          </p>
        </div>

        <div>
          <p className="section-label mb-4">Quick Links</p>
          <div className="flex flex-col gap-2">
            {[
              { to: "/home", label: "Browse Events" },
              { to: "/login", label: "Login" },
              { to: "/register", label: "Register" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm transition-colors"
                style={{ color: "#ede0c4", opacity: 0.6 }}
                onMouseOver={(e) => (e.target.style.color = "#e8a820")}
                onMouseOut={(e) => (e.target.style.color = "#ede0c4")}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="section-label mb-4">Contact</p>
          <p className="text-sm" style={{ color: "#ede0c4", opacity: 0.5 }}>
            support@campusconnect.in
          </p>
        </div>
      </div>

      <div
        className="text-center py-4 text-xs"
        style={{ color: "#3d3d5c", borderTop: "1px solid #1c1c28" }}
      >
        © {new Date().getFullYear()} CampusConnect. All rights reserved.
      </div>
    </footer>
  );
}
