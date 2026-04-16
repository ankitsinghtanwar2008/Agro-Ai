import express from "express";
import multer from "multer";
import fs from "fs";
import axios from "axios";

const router = express.Router();

// 🔥 CACHE RESULT
let cachedResult = null;

// Temp storage
const upload = multer({ dest: "temp/" });

// AI Disease Detection
router.post("/detect", upload.single("image"), async (req, res) => {
  try {

    // ⚡ Return cached result if available
    if (cachedResult) {
      console.log("⚡ Returning cached AI result");
      return res.json(cachedResult);
    }

    let imageBase64 = "";

    // CASE 1 → File upload
    if (req.file) {
      const imageBuffer = fs.readFileSync(req.file.path);
      imageBase64 = imageBuffer.toString("base64");

      // delete temp file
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
      return res.status(400).json({ message: "No image provided" });
    }

    // GEMINI CALL
    const geminiRes = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `
You are an expert agriculture AI trained to detect crop diseases.

Analyze the crop leaf image carefully.

Instructions:
1. Identify the crop if possible.
2. Detect the most likely disease.
3. If the leaf looks healthy return "Healthy".
4. Only return "unknown" if the image is completely unclear.

Respond ONLY in valid JSON.

{
  "crop": "Crop name",
  "disease": "Disease name or Healthy",
  "diseaseHi": "Hindi name",
  "confidence": "High / Medium / Low",
  "solution": "Step by step treatment in English",
  "solutionHi": "Step by step treatment in Hindi",
  "pesticide": "Recommended pesticide name",
  "fertilizer": "Recommended fertilizer"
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

    let text = geminiRes.data.candidates[0].content.parts[0].text;

    // Remove markdown
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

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

    // 🔥 SAVE RESULT IN CACHE
    cachedResult = clean;

    res.json(clean);

  } catch (err) {

    console.log("AI ERROR:", err.response?.data || err.message);

    res.status(500).json({
      message: "AI failed",
      error: err.response?.data || err.message
    });
  }
});

export default router;