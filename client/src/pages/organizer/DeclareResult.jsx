import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEventParticipants } from "../../services/registrationService.js";
import axiosInstance from "../../utils/axiosInstance.js";
import { getError } from "../../utils/helpers.js";
import Loader from "../../components/common/Loader.jsx";

export default function DeclareResult() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [participants, setParticipants] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getEventParticipants(eventId)
      .then((res) => {
        const p = res.data?.participants || res.data || [];
        setParticipants(p);
        setResults(
          p.map((pt) => ({
            userId: pt.user?._id,
            name: pt.user?.name,
            position: "",
          })),
        );
      })
      .catch((err) => setError(getError(err)))
      .finally(() => setLoading(false));
  }, [eventId]);

  const handlePosition = (userId, value) => {
    setResults((prev) =>
      prev.map((r) => (r.userId === userId ? { ...r, position: value } : r)),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axiosInstance.post(`/results/${eventId}`, { results });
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
      <div className="mb-10">
        <span className="section-label">Organizer</span>
        <h1 className="text-4xl mt-2" style={{ color: "#fdfaf4" }}>
          Declare Results
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {results.map((r) => (
          <div key={r.userId} className="card flex items-center gap-4">
            <p
              className="flex-1 text-sm font-medium"
              style={{ color: "#fdfaf4" }}
            >
              {r.name}
            </p>
            <input
              className="input-field"
              style={{ width: "180px" }}
              type="text"
              placeholder="e.g. 1st Place / Winner"
              value={r.position}
              onChange={(e) => handlePosition(r.userId, e.target.value)}
            />
          </div>
        ))}

        {error && (
          <p
            className="text-sm rounded-lg px-4 py-3"
            style={{
              backgroundColor: "rgba(239,68,68,0.1)",
              color: "#f87171",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            {error}
          </p>
        )}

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
            style={{ opacity: saving ? 0.6 : 1 }}
          >
            {saving ? "Saving…" : "Declare Results"}
          </button>
        </div>
      </form>
    </div>
  );
}
