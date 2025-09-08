import React from "react";

function ResumeDetails({ resume }) {
  return (
    <div className="resume-details">
      <h2>{resume.name || "No Name Found"}</h2>
      <p>📧 {resume.email}</p>
      <p>📞 {resume.phone}</p>
      <p>🔗 {resume.linkedin_url}</p>
      <p>🌐 {resume.portfolio_url}</p>
      <p><b>Summary:</b> {resume.summary}</p>

      <h3>Work Experience</h3>
      <pre>{JSON.stringify(resume.work_experience, null, 2)}</pre>

      <h3>Education</h3>
      <pre>{JSON.stringify(resume.education, null, 2)}</pre>

      <h3>Technical Skills</h3>
      <pre>{JSON.stringify(resume.technical_skills, null, 2)}</pre>

      <h3>Soft Skills</h3>
      <pre>{JSON.stringify(resume.soft_skills, null, 2)}</pre>

      <h3>Projects</h3>
      <pre>{JSON.stringify(resume.projects, null, 2)}</pre>

      <h3>Certifications</h3>
      <pre>{JSON.stringify(resume.certifications, null, 2)}</pre>

      <h3>Rating</h3>
      <p>{resume.resume_rating} / 10</p>

      <h3>Improvement Areas</h3>
      <p>{resume.improvement_areas}</p>

      <h3>Upskill Suggestions</h3>
      <pre>{JSON.stringify(resume.upskill_suggestions, null, 2)}</pre>
    </div>
  );
}

export default ResumeDetails;
