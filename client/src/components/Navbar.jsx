export default function Navbar({ activeSection, setActiveSection }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-blue-600 text-xl">📄</span>
        <span className="font-semibold text-gray-900 text-lg">
          Resume<span className="text-blue-600">Analyzer</span>
        </span>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setActiveSection("home")}
          className={`text-sm font-medium transition ${
            activeSection === "home"
              ? "text-blue-600"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveSection("about")}
          className={`text-sm font-medium transition ${
            activeSection === "about"
              ? "text-blue-600"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          About
        </button>
        <button
          onClick={() => setActiveSection("home")}
          className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </div>
    </nav>
  );
}