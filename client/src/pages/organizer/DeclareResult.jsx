import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventRegistrations } from "../../services/registrationService.js";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";
import ResultRow from "./ResultRow.jsx";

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

const POSITION_LABELS = ["Winner", "Runner Up", "2nd Runner Up", "Special Mention", "Participation"];

export default function DeclareResult() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [participants, setParticipants] = useState([]);
  const [manualRows, setManualRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getEventRegistrations(eventId)
      .then((res) => {
        const regs = res.data?.registrations || [];
        const active = regs.filter(r => r.status !== "cancelled");
        setParticipants(active.map((reg, index) => ({
          registration: String(reg._id),
          participantName: reg.registeredBy?.name || "Unknown Participant",
          teamName: reg.teamName || "",
          position: index + 1,
          positionLabel: POSITION_LABELS[index] || "Ranked",
        })));
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  const addManualRow = () => {
    setManualRows([...manualRows, { 
      registration: `manual-${Date.now()}`, 
      participantName: "", 
      position: participants.length + manualRows.length + 1,
      positionLabel: "Manual Entry" 
    }]);
  };

  const removeManualRow = (id) => {
    setManualRows(manualRows.filter(r => r.registration !== id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.currentTarget);
    const summary = formData.get("summary");
    
    const entriesMap = {};
    for (let [key, value] of formData.entries()) {
      const match = key.match(/results\[(\d+)\]\[(\w+)\]/);
      if (match) {
        const idx = match[1];
        const field = match[2];
        if (!entriesMap[idx]) entriesMap[idx] = {};
        entriesMap[idx][field] = value;
      }
    }

    const entries = Object.values(entriesMap)
      .filter(entry => entry.registration && !entry.registration.startsWith("manual"))
      .map(v => ({...v, position: Number(v.position)}));

    if (entries.length === 0) {
      setError("Please ensure at least one participant has a valid rank.");
      return;
    }

    setSaving(true);
    try {
      await axiosInstance.post("/results", { eventId, entries, summary });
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
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800;900&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade { animation: fadeIn 0.4s ease-out both; }
      `}</style>

      {/* Header */}
      <div style={{ backgroundColor: T.white, borderBottom: `1px solid ${T.border}`, padding: "20px 0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 900, color: T.ink, fontFamily: "'Sora', sans-serif" }}>
              🏆 Declare Results
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: "0.8rem", color: T.muted, fontWeight: 500 }}>
              Assign positions and serialize the event outcome
            </p>
          </div>
          <button 
            onClick={addManualRow}
            style={{ padding: "10px 18px", borderRadius: 12, backgroundColor: T.blueBg, border: `1.5px solid ${T.blueB}`, color: T.blue, fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
          >
            + Add Manual Entry
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "32px auto", padding: "0 24px" }} className="animate-fade">
        <form onSubmit={handleSubmit} autoComplete="off">
          
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
            <p style={{ margin: "0 0 4px", fontSize: "0.7rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'JetBrains Mono', monospace" }}>
              Ranked Participants ({participants.length + manualRows.length})
            </p>
            
            {participants.length === 0 && manualRows.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center", backgroundColor: T.white, borderRadius: 20, border: `1px dashed ${T.border}` }}>
                <p style={{ fontSize: "2.5rem", margin: "0 0 12px" }}>📋</p>
                <p style={{ margin: 0, fontSize: "0.9rem", color: T.muted, fontWeight: 600 }}>No registrations found.</p>
              </div>
            ) : (
              <>
                {participants.map((entry, i) => (
                  <ResultRow key={entry.registration} entry={entry} index={i} T={T} />
                ))}
                {manualRows.map((entry, i) => (
                  <ResultRow 
                    key={entry.registration} 
                    entry={entry} 
                    index={participants.length + i} 
                    onRemove={() => removeManualRow(entry.registration)} 
                    T={T}
                  />
                ))}
              </>
            )}
          </div>

          {/* Summary Section */}
          <div style={{ backgroundColor: T.white, borderRadius: 24, border: `1px solid ${T.border}`, padding: 32, marginBottom: 40, boxShadow: "0 2px 12px rgba(0,0,0,0.03)" }}>
             <p style={{ margin: "0 0 16px", fontSize: "0.7rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: "'JetBrains Mono', monospace" }}>
                Executive Final Narrative
             </p>
             <textarea 
               name="summary" 
               placeholder="Official wrap-up of the event events, highlights, and final conclusions..."
               style={{ width: "100%", minHeight: 140, padding: 20, borderRadius: 16, backgroundColor: "#f8fafc", border: `1.5px solid ${T.border}`, outline: "none", color: T.ink, fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", boxSizing: "border-box", transition: "all 0.2s", resize: "none" }}
               onFocus={(e) => { e.target.style.borderColor = T.amber; e.target.style.backgroundColor = "#fff"; }}
               onBlur={(e) => { e.target.style.borderColor = T.border; e.target.style.backgroundColor = "#f8fafc"; }}
             />
          </div>

          {error && (
            <div style={{ padding: "14px 18px", borderRadius: 16, backgroundColor: T.redBg, border: `1px solid ${T.redB}`, color: T.red, fontSize: "0.85rem", fontWeight: 600, display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
               <span>⚠️</span> {error}
            </div>
          )}

          {/* Final Actions */}
          <div style={{ display: "flex", gap: 14, marginBottom: 60 }}>
            <button 
              type="button" 
              onClick={() => navigate(-1)} 
              style={{ padding: "14px 32px", borderRadius: 16, border: `1.5px solid ${T.border}`, backgroundColor: T.white, color: T.slate, fontSize: "0.9rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={saving} 
              style={{ flex: 1, padding: "14px", borderRadius: 16, border: "none", background: "linear-gradient(135deg,#f59e0b,#d97706)", color: "#fff", fontSize: "0.9rem", fontWeight: 800, cursor: saving ? "not-allowed" : "pointer", boxShadow: "0 4px 16px rgba(245,158,11,0.3)", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
            >
              {saving ? "Processing Final Records..." : "🏆 Finalize & Publish results"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}