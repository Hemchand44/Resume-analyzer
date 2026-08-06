function ResumeUpload({ onFileSelect }) {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      onFileSelect(file);
    } else {
      alert("Please upload a PDF file only");
    }
  };

  return (
    <div className="mb-6">
      <p className="text-xs font-medium text-blue-600 uppercase tracking-wider mb-2">
        1. Upload resume
      </p>
      <label className="flex flex-col items-center justify-center border-2 border-dashed border-blue-300 bg-blue-50 rounded-2xl p-8 cursor-pointer hover:bg-blue-100 transition">
        <span className="text-3xl mb-2">📄</span>
        <p className="text-sm font-medium text-gray-800">
          Drag & drop your PDF here
        </p>
        <span className="text-xs text-gray-400 mt-1">PDF only · max 5MB</span>
        <input
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleChange}
        />
      </label>
    </div>
  );
}

export default ResumeUpload;