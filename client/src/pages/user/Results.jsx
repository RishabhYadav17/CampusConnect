import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getResultByEvent } from "../../services/resultService";

const T = {
  green: "#16a34a",
  muted: "#94a3b8",
  border: "#e2e8f0",
};

/* ───────── POSITION CONFIG ───────── */
const POSITION_CONFIG = [
  { pos: "1st", icon: "🥇" },
  { pos: "2nd", icon: "🥈" },
  { pos: "3rd", icon: "🥉" },
];

/* ───────── PODIUM ───────── */
function Podium({ results }) {
  const order = [1, 0, 2]; // Silver, Gold, Bronze

  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
      {order.map((idx) => {
        const r = results[idx];
        if (!r) return null;

        const cfg = POSITION_CONFIG[idx];

        return (
          <div key={idx} style={{ textAlign: "center" }}>
            <div style={{ fontSize: "2rem" }}>{cfg.icon}</div>
            <p>{r.participantName}</p>
            {r.score && (
              <p style={{ fontSize: "0.8rem", color: T.muted }}>
                {r.score}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ───────── RESULT CARD ───────── */
function ResultCard({ result, index }) {
  const cfg = POSITION_CONFIG[index];

  return (
    <div
      style={{
        padding: 16,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
      }}
    >
      <h3>
        {cfg ? cfg.icon : result.positionLabel} {result.participantName}
      </h3>

      {result.score && <p>📊 {result.score}</p>}
      {result.reward && <p>🎁 {result.reward}</p>}
      {result.remarks && <p>💬 "{result.remarks}"</p>}
    </div>
  );
}

/* ───────── MAIN ───────── */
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

        const mappedResults = (result.entries || [])
          .map((entry) => ({
            position: entry.position || 0,

            positionLabel:
              entry.positionLabel ||
              `${entry.position}${
                entry.position === 1
                  ? "st"
                  : entry.position === 2
                  ? "nd"
                  : entry.position === 3
                  ? "rd"
                  : "th"
              }`,

            participantName: entry.teamName
              ? `${entry.teamName} (${entry.participantName || ""})`
              : entry.participantName || "Unknown",

            score: entry.score || "",
            remarks: entry.remarks || "",
            reward: entry.reward || "",
          }))
          .sort((a, b) => a.position - b.position);

        setData({
          event: result.event || {},
          results: mappedResults,
          declaredOn: result.declaredAt
            ? new Date(result.declaredAt).toDateString()
            : "Recently",
          organizer: result.declaredBy || {},
        });

        setLoading(false);
      })
      .catch(() => {
        setError("Results not yet declared.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  if (error || !data) {
    return (
      <div style={{ textAlign: "center", marginTop: 80 }}>
        <h2>Results Not Yet Declared</h2>
        <p>{error}</p>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const { event, results, declaredOn, organizer } = data;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      {/* HEADER */}
      <div style={{ marginBottom: 30 }}>
        <h1>{event?.title || "Event"}</h1>
        <p>{event?.category || ""}</p>

        {(event?.venue?.name || event?.venue?.city) && (
          <p>
            📍 {event?.venue?.name || ""} {event?.venue?.city || ""}
          </p>
        )}

        <p>📅 Declared: {declaredOn}</p>
      </div>

      {/* PODIUM */}
      {results.length >= 2 && (
        <div style={{ marginBottom: 30 }}>
          <h2>🏆 Podium</h2>
          <Podium results={results} />
        </div>
      )}

      {/* RESULTS */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {results.map((r, i) => (
          <ResultCard key={i} result={r} index={i} />
        ))}
      </div>

      {/* ORGANIZER */}
      <div style={{ marginTop: 40 }}>
        <p style={{ fontSize: "0.8rem", color: T.muted }}>
          Organized / Declared by
        </p>

        <p style={{ fontWeight: "bold" }}>
          {organizer?.name || "Organizer"}
        </p>

        {organizer?.collegeName && (
          <p style={{ fontSize: "0.85rem", color: T.muted }}>
            {organizer.collegeName}
          </p>
        )}
      </div>

      {/* NAV */}
      <div style={{ marginTop: 20 }}>
        <Link to="/home">← Back to Events</Link>
      </div>
    </div>
  );
}