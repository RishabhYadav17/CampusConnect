import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventParticipants } from "../../services/registrationService.js";
import { formatDate, getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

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

export default function Participants() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState("registrations"); // "registrations" or "individuals"

  useEffect(() => {
    setLoading(true);
    getEventParticipants(eventId)
      .then((res) => {
        setRegistrations(res.data.registrations || []);
        // Assuming the first registration has the event object populated if we want event info
        // Or we could fetch event details separately. 
        // For now let's just use what we have.
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  const allIndividuals = [];
  registrations.forEach(reg => {
    if (reg.registrationType === "solo") {
      allIndividuals.push({
        name: reg.registeredBy?.name || "N/A",
        email: reg.registeredBy?.email || "N/A",
        college: reg.participantInfo?.college || "N/A",
        phone: reg.participantInfo?.phone || reg.registeredBy?.phone || "N/A",
        type: "Solo",
        status: reg.status,
        date: reg.createdAt
      });
    } else {
      reg.teamMembers.forEach(member => {
        allIndividuals.push({
          name: member.name,
          email: member.email,
          college: member.college,
          phone: member.phone,
          type: `Team: ${reg.teamName}`,
          status: reg.status,
          date: reg.createdAt
        });
      });
    }
  });

  if (loading) return <Loader />;

  return (
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: "#f8fafc", 
      paddingTop: "100px", 
      paddingBottom: "60px",
      fontFamily: "'DM Sans', sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@500&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between",
          marginBottom: "32px",
          animation: "fadeIn 0.4s ease-out"
        }}>
          <div>
            <button 
              onClick={() => navigate(-1)}
              style={{
                background: "none",
                border: "none",
                color: T.muted,
                fontSize: "0.85rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "8px",
                padding: 0
              }}
            >
              ← Back to Dashboard
            </button>
            <h1 style={{ 
              margin: 0, 
              fontSize: "2.2rem", 
              fontWeight: 800, 
              color: T.ink,
              fontFamily: "'Sora', sans-serif"
            }}>
              Event Participants
            </h1>
            <p style={{ margin: "4px 0 0", color: T.muted, fontSize: "0.95rem" }}>
              {registrations.length} Registrations • {allIndividuals.length} Total Individuals
            </p>
          </div>

          <div style={{ 
            display: "flex", 
            backgroundColor: T.white, 
            padding: "4px", 
            borderRadius: "12px",
            border: `1px solid ${T.border}`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
          }}>
            <button 
              onClick={() => setViewMode("registrations")}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: viewMode === "registrations" ? T.green : "transparent",
                color: viewMode === "registrations" ? "#fff" : T.slate
              }}
            >
              Registrations
            </button>
            <button 
              onClick={() => setViewMode("individuals")}
              style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s",
                backgroundColor: viewMode === "individuals" ? T.green : "transparent",
                color: viewMode === "individuals" ? "#fff" : T.slate
              }}
            >
              Individuals
            </button>
          </div>
        </div>

        {error && (
          <div style={{ 
            padding: "16px", 
            backgroundColor: T.redBg, 
            border: `1px solid ${T.redB}`, 
            borderRadius: "12px", 
            color: T.red,
            fontSize: "0.9rem",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <span>⚠️</span> {error}
          </div>
        )}

        {registrations.length === 0 ? (
          <div style={{ 
            textAlign: "center", 
            padding: "80px 20px", 
            backgroundColor: T.white, 
            borderRadius: "24px",
            border: `1px dashed ${T.border}`
          }}>
            <p style={{ fontSize: "3rem", margin: "0 0 16px" }}>👥</p>
            <h3 style={{ margin: "0 0 8px", color: T.ink, fontSize: "1.2rem" }}>No registrations yet</h3>
            <p style={{ margin: 0, color: T.muted }}>Wait for users to register for your event.</p>
          </div>
        ) : (
          <div style={{ 
            backgroundColor: T.white, 
            borderRadius: "20px", 
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
            animation: "fadeIn 0.5s ease-out 0.1s both"
          }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8fafc", borderBottom: `1px solid ${T.border}` }}>
                  <th style={{ padding: "16px 20px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Participant / Team</th>
                  <th style={{ padding: "16px 20px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Contact Info</th>
                  <th style={{ padding: "16px 20px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>College</th>
                  <th style={{ padding: "16px 20px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</th>
                  <th style={{ padding: "16px 20px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em" }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {viewMode === "registrations" ? (
                  registrations.map((reg, i) => (
                    <tr key={reg._id} style={{ borderBottom: i < registrations.length - 1 ? `1px solid ${T.border}` : "none" }}>
                      <td style={{ padding: "16px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ 
                            width: "36px", 
                            height: "36px", 
                            borderRadius: "10px", 
                            backgroundColor: reg.registrationType === "team" ? T.blueBg : T.greenBg,
                            color: reg.registrationType === "team" ? T.blue : T.green,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.1rem"
                          }}>
                            {reg.registrationType === "team" ? "👥" : "👤"}
                          </div>
                          <div>
                            <p style={{ margin: 0, fontWeight: 700, color: T.ink, fontSize: "0.95rem" }}>
                              {reg.registrationType === "team" ? reg.teamName : reg.registeredBy?.name}
                            </p>
                            <p style={{ margin: 0, fontSize: "0.75rem", color: T.muted }}>
                              {reg.registrationType === "team" ? `${reg.teamMembers.length} members` : "Solo Entry"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "16px 20px" }}>
                        <p style={{ margin: 0, fontSize: "0.85rem", color: T.ink }}>{reg.registeredBy?.email}</p>
                        <p style={{ margin: 0, fontSize: "0.75rem", color: T.muted }}>{reg.participantInfo?.phone || reg.registeredBy?.phone || "No phone"}</p>
                      </td>
                      <td style={{ padding: "16px 20px", fontSize: "0.85rem", color: T.slate }}>
                        {reg.participantInfo?.college || reg.teamMembers[0]?.college || "N/A"}
                      </td>
                      <td style={{ padding: "16px 20px" }}>
                        <span style={{ 
                          fontSize: "0.65rem", 
                          fontWeight: 800, 
                          padding: "4px 10px", 
                          borderRadius: "20px", 
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          backgroundColor: reg.status === "confirmed" ? T.greenBg : T.amberBg,
                          color: reg.status === "confirmed" ? T.green : T.amber,
                          border: `1px solid ${reg.status === "confirmed" ? T.greenB : T.amberB}`
                        }}>
                          {reg.status}
                        </span>
                      </td>
                      <td style={{ padding: "16px 20px", fontSize: "0.8rem", color: T.muted }}>
                        {formatDate(reg.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  allIndividuals.map((ind, i) => (
                    <tr key={i} style={{ borderBottom: i < allIndividuals.length - 1 ? `1px solid ${T.border}` : "none" }}>
                      <td style={{ padding: "16px 20px" }}>
                        <p style={{ margin: 0, fontWeight: 700, color: T.ink, fontSize: "0.95rem" }}>{ind.name}</p>
                        <p style={{ margin: 0, fontSize: "0.72rem", color: T.blue, fontWeight: 600 }}>{ind.type}</p>
                      </td>
                      <td style={{ padding: "16px 20px" }}>
                        <p style={{ margin: 0, fontSize: "0.85rem", color: T.ink }}>{ind.email}</p>
                        <p style={{ margin: 0, fontSize: "0.75rem", color: T.muted }}>{ind.phone}</p>
                      </td>
                      <td style={{ padding: "16px 20px", fontSize: "0.85rem", color: T.slate }}>
                        {ind.college}
                      </td>
                      <td style={{ padding: "16px 20px" }}>
                         <span style={{ 
                          fontSize: "0.65rem", 
                          fontWeight: 800, 
                          padding: "4px 10px", 
                          borderRadius: "20px", 
                          textTransform: "uppercase",
                          backgroundColor: ind.status === "confirmed" ? T.greenBg : T.amberBg,
                          color: ind.status === "confirmed" ? T.green : T.amber,
                          border: `1px solid ${ind.status === "confirmed" ? T.greenB : T.amberB}`
                        }}>
                          {ind.status}
                        </span>
                      </td>
                      <td style={{ padding: "16px 20px", fontSize: "0.8rem", color: T.muted }}>
                        {formatDate(ind.date)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

