import fs from "fs";
import pdfParse from "pdf-parse";
import pool from "../db/index.js";
import { analyzeResume } from "../services/analysisService.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = req.file.path;
    const fileData = fs.readFileSync(filePath);
    const pdfText = await pdfParse(fileData);

    const analysis = await analyzeResume(pdfText.text);

    const result = await pool.query(
      `INSERT INTO resumes 
        (file_name, name, email, phone, linkedin_url, portfolio_url, summary, work_experience, education, technical_skills, soft_skills, projects, certifications, resume_rating, improvement_areas, upskill_suggestions)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
        RETURNING *`,
      [
        req.file.originalname,
        analysis.name,
        analysis.email,
        analysis.phone,
        analysis.linkedin_url,
        analysis.portfolio_url,
        analysis.summary,
        JSON.stringify(analysis.work_experience),
        JSON.stringify(analysis.education),
        JSON.stringify(analysis.technical_skills),
        JSON.stringify(analysis.soft_skills),
        JSON.stringify(analysis.projects),
        JSON.stringify(analysis.certifications),
        analysis.resume_rating,
        analysis.improvement_areas,
        JSON.stringify(analysis.upskill_suggestions),
      ]
    );

    fs.unlinkSync(filePath); // delete uploaded file
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Upload Resume Error:", error);
    res.status(500).json({ error: "Failed to upload resume" });
  }
};

export const getAllResumes = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM resumes ORDER BY uploaded_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Get All Resumes Error:", error);
    res.status(500).json({ error: "Failed to fetch resumes" });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM resumes WHERE id=$1", [id]);

    if (result.rows.length === 0) return res.status(404).json({ error: "Resume not found" });

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Get Resume By ID Error:", error);
    res.status(500).json({ error: "Failed to fetch resume" });
  }
};
