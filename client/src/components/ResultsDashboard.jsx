function ResultsDashboard({ result }) {
  if (!result) return null;

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (result.matchScore / 100) * circumference;

  const handleCopy = () => {
    navigator.clipboard.writeText(result.improvedResume);
    alert("Copied!");
  };

  return (
    <div>
      <p className="text-lg font-medium text-gray-900 mb-4">Analysis results</p>

      {/* Score Circle */}
      <div className="flex items-center gap-6 bg-gray-100 rounded-2xl p-6 mb-4">
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg width="96" height="96" viewBox="0 0 100 100">
            <circle
              cx="50" cy="50" r={radius}
              fill="none" stroke="#e5e7eb" strokeWidth="8"
            />
            <circle
              cx="50" cy="50" r={radius}
              fill="none" stroke="#2563eb" strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-medium text-gray-900">
              {result.matchScore}%
            </span>
            <span className="text-xs text-gray-400">match</span>
          </div>
        </div>
        <div>
          <h3 className="text-base font-medium text-gray-900 mb-1">Match score</h3>
          <p className="text-sm text-gray-500">
            Your resume matches {result.matchScore}% of the job requirements.
            Review the gaps below.
          </p>
        </div>
      </div>

      {/* Missing Keywords */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4">
        <p className="text-sm font-medium text-gray-900 mb-3">
          ⚠️ Missing keywords
        </p>
        <div className="flex flex-wrap gap-2">
          {result.missingKeywords.map((kw, i) => (
            <span
              key={i}
              className="bg-red-50 text-red-600 text-xs font-medium px-3 py-1 rounded-full"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>

      {/* Weak Bullets */}
      {result.weakBullets && result.weakBullets.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4">
          <p className="text-sm font-medium text-gray-900 mb-3">
            ✏️ Suggested improvements
          </p>
          {result.weakBullets.map((bullet, i) => (
            <div key={i} className="mb-4 last:mb-0">
              <div className="text-xs text-gray-400 border-l-4 border-gray-300 pl-3 py-2 bg-gray-50 rounded-r-lg mb-1">
                {bullet.original}
              </div>
              <p className="text-xs text-gray-400 px-1 my-1">↓ suggested</p>
              <div className="text-xs text-green-700 border-l-4 border-green-400 pl-3 py-2 bg-green-50 rounded-r-lg">
                {bullet.suggested}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Improved Resume */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <p className="text-sm font-medium text-gray-900 mb-3">
          📄 Improved resume
        </p>
        <pre className="text-xs text-gray-600 bg-gray-50 rounded-xl p-4 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto mb-3">
          {result.improvedResume}
        </pre>
        <button
          onClick={handleCopy}
          className="text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2 hover:bg-blue-100 transition"
        >
          📋 Copy improved resume
        </button>
      </div>
    </div>
  );
}

export default ResultsDashboard;