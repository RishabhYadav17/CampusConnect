import React, { useEffect, useState, useMemo ,useCallback} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventRegistrations } from "../../services/registrationService.js";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

const POSITION_LABELS = ["1st", "2nd", "3rd", "4th", "5th"];

/* ───────── ROW COMPONENT (CRITICAL FIX) ───────── */
const EntryRow = React.memo(({ entry, reg, updateEntry }) => {
  const [local, setLocal] = useState(entry);

  const isTeam = reg?.registrationType === "team";

  
const handleChange = (field, value) => {
  setLocal((prev) => ({ ...prev, [field]: value }));
  
};
  return (
    <div className="card flex flex-col gap-3">
      <p className="text-white font-semibold">
        {local.participantName}
      </p>

      {isTeam && (
        <p className="text-xs text-gray-400">
          👥 Team: {local.teamName || "—"} ·{" "}
          {reg?.teamMembers ? reg.teamMembers.length + 1 : "?"} members
        </p>
      )}

      <input
        type="number"
        value={local.position}
        onChange={(e) =>
          handleChange("position", Number(e.target.value) || 1)
        }
        className="input-field"
        placeholder="Position (e.g. 1)"
      />

      <input
        type="text"
        value={local.positionLabel}
        onChange={(e) =>
          handleChange("positionLabel", e.target.value)
        }
        className="input-field"
        placeholder="Position Label (e.g. 1st Place)"
      />

      <input
        type="text"
        value={local.score}
        onChange={(e) => handleChange("score", e.target.value)}
onBlur={() =>
  updateEntry(entry.registration, "score", local.score)
}
        className="input-field"
        placeholder="Score (e.g. 95/100, 10s)"
      />

      <input
        type="text"
        value={local.remarks}
        onChange={(e) =>
          handleChange("remarks", e.target.value)
        }
        className="input-field"
        placeholder="Remarks (e.g. Outstanding performance)"
      />

      <input
        type="text"
        value={local.reward}
        onChange={(e) =>
          handleChange("reward", e.target.value)
        }
        className="input-field"
        placeholder="Reward (e.g. Trophy, ₹1000)"
      />
    </div>
  );
});

export default function DeclareResult() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [registrations, setRegistrations] = useState([]);
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  /* ───────── FETCH DATA ───────── */
  useEffect(() => {
    getEventRegistrations(eventId)
      .then((res) => {
        const regs = res.data?.registrations || [];

        const confirmed = Array.isArray(regs)
          ? regs.filter((r) => r.status === "confirmed")
          : [];

        setRegistrations(confirmed);

        setEntries(
          confirmed.map((reg, index) => ({
            registration: String(reg._id),
            participantName: reg.registeredBy?.name || "",
            teamName: reg.teamName || "",
            position: index + 1,
            positionLabel:
              POSITION_LABELS[index] || `${index + 1}th`,
            score: "",
            remarks: "",
            reward: "",
          }))
        );
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  /* ───────── FAST LOOKUP (NO .find()) ───────── */
  const registrationMap = useMemo(() => {
    const map = {};
    registrations.forEach((r) => {
      map[String(r._id)] = r;
    });
    return map;
  }, [registrations]);

  /* ───────── UPDATE ENTRY (NO FREEZE) ───────── */
  const updateEntry = useCallback((registrationId, field, value) => {
  setEntries((prev) => {
    const index = prev.findIndex(
      (e) => e.registration === registrationId
    );
    if (index === -1) return prev;

    const updated = [...prev];
    updated[index] = { ...updated[index], [field]: value };

    return updated;
  });
}, []);

  /* ───────── SUBMIT ───────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (entries.some((e) => !e.position)) {
      setError("Please assign positions.");
      return;
    }

    setSaving(true);

    try {
      await axiosInstance.post("/results", {
        eventId,
        entries,
        summary,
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
    <div className="min-h-screen pt-24 px-6 pb-16 max-w-3xl mx-auto">
      <h1 className="text-3xl mb-6 text-white">
        Declare Results
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {entries.map((entry, i) => (
          <EntryRow
            key={entry.registration}
            entry={entry}
            index={i}
            reg={registrationMap[entry.registration] || {}}
            updateEntry={updateEntry}
          />
        ))}

        <textarea
          className="input-field"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Event summary"
        />

        {error && <p className="text-red-400">{error}</p>}

        <div className="flex gap-3 mt-4">
          <button
            type="button"
            className="btn-ghost flex-1"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary flex-1"
          >
            {saving ? "Saving…" : "Declare Results"}
          </button>
        </div>
      </form>
    </div>
  );
}