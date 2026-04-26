import React from "react";

export default function Loader({ fullScreen = false }) {
  if (fullScreen) {
    return (
      <div
        className="fixed inset-0 flex items-center justify-center"
        style={{ backgroundColor: "#0a0a0f" }}
      >
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-10 h-10 rounded-full border-2 animate-spin"
            style={{ borderColor: "#e8a820", borderTopColor: "transparent" }}
          />
          <span className="section-label">Loading…</span>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center py-16">
      <div
        className="w-8 h-8 rounded-full border-2 animate-spin"
        style={{ borderColor: "#e8a820", borderTopColor: "transparent" }}
      />
    </div>
  );
}
