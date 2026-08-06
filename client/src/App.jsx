import { useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import HowItWorks from "./components/HowItWorks";
import AboutSection from "./components/AboutSection";
import ResultsDashboard from "./components/ResultsDashboard";
import ResultsPage from "./components/ResultsPage";
import LoadingScreen from "./components/LoadingScreen"




export default function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState("home");

  const handleAnalyze = async () => {
    if (!resumeFile || !jdText.trim()) {
      setError("Resume aur job description dono zaroori hain.");
      return;
    }
    setError("");
    setLoading(true);
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("jobDescription", jdText);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/analyze`, formData);
      setResult(res.data);
      setActiveSection("results"); 
    } catch (err) {
      setError("Analysis fail ho gayi, dobara try karo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {activeSection === "home" &&  !loading && (
        <>
          <HeroSection
            resumeFile={resumeFile}
            setResumeFile={setResumeFile}
            jdText={jdText}
            setJdText={setJdText}
            loading={loading}
            error={error}
            handleAnalyze={handleAnalyze}
          />
          <StatsSection />
          <HowItWorks />
          {/* {result && <ResultsDashboard result={result} />} */}
        </>
      )}

      {activeSection === "about" && <AboutSection />}

      {loading && <LoadingScreen />}
      
      {activeSection === "results" && result && (
        <ResultsPage result={result} onBack={() => setActiveSection("home")} />
      )}
    </div>
  );
}