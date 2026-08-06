import { useState } from "react";

const techs = [
  { name: "React.js",          icon: "⚛️",  bg: "bg-sky-50",     text: "text-sky-700",     border: "border-sky-200"   },
  { name: "Node.js",           icon: "🟢",  bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200"},
  { name: "Express.js",        icon: "🚀",  bg: "bg-slate-50",   text: "text-slate-700",   border: "border-slate-200" },
  { name: "Google Gemini API", icon: "✨",  bg: "bg-violet-50",  text: "text-violet-700",  border: "border-violet-200"},
  { name: "Tailwind CSS",      icon: "🎨",  bg: "bg-cyan-50",    text: "text-cyan-700",    border: "border-cyan-200"  },
  { name: "pdf-parse",         icon: "📄",  bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200" },
  { name: "Multer",            icon: "📦",  bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200"  },
];

const stats = [
  { label: "AI Powered",   value: "100%", icon: "🤖" },
  { label: "ATS Friendly", value: "✓",    icon: "📋" },
  { label: "Tech Stack",   value: "7+",   icon: "🛠️" },
];

const features = [
  ["📤", "Upload your resume as a PDF"],
  ["📝", "Paste or type the job description"],
  ["🤖", "Gemini AI analyzes skill & keyword gaps"],
  ["✅", "Get honest, role-specific improvement tips"],
  ["📊", "Receive an ATS compatibility score"],
];

export default function AboutSection() {
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-16 px-5 bg-slate-50 relative overflow-hidden">

      {/* ── Decorative background blobs ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-violet-100 opacity-40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-sky-100 opacity-40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* ══ Header ══ */}
        <div className="text-center mb-10">
          {/* Avatar icon block */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-sky-100 text-3xl mb-5 shadow-sm ring-1 ring-violet-100">
            👨‍💻
          </div>

          {/* Eyebrow label */}
          <p className="text-xs font-semibold tracking-widest uppercase text-violet-500 mb-2">
            Open Source Project
          </p>

          {/* Title */}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
            Resume Analyzer
          </h1>

          {/* Description */}
          <p className="text-sm leading-relaxed text-slate-500 max-w-lg mx-auto">
            An AI-powered tool designed to help freshers and job seekers tailor their
            resumes to specific job descriptions. Powered by{" "}
            <span className="font-medium text-violet-600">Google Gemini API</span>, it
            gives honest, ATS-friendly improvements — without fabricating skills you
            don't have.
          </p>
        </div>

        {/* ══ Stat Pills ══ */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 bg-white border border-slate-100 rounded-full px-4 py-2 shadow-sm"
            >
              <span className="text-base">{s.icon}</span>
              <span className="text-sm font-bold text-slate-800">{s.value}</span>
              <span className="text-xs text-slate-400">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ══ Tech Stack Card ══ */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-4 transition-shadow hover:shadow-md">
          {/* Card label */}
          <p className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-slate-400 mb-4">
            <span>🛠</span> Tech Stack
          </p>

          <div className="flex flex-wrap gap-2">
            {techs.map((tech, i) => (
              <span
                key={i}
                onMouseEnter={() => setHoveredTech(i)}
                onMouseLeave={() => setHoveredTech(null)}
                className={`
                  inline-flex items-center gap-1.5 text-xs font-medium
                  px-3 py-1.5 rounded-full border cursor-default
                  transition-all duration-150
                  ${tech.bg} ${tech.text} ${tech.border}
                  ${hoveredTech === i ? "-translate-y-1 shadow-md" : "translate-y-0 shadow-none"}
                `}
              >
                <span className="text-sm">{tech.icon}</span>
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* ══ Features Card ══ */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm mb-8 transition-shadow hover:shadow-md">
          {/* Card label */}
          <p className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-slate-400 mb-4">
            <span>⚡</span> What it does
          </p>

          <ul className="space-y-3">
            {features.map(([icon, text]) => (
              <li key={text} className="flex items-start gap-3">
                {/* Icon dot */}
                <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-gradient-to-br from-violet-50 to-sky-50 border border-slate-100 text-sm mt-0.5">
                  {icon}
                </span>
                <span className="text-sm text-slate-600 leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ══ CTA Buttons ══ */}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="https://github.com/Hemchand44"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all duration-150 hover:-translate-y-0.5"
          >
            {/* GitHub SVG */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48
                0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47
                -.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83
                .09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68
                -.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8
                c.85.004 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64
                .64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86
                0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12
                c0-5.52-4.48-10-10-10z"/>
            </svg>
            GitHub
          </a>

          <a
            href="mailto:prajapatihemchand3@gmail.com"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-sm shadow-violet-200 hover:shadow-md hover:shadow-violet-200 transition-all duration-150 hover:-translate-y-0.5"
          >
            {/* Envelope SVG */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
            Contact Me
          </a>
        </div>

        {/* ══ Footer tag ══ */}
        <p className="text-center mt-8 text-xs text-slate-300 tracking-wide">
          Made with <span className="text-rose-400">♥</span> by Hemchand
        </p>

      </div>
    </div>
  );
}
