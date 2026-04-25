import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getResultByEvent } from "../../services/resultService";
import { Award, Medal, CheckCircle, Info } from "lucide-react";
import Loader from "../../components/common/Loader";

/* ───────── POSITION CONFIG ───────── */
const POSITION_CONFIG = [
  { pos: "1st", color: "text-yellow-400", border: "border-yellow-400", bg: "bg-yellow-400/20", icon: <Award className="w-10 h-10 text-yellow-400 mx-auto drop-shadow-md" /> },
  { pos: "2nd", color: "text-gray-300", border: "border-gray-300", bg: "bg-gray-300/20", icon: <Award className="w-8 h-8 text-gray-300 mx-auto drop-shadow-md" /> },
  { pos: "3rd", color: "text-amber-700", border: "border-amber-700", bg: "bg-amber-700/20", icon: <Award className="w-8 h-8 text-amber-700 mx-auto drop-shadow-md" /> },
];

/* ───────── PODIUM ───────── */
function Podium({ results }) {
  const order = [1, 0, 2]; // Silver (Left), Gold (Center), Bronze (Right)

  return (
    <div className="flex items-end justify-center w-full gap-4 sm:gap-6 mt-12 mb-16 h-64">
      {order.map((idx) => {
        const r = results[idx];
        if (!r) return <div key={idx} className="w-24 sm:w-32" />; // placeholder to keep alignment

        const cfg = POSITION_CONFIG[idx];
        const isCenter = idx === 0;

        return (
          <div key={idx} className={`relative flex flex-col items-center animate-fade-in-up w-28 sm:w-36`} style={{ animationDelay: `${isCenter ? 0.2 : 0.4}s` }}>
            <div className="mb-3 text-center">
              {cfg.icon}
              <p className={`font-bold mt-2 leading-tight truncate px-1 w-full text-center ${cfg.color} ${isCenter ? 'text-lg' : 'text-md'}`}>
                {r.participantName}
              </p>
              {r.score && (
                <p className="text-xs text-gray-400 font-medium">
                  {r.score}
                </p>
              )}
            </div>

            {/* Podium Block */}
            <div className={`w-full rounded-t-xl overflow-hidden glass shadow-lg flex flex-col items-center justify-start pt-4 transition-all duration-500
              ${isCenter ? 'h-40 bg-gradient-to-t from-yellow-500/10 to-yellow-400/30 border-t-2 border-yellow-400' 
              : idx === 1 ? 'h-28 bg-gradient-to-t from-gray-400/10 to-gray-300/30 border-t-2 border-gray-300' 
              : 'h-24 bg-gradient-to-t from-amber-600/10 to-amber-700/30 border-t-2 border-amber-700'}`}>
              <span className={`text-2xl sm:text-4xl font-extrabold opacity-50 ${cfg.color}`}>
                {idx + 1}
              </span>
            </div>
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
    <div className="card glass relative overflow-hidden flex flex-col gap-2 p-5 animate-slide-up group hover:bg-white/10 transition-colors" style={{ animationDelay: `${0.1 * index}s` }}>
      {cfg && (
        <div className={`absolute -right-6 -top-6 w-20 h-20 rounded-full blur-2xl opacity-40 ${cfg.bg}`} />
      )}
      
      <div className="flex items-start justify-between z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className={`font-bold text-lg ${cfg ? cfg.color : 'text-gray-300'}`}>
              {result.positionLabel || `${index + 1}${index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'}`}
            </span>
            <span className="text-xl font-semibold text-white break-words">
              {result.participantName}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3">
            {result.score && (
              <div className="flex items-center text-sm px-2 py-1 bg-white/5 rounded text-gray-300">
                <span className="text-primary-500 mr-2">Score:</span>
                <span className="font-semibold text-white">{result.score}</span>
              </div>
            )}
            {result.reward && (
              <div className="flex items-center text-sm px-2 py-1 bg-gradient-to-r from-emerald-500/10 to-transparent rounded text-emerald-300 border border-emerald-500/20">
                <Medal className="w-4 h-4 mr-1.5" />
                {result.reward}
              </div>
            )}
          </div>

          {result.remarks && (
            <p className="mt-3 text-sm text-gray-400 italic flex items-center border-l-2 border-primary-500/50 pl-3">
              "{result.remarks}"
            </p>
          )}
        </div>
      </div>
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
            positionLabel: entry.positionLabel || "",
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
          summary: result.summary,
          declaredOn: result.declaredAt
            ? new Date(result.declaredAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
            : "Recently",
          organizer: result.declaredBy || {},
        });

        setTimeout(() => setLoading(false), 300); // slight delay for smooth transition
      })
      .catch(() => {
        setError("Results not yet declared for this event.");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;

  if (error || !data || data.results.length === 0) {
    return (
      <div className="min-h-screen pt-24 px-6 pb-16 max-w-4xl mx-auto flex flex-col items-center justify-center animate-fade-in">
        <div className="w-24 h-24 mb-6 rounded-full bg-red-500/10 flex items-center justify-center">
          <Info className="w-12 h-12 text-red-500/70" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-3 text-center">Not Available</h2>
        <p className="text-gray-400 mb-8 text-center max-w-md">{error || "No result data available."}</p>
        <button className="btn-primary" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const { event, results, summary, declaredOn, organizer } = data;

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 pb-16 max-w-5xl mx-auto flex flex-col gap-8 animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="glass p-6 sm:p-10 rounded-2xl relative overflow-hidden border border-white/10 shadow-2xl">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-600/30 rounded-full blur-3xl mix-blend-screen" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          
          <div className="flex-1">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-white/10 rounded-full text-primary-300 mb-4 inline-block shadow-inner ring-1 ring-white/10">
              {event?.category || "Event Result"}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-3 tracking-tight">
              {event?.title || "Event Championship"}
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-gray-400 text-sm mt-4">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" /> Declared on {declaredOn}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col text-right items-start md:items-end w-full md:w-auto">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Declared By</span>
            <span className="text-white font-medium text-lg">{organizer?.name || "Organizer"}</span>
            {organizer?.collegeName && (
              <span className="text-gray-400 text-sm">{organizer.collegeName}</span>
            )}
          </div>
        </div>
      </div>

      {summary && (
        <div className="bg-white/5 border border-white/5 rounded-xl p-5 text-gray-300 italic text-center text-sm md:text-base leading-relaxed">
          "{summary}"
        </div>
      )}

      {/* PODIUM VISUAL */}
      {results.length >= 2 && (
        <div className="mt-8">
          <Podium results={results} />
        </div>
      )}

      {/* DETAILED RESULTS LIST */}
      <div className="mt-4">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-transparent rounded-full" />
          Complete Leaderboard
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((r, i) => (
            <ResultCard key={i} result={r} index={i} />
          ))}
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div className="mt-12 text-center">
        <Link to="/home" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 hover:underline underline-offset-4 transition-colors font-medium">
          ← Back to Events Dashboard
        </Link>
      </div>

    </div>
  );
}