import React, { useEffect } from "react";

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{
        backgroundColor: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(4px)",
      }}
      onClick={onClose}
    >
      <div
        className="glass-card p-8 w-full max-w-lg"
        style={{ border: "1px solid #2a2a3d" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl" style={{ color: "#fdfaf4" }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{ color: "#3d3d5c", fontSize: "1.2rem" }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
