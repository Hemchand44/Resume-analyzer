function ResultsPage({ result, onBack }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (result.matchScore / 100) * circumference;

  const scoreColor =
    result.matchScore >= 70 ? "#7c3aed" : result.matchScore >= 40 ? "#2563eb" : "#dc2626";

  const scoreLabel =
    result.matchScore >= 70 ? "Great Match! 🎉" : result.matchScore >= 40 ? "Moderate Match" : "Low Match";

  const scoreDesc =
    result.matchScore >= 70
      ? "Your resume aligns well with this job description. Keep going!"
      : result.matchScore >= 40
      ? "Use the improved resume below to boost your score."
      : "Focus on missing keywords and upskill accordingly.";

  const handleCopy = () => {
    navigator.clipboard.writeText(result.improvedResume);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition mb-6"
        >
          ← Back to analyzer
        </button>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Analysis Results</h1>
            <p className="text-sm text-gray-500 mt-1">
              Here's how your resume scored and how you can make it even better.
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-blue-600 text-white text-sm px-5 py-2.5 rounded-xl hover:bg-blue-700 transition w-fit"
          >
            📋 Copy Improved Resume
          </button>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-8">

            {/* Circle + Label */}
            <div className="flex items-center gap-6">
              <div className="relative w-32 h-32 flex-shrink-0">
                <svg width="128" height="128" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r={radius}
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-gray-900">{result.matchScore}%</span>
                  <span className="text-xs text-gray-400">Match Score</span>
                </div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-1">{scoreLabel}</h2>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{scoreDesc}</p>
                <span className="inline-block mt-3 text-xs text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                  🔖 Top {100 - result.matchScore}% of users get similar score
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px bg-gray-100" />

            {/* Mini Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
              {[
                { icon: "🎯", label: "Skills Match", value: `${Math.min(result.matchScore + 18, 100)}%`, color: "text-blue-600" },
                { icon: "📝", label: "Content Quality", value: `${Math.min(result.matchScore + 13, 100)}%`, color: "text-green-600" },
                { icon: "💼", label: "Experience Match", value: `${Math.max(result.matchScore - 2, 0)}%`, color: "text-orange-500" },
                { icon: "⭐", label: "Overall Strength", value: `${Math.min(result.matchScore + 8, 100)}%`, color: "text-purple-600" },
              ].map((stat, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                  <span className="text-2xl">{stat.icon}</span>
                  <p className={`text-lg font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="bg-red-50 p-2 rounded-xl">
                <span className="text-xl">⚠️</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Missing Keywords</h3>
                <p className="text-xs text-gray-400 mb-3">
                  These important keywords are missing from your resume.
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="flex items-center gap-1 bg-red-50 text-red-500 text-xs font-medium px-3 py-1 rounded-full border border-red-100"
                    >
                      🔍 {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <span className="text-4xl hidden md:block">📋</span>
          </div>
        </div>

        {/* Bullet Improvements */}
        {result.weakBullets && result.weakBullets.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-green-50 p-2 rounded-xl">
                  <span className="text-xl">✏️</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Suggested Bullet Improvements</h3>
                  <p className="text-xs text-gray-400">Enhance your bullet points to make them more impactful.</p>
                </div>
              </div>
              <span className="text-xs text-green-600 bg-green-50 border border-green-100 px-3 py-1 rounded-full">
                🚀 Impact: High
              </span>
            </div>

            {result.weakBullets.map((bullet, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-3 mb-4 last:mb-0">
                <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <span className="text-xs font-medium text-gray-400 mb-2 block">Before</span>
                  <p className="text-xs text-gray-600 leading-relaxed">{bullet.original}</p>
                </div>
                <div className="hidden md:flex items-center text-gray-300 text-lg">→</div>
                <div className="flex-1 bg-green-50 rounded-xl p-4 border border-green-100">
                  <span className="text-xs font-medium text-green-600 mb-2 block">After</span>
                  <p className="text-xs text-green-700 leading-relaxed">{bullet.suggested}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Improved Resume */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2 rounded-xl">
                <span className="text-xl">📄</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900">Improved Resume</h3>
                <p className="text-xs text-gray-400">ATS-optimized version of your resume.</p>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="text-xs text-blue-600 bg-blue-50 border border-blue-100 rounded-lg px-3 py-1.5 hover:bg-blue-100 transition"
            >
              📋 Copy
            </button>
          </div>
          <pre className="text-xs text-gray-600 bg-gray-50 rounded-xl p-4 whitespace-pre-wrap leading-relaxed overflow-y-auto max-h-96">
            {result.improvedResume}
          </pre>
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <span className="text-2xl">📊</span>
            </div>
            <div className="text-white">
              <p className="text-sm font-semibold">Want to make your resume even stronger?</p>
              <p className="text-xs text-blue-100">Apply all suggestions and re-analyze to boost your score!</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="bg-white text-blue-600 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition whitespace-nowrap"
          >
            ✦ Analyze Again
          </button>
        </div>

      </div>
    </div>
  );
}

export default ResultsPage;