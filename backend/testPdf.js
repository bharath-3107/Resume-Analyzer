import fs from "fs";
import pdfParse from "pdf-parse";

async function testPdf() {
  const filePath = "./sample_data/resume1.pdf";

  if (!fs.existsSync(filePath)) {
    console.error("File not found:", filePath);
    return;
  }

  const fileData = fs.readFileSync(filePath);
  const pdfText = await pdfParse(fileData);
  console.log(pdfText.text); // should print your resume text
}

testPdf();
