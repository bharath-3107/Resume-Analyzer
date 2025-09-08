import React, { useEffect, useState } from "react";
import axios from "axios";

function PastResumesTable({ setSelectedResume }) {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/resumes").then((res) => setResumes(res.data));
  }, []);

  return (
    <div className="past-resumes">
      <h2>Past Resumes</h2>
      <table>
        <thead>
          <tr>
            <th>File Name</th>
            <th>Uploaded At</th>
            <th>Candidate</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {resumes.map((resume) => (
            <tr key={resume.id} onClick={() => setSelectedResume(resume)}>
              <td>{resume.file_name}</td>
              <td>{new Date(resume.uploaded_at).toLocaleString()}</td>
              <td>{resume.name || "Unknown"}</td>
              <td>{resume.resume_rating || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PastResumesTable;
