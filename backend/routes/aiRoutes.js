import express from "express";
import multer from "multer";
import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();
const upload = multer({ dest: "temp/" });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/detect", upload.single("image"), async (req, res) => {
  try {
    console.log("📸 Image received");

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest", // ✅ FIXED
    });

    const image = fs.readFileSync(req.file.path);
    const base64Image = image.toString("base64");

    const result = await model.generateContent([
      "What is in this image? Describe plant disease if any.",
      {
        inlineData: {
          data: base64Image,
          mimeType: "image/png",
        },
      },
    ]);

    const text = result.response.text();

    console.log("✅ GEMINI RESPONSE:", text);

    res.json({
      disease: "Detected",
      description: text,
      solution: text,
      pesticide: "Based on analysis",
      fertilizer: "Check soil nutrients",
      prevention: "Monitor plant regularly"
    });

  } catch (err) {
    console.log("❌ GEMINI FULL ERROR:", err);

    res.status(500).json({
      message: "AI failed",
      error: err.message
    });
  }
});

export default router;