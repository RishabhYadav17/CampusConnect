import React from "react";

export default function Loader({ fullScreen = false }) {
  const loaderCore = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{
        display: "flex",
        gap: 8,
        alignItems: "center"
      }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: 12,
              height: 12,
              backgroundColor: "#16a34a",
              borderRadius: "50%",
              animation: `bounce 1.4s infinite ease-in-out both`,
              animationDelay: `${i * 0.16}s`,
              boxShadow: "0 0 10px rgba(22,163,74,0.4)"
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <span style={{ 
        fontFamily: "'Sora', sans-serif", 
        fontSize: "0.85rem", 
        fontWeight: 600, 
        color: "#64748b",
        letterSpacing: "0.05em",
        textTransform: "uppercase"
      }}>
        Loading
      </span>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "rgba(248, 250, 252, 0.8)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          zIndex: 9999
        }}
      >
        {loaderCore}
      </div>
    );
  }
  
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "64px 0" }}>
      {loaderCore}
    </div>
  );
}
