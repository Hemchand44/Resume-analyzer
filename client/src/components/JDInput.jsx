export default function JDInput({ jdText, setJdText }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-2">
        2. Paste job description
      </p>
      <textarea
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        placeholder="Paste the job description here..."
        rows={6}
        className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-800 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-300"
      />
    </div>
  );
}