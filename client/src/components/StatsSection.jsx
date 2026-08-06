import { useEffect, useState, useRef } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";


// ── Animated count-up hook ────────────────────────────────────────────────
function useCountUp(target, duration = 1800) {
  const [display, setDisplay] = useState("—");
  useEffect(() => {
    if (target === null || target === undefined) return;
    const numeric = parseFloat(String(target).replace(/[^0-9.]/g, ""));
    if (isNaN(numeric)) { setDisplay(target); return; }
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) { setDisplay(target); clearInterval(timer); }
      else {
        const val = Number.isInteger(numeric) ? Math.floor(start) : start.toFixed(1);
        setDisplay(val);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return display;
}

// ── Format large numbers ─────────────────────────────────────────────────
function formatStat(key, val) {
  if (val === null || val === undefined) return "—";
  if (key === "resumesAnalyzed") {
    if (val >= 1000) return (val / 1000).toFixed(1) + "K+";
    return val + "+";
  }
  if (key === "jobOpportunities") {
    if (val >= 1000) return (val / 1000).toFixed(0) + "K+";
    return val + "+";
  }
  if (key === "usersImprovedPercent") return val !== null ? val + "%" : "—";
  if (key === "avgRating") return val !== null ? val + "/5" : "—";
  return val;
}

// ── Star Rating Component ─────────────────────────────────────────────────
function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1 justify-center my-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="text-2xl transition-transform hover:scale-125 focus:outline-none"
        >
          <span className={(hovered || value) >= star ? "text-amber-400" : "text-slate-200"}>
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

// ── Review Modal ─────────────────────────────────────────────────────────
function ReviewModal({ onClose, onSubmitted }) {
  const [rating, setRating] = useState(0);
  const [improved, setImproved] = useState(null);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!rating) { setErr("Please select a rating."); return; }
    if (improved === null) { setErr("Please tell us if your score improved."); return; }
    setSubmitting(true);
    setErr("");
    try {
      await fetch(`${API}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, scoreImproved: improved, comment }),
      });
      setDone(true);
      onSubmitted();
    } catch {
      setErr("Failed to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl leading-none"
        >
          ×
        </button>

        {done ? (
          <div className="text-center py-6">
            <p className="text-4xl mb-3">🎉</p>
            <h3 className="text-lg font-semibold text-slate-800">Thanks for your feedback!</h3>
            <p className="text-sm text-slate-500 mt-1">Your review helps others improve.</p>
            <button
              onClick={onClose}
              className="mt-5 bg-violet-600 text-white text-sm font-medium px-6 py-2 rounded-xl hover:bg-violet-700 transition"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="text-base font-semibold text-slate-800 text-center mb-1">
              Rate your experience
            </h3>
            <p className="text-xs text-slate-400 text-center mb-3">
              Your honest feedback helps us improve 🙏
            </p>

            <StarRating value={rating} onChange={setRating} />

            {/* Score improved toggle */}
            <p className="text-xs font-medium text-slate-600 text-center mt-4 mb-2">
              Did your ATS score improve?
            </p>
            <div className="flex gap-3 justify-center mb-4">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => setImproved(val)}
                  className={`text-xs font-medium px-4 py-1.5 rounded-full border transition
                    ${improved === val
                      ? "bg-violet-600 text-white border-violet-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-violet-300"
                    }`}
                >
                  {val ? "✅ Yes" : "❌ No"}
                </button>
              ))}
            </div>

            {/* Optional comment */}
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Any other comments? (optional)"
              rows={2}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-violet-200 mb-3"
            />

            {err && <p className="text-xs text-rose-500 text-center mb-2">{err}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-2.5 rounded-xl transition disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ── Skeleton loader ───────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="flex flex-col items-center gap-2 animate-pulse">
      <div className="h-8 w-20 bg-slate-200 rounded-lg" />
      <div className="h-3 w-28 bg-slate-100 rounded" />
    </div>
  );
}

// ── Main StatsSection ────────────────────────────────────────────────────
export default function StatsSection() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReview, setShowReview] = useState(false);

  async function fetchStats() {
    try {
      const res = await fetch(`${API}/stats`);
      const json = await res.json();
      setData(json);
    } catch {
      // silently keep last known values
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchStats(); }, []);

  // Formatted values
  const resumeVal = data ? formatStat("resumesAnalyzed", data.resumesAnalyzed) : null;
  const jobsVal   = data ? formatStat("jobOpportunities", data.jobOpportunities) : null;
  const impVal    = data ? formatStat("usersImprovedPercent", data.usersImprovedPercent) : null;
  const ratingVal = data ? formatStat("avgRating", data.avgRating) : null;

  const r1 = useCountUp(resumeVal);
  const r2 = useCountUp(impVal);
  const r3 = useCountUp(jobsVal);
  const r4 = useCountUp(ratingVal);

  const statCards = [
    { key: "resumesAnalyzed",     label: "Resumes Analyzed",    value: r1, icon: "📄", color: "text-violet-600" },
    { key: "usersImprovedPercent",label: "Users Improved Score", value: r2, icon: "📈", color: "text-emerald-600" },
    { key: "jobOpportunities",    label: "Job Opportunities",    value: r3, icon: "💼", color: "text-sky-600"    },
    { key: "avgRating",           label: "User Satisfaction",    value: r4, icon: "⭐", color: "text-amber-500"  },
  ];

  return (
    <>
      {showReview && (
        <ReviewModal
          onClose={() => setShowReview(false)}
          onSubmitted={() => { fetchStats(); }}
        />
      )}

      <section className="bg-white border-y border-slate-100 py-12 px-6">
        <div className="max-w-4xl mx-auto">

          {/* Section header */}
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-1">
              Live Data
            </p>
            <h2 className="text-xl font-bold text-slate-800">
              Trusted by Job Seekers
            </h2>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : statCards.map((s) => (
                  <div key={s.key} className="flex flex-col items-center group">
                    <span className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-200">
                      {s.icon}
                    </span>
                    <p className={`text-2xl font-bold tracking-tight ${s.color}`}>
                      {s.value}
                    </p>
                    <p className="text-xs text-slate-400 mt-1 font-medium">{s.label}</p>
                  </div>
                ))}
          </div>

          {/* Review CTA */}
          <div className="text-center mt-8">
            <p className="text-xs text-slate-400 mb-3">
              {data?.totalReviews
                ? `Based on ${data.totalReviews} real user review${data.totalReviews > 1 ? "s" : ""}`
                : "Be the first to leave a review!"}
            </p>
            <button
              onClick={() => setShowReview(true)}
              className="inline-flex items-center gap-2 bg-violet-50 hover:bg-violet-100 text-violet-700 text-xs font-semibold px-5 py-2 rounded-full border border-violet-200 transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              ⭐ Rate your experience
            </button>
          </div>

        </div>
      </section>
    </>
  );
}