import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

export const analyzeResume = async (resumeText) => {
  try {
    const prompt = `
      Analyze this resume text and extract structured information:
      Resume:
      ${resumeText}

      Provide JSON with fields:
      {
        "name": "",
        "email": "",
        "phone": "",
        "linkedin_url": "",
        "portfolio_url": "",
        "summary": "",
        "work_experience": [],
        "education": [],
        "technical_skills": [],
        "soft_skills": [],
        "projects": [],
        "certifications": [],
        "resume_rating": 0,
        "improvement_areas": "",
        "upskill_suggestions": []
      }
    `;

    const result = await model.generateContent(prompt);
    const responseText = await result.response.text();
    return JSON.parse(responseText);
  } catch (error) {
    console.error("Analysis Error:", error);
    return {};
  }
};
