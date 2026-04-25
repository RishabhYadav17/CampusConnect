import React from "react";

function ResultRow({ entry, index, onRemove, T }) {
  const isMedal = index < 3;
  
  return (
    <div style={{ 
      backgroundColor: T.white, 
      borderRadius: 20, 
      border: `1px solid ${T.border}`, 
      padding: 20, 
      marginBottom: 12,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
      transition: "all 0.2s",
      animation: "fadeIn 0.4s ease-out"
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Position Icon */}
          <div style={{ 
            width: 40, 
            height: 40, 
            borderRadius: 12, 
            background: isMedal 
              ? [
                  "linear-gradient(135deg,#fbbf24,#d97706)", 
                  "linear-gradient(135deg,#cbd5e1,#94a3b8)", 
                  "linear-gradient(135deg,#fb923c,#ea580c)"
                ][index]
              : "#f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: isMedal ? "1.2rem" : "0.9rem",
            fontWeight: 800,
            color: isMedal ? "#fff" : T.slate,
            boxShadow: isMedal ? "0 4px 10px rgba(0,0,0,0.15)" : "none"
          }}>
            {isMedal ? ["🥇", "🥈", "🥉"][index] : index + 1}
          </div>

          <div>
            <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: 800, color: T.ink, fontFamily: "'Sora', sans-serif" }}>
              {entry.participantName || "Anonymous Participant"}
            </p>
            {entry.teamName && (
               <p style={{ margin: "2px 0 0", fontSize: "0.65rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'JetBrains Mono', monospace" }}>
                 Team: {entry.teamName}
               </p>
            )}
          </div>
        </div>

        {onRemove && (
          <button 
            type="button" 
            onClick={onRemove}
            style={{ width: 28, height: 28, borderRadius: 8, border: "none", backgroundColor: T.redBg, color: T.red, cursor: "pointer", fontSize: "0.8rem", display: "flex", alignItems: "center", justifyCenter: "center" }}
          >
            ✕
          </button>
        )}
      </div>

      <input type="hidden" name={`results[${index}][registration]`} value={entry.registration} />
      <input type="hidden" name={`results[${index}][participantName]`} value={entry.participantName} />
      <input type="hidden" name={`results[${index}][teamName]`} value={entry.teamName || ""} />

      {/* Input Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
         <FieldBlock label="Position" name={`results[${index}][position]`} val={entry.position} type="number" T={T} />
         <FieldBlock label="Label" name={`results[${index}][positionLabel]`} val={entry.positionLabel} T={T} />
         <FieldBlock label="Score / Points" name={`results[${index}][score]`} placeholder="e.g. 50/50" T={T} />
         <FieldBlock label="Reward" name={`results[${index}][reward]`} placeholder="e.g. ₹500" T={T} />
         <FieldBlock label="Remarks" name={`results[${index}][remarks]`} placeholder="..." T={T} />
      </div>
    </div>
  );
}

const FieldBlock = ({ label, name, val, placeholder, type = "text", T }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <label style={{ fontSize: "0.62rem", fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "'JetBrains Mono', monospace" }}>
      {label}
    </label>
    <input 
      type={type}
      name={name}
      defaultValue={val}
      placeholder={placeholder}
      style={{ 
        width: "100%", 
        padding: "10px 14px", 
        borderRadius: 10, 
        border: `1.5px solid ${T.border}`, 
        backgroundColor: "#f8fafc", 
        fontSize: "0.85rem", 
        color: T.ink, 
        outline: "none", 
        boxSizing: "border-box",
        transition: "all 0.2s"
      }}
      onFocus={(e) => { e.target.style.borderColor = T.amber; e.target.style.backgroundColor = "#fff"; }}
      onBlur={(e) => { e.target.style.borderColor = T.border; e.target.style.backgroundColor = "#f8fafc"; }}
    />
  </div>
);

export default React.memo(ResultRow);
