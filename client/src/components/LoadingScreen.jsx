import { useEffect, useState } from "react";

const steps = [
  { label: "Uploading your resume...", icon: "📤", duration: 1500 },
  { label: "Extracting text from PDF...", icon: "📄", duration: 2000 },
  { label: "Analyzing against job description...", icon: "🔍", duration: 3000 },
  { label: "Generating improved resume...", icon: "✨", duration: 2000 },
];

export default function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepIndex = 0;
    let progressValue = 0;

    const progressInterval = setInterval(() => {
      progressValue += 1;
      if (progressValue <= 95) {
        setProgress(progressValue);
      }
    }, 80);

    const stepTimer = () => {
      if (stepIndex < steps.length - 1) {
        setTimeout(() => {
          stepIndex += 1;
          setCurrentStep(stepIndex);
          stepTimer();
        }, steps[stepIndex].duration);
      }
    };

    stepTimer();

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">

        {/* Animated Icon */}
        <div className="text-5xl mb-4 animate-bounce">
          {steps[currentStep].icon}
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          Analyzing Your Resume
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          {steps[currentStep].label}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-2.5 mb-4 overflow-hidden">
          <div
            className="h-2.5 rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(to right, #2563eb, #7c3aed)",
            }}
          />
        </div>
        <p className="text-xs text-gray-400 mb-8">{progress}% complete</p>

        {/* Steps List */}
        <div className="text-left space-y-3">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                  i < currentStep
                    ? "bg-green-100 text-green-600"
                    : i === currentStep
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {i < currentStep ? "✓" : i + 1}
              </div>
              <p
                className={`text-sm ${
                  i < currentStep
                    ? "text-green-600 font-medium"
                    : i === currentStep
                    ? "text-blue-600 font-medium"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}