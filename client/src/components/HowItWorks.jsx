const steps = [
  { icon: "📤", step: "1. Upload", desc: "Upload your resume in PDF format" },
  { icon: "🔍", step: "2. Analyze", desc: "AI analyzes your resume vs JD" },
  { icon: "📊", step: "3. Get Feedback", desc: "Get match score and missing keywords" },
  { icon: "🚀", step: "4. Improve", desc: "Use improved resume and apply" },
];

export default function HowItWorks() {
  return (
    <div className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-center text-gray-900 mb-2">
          How It Works
        </h2>
        <p className="text-center text-gray-500 text-sm mb-10">
          4 simple steps to a better resume
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {steps.map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-3xl mb-3">{item.icon}</span>
              <p className="text-sm font-semibold text-gray-900">{item.step}</p>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}