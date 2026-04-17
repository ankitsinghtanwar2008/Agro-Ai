import express from "express";
import multer from "multer";
import fs from "fs";
import axios from "axios";

const router = express.Router();

// Temp storage
const upload = multer({ dest: "temp/" });

/* ================= TEST ROUTE ================= */

router.get("/test", (req, res) => {
  res.json({ message: "AI routes working 🚀" });
});

/* ================= AI DETECT ================= */

router.post("/detect", upload.single("image"), async (req, res) => {

  try {

    let imageBase64 = "";

    // CASE 1 → File upload
    if (req.file) {

      const imageBuffer = fs.readFileSync(req.file.path);
      imageBase64 = imageBuffer.toString("base64");

      fs.unlinkSync(req.file.path);

    }

    // CASE 2 → Image URL
    else if (req.body.imageUrl) {

      const response = await axios.get(req.body.imageUrl, {
        responseType: "arraybuffer"
      });

      imageBase64 = Buffer.from(response.data).toString("base64");

    }

    else {

      return res.status(400).json({
        message: "No image provided"
      });

    }

    /* ================= GEMINI CALL ================= */

    const geminiRes = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
You are an expert agriculture AI trained to detect crop diseases.

Analyze the crop leaf image carefully.

Return ONLY JSON.

{
 "crop":"Crop name",
 "disease":"Disease or Healthy",
 "diseaseHi":"Hindi name",
 "confidence":"High/Medium/Low",
 "solution":"Treatment in English",
 "solutionHi":"Treatment in Hindi",
 "pesticide":"Recommended pesticide",
 "fertilizer":"Recommended fertilizer"
}
`
              },
              {
                inline_data: {
                  mime_type: "image/jpeg",
                  data: imageBase64
                }
              }
            ]
          }
        ]
      }
    );

    let text =
      geminiRes.data.candidates[0].content.parts[0].text;

    console.log("Gemini Raw:", text);

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let clean;

    try {

      clean = JSON.parse(text);

    } catch {

      clean = {
        crop: "Unknown",
        disease: text,
        diseaseHi: text,
        confidence: "Low",
        solution: text,
        solutionHi: text,
        pesticide: "N/A",
        fertilizer: "N/A"
      };

    }

    res.json(clean);

  } catch (err) {

    console.log("AI ERROR:", err.response?.data || err.message);

    res.status(500).json({
      error: "Gemini failed",
      details: err.response?.data || err.message
    });

  }

});

export default router;