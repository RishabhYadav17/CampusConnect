import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventRegistrations } from "../../services/registrationService.js";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

const T = {
  green: "#16a34a",
  greenB: "#bcf0da",
  greenBg: "#f0fdf4",
  amber: "#d97706",
  amberB: "#fde68a",
  amberBg: "#fffbeb",
  red: "#dc2626",
  redB: "#fecaca",
  redBg: "#fef2f2",
  blue: "#2563eb",
  blueB: "#bfdbfe",
  blueBg: "#eff6ff",
  slate: "#475569",
  muted: "#64748b",
  border: "#e2e8f0",
  ink: "#0f172a",
  white: "#ffffff",
};

const POSITION_LABELS = ["Winner", "Runner Up", "2nd Runner Up", "Finalist", "Special Mention"];

export default function DeclareResult() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState("");
  const [mediaLinks, setMediaLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getEventRegistrations(eventId)
      .then((res) => {
        const regs = res.data?.registrations || [];
        const active = regs.filter(r => r.status !== "cancelled");
        setEntries(active.map((reg, index) => ({
          registration: reg._id,
          participantName: reg.registeredBy?.name || "Unknown",
          teamName: reg.teamName || "",
          position: index + 1,
          positionLabel: POSITION_LABELS[index] || "Ranked",
          score: "",
          reward: "",
          remarks: ""
        })));
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  const addManualEntry = () => {
    setEntries([...entries, {
      registration: "manual", // Backend will ignore manual entries without real registration ID
      participantName: "",
      teamName: "",
      position: entries.length + 1,
      positionLabel: "Special Mention",
      score: "",
      reward: "",
      remarks: ""
    }]);
  };

  const removeEntry = (index) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  const handleEntryChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const addMediaLink = () => {
    setMediaLinks([...mediaLinks, { label: "", url: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Filter out entries that aren't real registrations if that's your business logic, 
    // or allow manual ones if the backend supports it. Usually, results need a registration.
    const finalEntries = entries
      .filter(e => e.registration !== "manual")
      .map(e => ({
        ...e,
        position: Number(e.position)
      }));

    if (finalEntries.length === 0) {
      setError("At least one valid participant must be ranked.");
      return;
    }

    setSaving(true);
    try {
      await axiosInstance.post("/results", { 
        eventId, 
        entries: finalEntries, 
        summary,
        mediaLinks: mediaLinks.filter(m => m.url)
      });
      navigate("/organizer/dashboard");
    } catch (err) {
      setError(getError(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
        .row-animate { animation: fadeUp 0.3s ease-out both; }
      `}</style>

      {/* Header */}
      <div style={{ backgroundColor: T.white, borderBottom: `1px solid ${T.border}`, padding: "24px 0", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800, color: T.ink, fontFamily: "'Sora', sans-serif" }}>
              🏆 Results Declaration
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: T.muted }}>
              Official wrap-up and leaderboard generation
            </p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
             <button type="button" onClick={() => navigate(-1)} style={{ padding: "10px 20px", borderRadius: 12, border: `1px solid ${T.border}`, background: "none", cursor: "pointer", fontWeight: 600 }}>
               Go Back
             </button>
             <button onClick={handleSubmit} disabled={saving} style={{ padding: "10px 24px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#fff", fontWeight: 800, cursor: "pointer", boxShadow: "0 4px 12px rgba(217,119,6,0.25)" }}>
               {saving ? "Publishing..." : "Finalize & Publish"}
             </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "32px auto", padding: "0 28px 80px" }}>
        
        {/* Entries Section */}
        <div style={{ marginBottom: 40 }}>
           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
             <h2 style={{ margin: 0, fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                1. Leaderboard & Ranks
             </h2>
             <button onClick={addManualEntry} style={{ fontSize: "0.8rem", fontWeight: 700, color: T.blue, background: "none", border: "none", cursor: "pointer" }}>
               + Add Row
             </button>
           </div>

           <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {entries.map((entry, idx) => (
                <div key={idx} className="row-animate" style={{ backgroundColor: T.white, borderRadius: 20, border: `1px solid ${T.border}`, padding: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.02)", animationDelay: `${idx * 0.05}s` }}>
                   <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: idx < 3 ? T.amberBg : "#f1f5f9", color: idx < 3 ? T.amber : T.slate, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1.2rem", flexShrink: 0 }}>
                         {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : idx + 1}
                      </div>

                      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 16 }}>
                         <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: "0.65rem", fontWeight: 700, color: T.muted, textTransform: "uppercase" }}>Name / Team</label>
                            <input 
                              readOnly={entry.registration !== "manual"}
                              value={entry.teamName ? `${entry.teamName} (${entry.participantName})` : entry.participantName}
                              style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.9rem", backgroundColor: entry.registration === "manual" ? "white" : "#f8fafc" }}
                            />
                         </div>
                         <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: "0.65rem", fontWeight: 700, color: T.muted, textTransform: "uppercase" }}>Rank Label</label>
                            <input 
                              value={entry.positionLabel}
                              onChange={(e) => handleEntryChange(idx, "positionLabel", e.target.value)}
                              placeholder="Winner"
                              style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.9rem" }}
                            />
                         </div>
                         <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: "0.65rem", fontWeight: 700, color: T.muted, textTransform: "uppercase" }}>Score</label>
                            <input 
                              value={entry.score}
                              onChange={(e) => handleEntryChange(idx, "score", e.target.value)}
                              placeholder="12.5s"
                              style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.9rem" }}
                            />
                         </div>
                         <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            <label style={{ fontSize: "0.65rem", fontWeight: 700, color: T.muted, textTransform: "uppercase" }}>Reward</label>
                            <input 
                              value={entry.reward}
                              onChange={(e) => handleEntryChange(idx, "reward", e.target.value)}
                              placeholder="Gold Medal"
                              style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.9rem" }}
                            />
                         </div>
                      </div>

                      <button onClick={() => removeEntry(idx)} style={{ padding: "8px", color: T.red, background: "none", border: "none", cursor: "pointer" }}>✕</button>
                   </div>

                   <div style={{ marginTop: 16 }}>
                      <textarea 
                        value={entry.remarks}
                        onChange={(e) => handleEntryChange(idx, "remarks", e.target.value)}
                        placeholder="Internal remarks for participant..."
                        style={{ width: "100%", padding: "10px", borderRadius: 8, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.85rem", height: 40, resize: "none" }}
                      />
                   </div>
                </div>
              ))}
              {entries.length === 0 && (
                <div style={{ padding: 40, textAlign: "center", border: `1.5px dashed ${T.border}`, borderRadius: 20, color: T.muted }}>
                   No participants found. Add manual entries if needed.
                </div>
              )}
           </div>
        </div>

        {/* Summary & Media Section */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 32 }}>
           <div>
              <h2 style={{ margin: "0 0 16px", fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                2. Event Summary
              </h2>
              <textarea 
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Official wrap-up... highlights, stats, and closing remarks."
                style={{ width: "100%", height: 200, padding: 24, borderRadius: 24, border: `1px solid ${T.border}`, backgroundColor: T.white, outline: "none", resize: "none", fontSize: "0.95rem", lineHeight: 1.6 }}
              />
           </div>

           <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h2 style={{ margin: 0, fontSize: "0.75rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  3. Media Links
                </h2>
                <button onClick={addMediaLink} style={{ fontSize: "0.8rem", color: T.blue, background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}>
                  + Add Link
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                 {mediaLinks.map((link, idx) => (
                   <div key={idx} style={{ display: "flex", gap: 8 }}>
                      <input 
                        placeholder="Label (e.g. Highlights)" 
                        value={link.label}
                        onChange={(e) => {
                          const updated = [...mediaLinks];
                          updated[idx].label = e.target.value;
                          setMediaLinks(updated);
                        }}
                        style={{ flex: 1, padding: "10px", borderRadius: 10, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.85rem" }}
                      />
                      <input 
                        placeholder="URL" 
                        value={link.url}
                        onChange={(e) => {
                          const updated = [...mediaLinks];
                          updated[idx].url = e.target.value;
                          setMediaLinks(updated);
                        }}
                        style={{ flex: 2, padding: "10px", borderRadius: 10, border: `1px solid ${T.border}`, outline: "none", fontSize: "0.85rem" }}
                      />
                   </div>
                 ))}
                 {mediaLinks.length === 0 && (
                   <p style={{ fontSize: "0.85rem", color: T.muted }}>No links added yet.</p>
                 )}
              </div>
           </div>
        </div>

        {error && (
          <div style={{ marginTop: 32, padding: "16px", borderRadius: 16, backgroundColor: T.redBg, border: `1px solid ${T.redB}`, color: T.red, fontWeight: 700, textAlign: "center" }}>
            ⚠️ {error}
          </div>
        )}

      </div>
    </div>
  );
}