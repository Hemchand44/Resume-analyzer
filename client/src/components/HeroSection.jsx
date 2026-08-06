import heroBg from "../assets/hero-bg.jpg.png";
import ResumeUpload from "./ResumeUpload";
import JDInput from "./JDInput";

export default function HeroSection({
  resumeFile,
  setResumeFile,
  jdText,
  setJdText,
  loading,
  error,
  handleAnalyze,
}) {
  return (
    <div
      className="relative min-h-screen flex items-center pt-16"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-12 py-16">

        {/* Left Text */}
        <div className="flex-1 text-white text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Stop Guessing.<br />
            <span className="text-blue-400">Start Impressing.</span>
          </h1>
          <p className="text-gray-300 text-lg mb-6">
            Get AI-powered feedback and a resume score that helps you stand out and get noticed.
          </p>
          <p className="text-sm text-blue-300 italic">
            "Your resume is your story, make it unforgettable."
          </p>
        </div>

        {/* Analyzer Card */}
        <div className="w-full md:w-[420px] bg-white rounded-2xl p-6 shadow-2xl">
          <div className="text-center mb-4">
            <span className="text-3xl">📊</span>
            <h2 className="text-lg font-semibold text-gray-900 mt-1">
              Analyze Your <span className="text-blue-600">Resume</span>
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Upload your resume and get instant, actionable feedback.
            </p>
          </div>

          <ResumeUpload onFileSelect={setResumeFile} />
          <JDInput jdText={jdText} setJdText={setJdText} />

          {error && (
            <p className="text-red-500 text-xs mb-3">{error}</p>
          )}

          <button
  onClick={handleAnalyze}
  disabled={loading}
  className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
>
  {loading ? (
    <>
      <svg
        className="animate-spin h-4 w-4 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12" cy="12" r="10"
          stroke="currentColor" strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v8z"
        />
      </svg>
      Analyzing...
    </>
  ) : (
    "✦ Analyze Resume"
  )}
</button>

          <p className="text-center text-xs text-gray-400 mt-3">
            🔒 Your data is secure and confidential.
          </p>
        </div>
      </div>
    </div>
  );
}