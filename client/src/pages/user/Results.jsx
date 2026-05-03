import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getResultByEvent } from "../../services/resultService";
import Loader from "../../components/common/Loader";

const T = {
  green: "#16a34a",
  greenB: "#bcf0da",
  greenBg: "#f0fdf4",
  amber: "#d97706",
  amberB: "#fde68a",
  amberBg: "#fffbeb",
  slate: "#475569",
  muted: "#64748b",
  border: "#e2e8f0",
  ink: "#0f172a",
  background: "#0a0f1e", // Dark theme background
  surface: "#111827",
  white: "#ffffff",
};

export default function Results() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getResultByEvent(id)
      .then((res) => {
        const result = res.data?.result || res;
        setData({
          event: result.event || {},
          results: (result.entries || []).sort((a, b) => a.position - b.position),
          summary: result.summary,
          media: result.mediaLinks || [],
          declaredAt: result.declaredAt,
          organizer: result.declaredBy || {},
        });
      })
      .catch((err) => {
        setError("Results are not yet declared for this event.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;

  if (error || !data) {
    return (
      <div style={{ minHeight: "100vh", backgroundColor: T.background, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ textAlign: "center", maxWidth: 400 }}>
           <div style={{ fontSize: "4rem", marginBottom: 20 }}>🏆</div>
           <h2 style={{ color: "white", fontSize: "1.8rem", fontWeight: 800, marginBottom: 12, fontFamily: "'Sora', sans-serif" }}>Stay Tuned!</h2>
           <p style={{ color: T.muted, marginBottom: 32 }}>{error}</p>
           <button onClick={() => navigate(-1)} style={{ padding: "12px 32px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#16a34a,#4ade80)", color: "white", fontWeight: 700, cursor: "pointer" }}>
             Go Back
           </button>
        </div>
      </div>
    );
  }

  const { event, results, summary, media } = data;
  const podium = results.slice(0, 3);
  const others = results.slice(3);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: T.background, color: "white", fontFamily: "'DM Sans', sans-serif", padding: "100px 24px 80px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: translateY(0) } }
        .fade-in { animation: fadeIn 0.5s ease-out both; }
      `}</style>

      <div style={{ maxWidth: 1000, margin: "0 auto" }} className="fade-in">
        
        {/* Header section with glassmorphism */}
        <div style={{ 
          padding: "48px 40px", 
          borderRadius: 32, 
          background: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          marginBottom: 48,
          position: "relative",
          overflow: "hidden"
        }}>
           <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, background: T.green, opacity: 0.1, filter: "blur(80px)", borderRadius: "50%" }} />
           
           <span style={{ fontSize: "0.75rem", fontWeight: 800, color: T.green, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, display: "block" }}>
             {event.category || "Tournament"} Results
           </span>
           <h1 style={{ fontSize: "3rem", fontWeight: 800, margin: 0, fontFamily: "'Sora', sans-serif", letterSpacing: "-0.02em" }}>
             {event.title}
           </h1>
           
           {summary && (
             <p style={{ marginTop: 24, fontSize: "1.1rem", lineHeight: 1.7, color: "#9ca3af", maxWidth: 700 }}>
               "{summary}"
             </p>
           )}
        </div>

        {/* Podium section */}
        {podium.length > 0 && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 20, marginBottom: 60, height: 280 }}>
             {/* 2nd place */}
             {podium[1] && (
               <div style={{ flex: 1, textAlign: "center", animationDelay: "0.2s" }} className="fade-in">
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#94a3b8", marginBottom: 12 }}>
                    {podium[1].registration?.teamName || podium[1].registration?.registeredBy?.name || "Participant"}
                  </div>
                  <div style={{ height: 120, background: "linear-gradient(to top, rgba(148,163,184,0.1), rgba(148,163,184,0.3))", borderRadius: "16px 16px 0 0", borderTop: "3px solid #94a3b8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "2rem", fontWeight: 800, opacity: 0.4 }}>2</span>
                  </div>
               </div>
             )}
             {/* 1st place */}
             {podium[0] && (
               <div style={{ flex: 1.2, textAlign: "center" }} className="fade-in">
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: T.amber, marginBottom: 16 }}>
                    {podium[0].registration?.teamName || podium[0].registration?.registeredBy?.name || "Participant"}
                  </div>
                  <div style={{ height: 180, background: "linear-gradient(to top, rgba(245,158,11,0.1), rgba(245,158,11,0.3))", borderRadius: "20px 20px 0 0", borderTop: "4px solid #f59e0b", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "3rem", fontWeight: 800, opacity: 0.5 }}>1</span>
                  </div>
               </div>
             )}
             {/* 3rd place */}
             {podium[2] && (
               <div style={{ flex: 1, textAlign: "center", animationDelay: "0.4s" }} className="fade-in">
                  <div style={{ fontSize: "1rem", fontWeight: 800, color: "#b45309", marginBottom: 10 }}>
                    {podium[2].registration?.teamName || podium[2].registration?.registeredBy?.name || "Participant"}
                  </div>
                  <div style={{ height: 80, background: "linear-gradient(to top, rgba(180,83,9,0.1), rgba(180,83,9,0.3))", borderRadius: "16px 16px 0 0", borderTop: "3px solid #b45309", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "1.5rem", fontWeight: 800, opacity: 0.4 }}>3</span>
                  </div>
               </div>
             )}
          </div>
        )}

        {/* Detailed Leaderboard */}
        <div style={{ background: T.surface, borderRadius: 24, padding: 32, border: "1px solid rgba(255,255,255,0.05)" }}>
           <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 24 }}>Full Leaderboard</h3>
           <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {results.map((r, i) => (
                <div key={i} style={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center", 
                  padding: "16px 24px", 
                  borderRadius: 16, 
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)"
                }}>
                   <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                      <span style={{ width: 24, fontWeight: 800, color: i < 3 ? T.amber : T.muted }}>{i + 1}</span>
                      <div>
                         <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                           {r.registration?.teamName || r.registration?.registeredBy?.name || "Participant"}
                         </div>
                         <div style={{ fontSize: "0.75rem", color: T.muted }}>{r.positionLabel}</div>
                      </div>
                   </div>
                   <div style={{ textAlign: "right" }}>
                      {r.score && <div style={{ fontWeight: 800, color: T.green }}>{r.score}</div>}
                      {r.reward && <div style={{ fontSize: "0.75rem", color: T.amber }}>{r.reward}</div>}
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Media section */}
        {media.length > 0 && (
          <div style={{ marginTop: 48 }}>
             <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 20 }}>Event Media</h3>
             <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                {media.map((m, i) => (
                  <a key={i} href={m.url} target="_blank" rel="noopener noreferrer" style={{ 
                    padding: "12px 20px", 
                    borderRadius: 12, 
                    backgroundColor: "rgba(255,255,255,0.05)", 
                    textDecoration: "none", 
                    color: "white", 
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    border: `1px solid ${T.border}33`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8
                  }}>
                    <span>🔗</span> {m.label}
                  </a>
                ))}
             </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 60 }}>
           <Link to="/home" style={{ color: T.green, fontWeight: 700, textDecoration: "none" }}>← Back to Home</Link>
        </div>

      </div>
    </div>
  );
}