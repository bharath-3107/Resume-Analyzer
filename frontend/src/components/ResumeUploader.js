import React, { useState } from "react";
import axios from "axios";

function ResumeUploader({ setSelectedResume }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");
    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await axios.post("http://localhost:5000/api/resumes/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSelectedResume(res.data);
      alert("Resume uploaded & analyzed successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader">
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload & Analyze"}
      </button>
    </div>
  );
}

export default ResumeUploader;
