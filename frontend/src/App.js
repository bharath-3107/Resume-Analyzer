import React, { useState } from "react";
import ResumeUploader from "./components/ResumeUploader";
import ResumeDetails from "./components/ResumeDetails";
import PastResumesTable from "./components/PastResumesTable";

function App() {
  const [activeTab, setActiveTab] = useState("upload");
  const [selectedResume, setSelectedResume] = useState(null);

  return (
    <div className="app">
      <h1>📄 Resume Analyzer</h1>
      <div className="tabs">
        <button
          className={activeTab === "upload" ? "active" : ""}
          onClick={() => setActiveTab("upload")}
        >
          Upload Resume
        </button>
        <button
          className={activeTab === "past" ? "active" : ""}
          onClick={() => setActiveTab("past")}
        >
          Past Resumes
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "upload" && <ResumeUploader setSelectedResume={setSelectedResume} />}
        {activeTab === "past" && <PastResumesTable setSelectedResume={setSelectedResume} />}
      </div>

      {selectedResume && <ResumeDetails resume={selectedResume} />}
    </div>
  );
}

export default App;
