import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import axios from "axios"; // 🔥 Naya add hua
import FormData from "form-data"; // 🔥 Naya add hua

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 Step 1: Uploads folder check
const uploadDir = "./uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 🔥 Step 2: Multer Storage Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, "IMAGE-" + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// 🔥 Step 3: REAL AI DETECTION API (Python Server se connect)
app.post("/api/ai/detect", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    // 🐍 Python AI Server ko image bhejna
    const pythonForm = new FormData();
    pythonForm.append('image', fs.createReadStream(path.join(uploadDir, req.file.filename)));

    // Humara Flask server 5001 port pe chalega
    const pythonRes = await axios.post("http://localhost:5001/predict", pythonForm, {
      headers: { ...pythonForm.getHeaders() },
    });

    const aiPrediction = pythonRes.data;
    const plantDisease = aiPrediction.prediction; 
    const confidence = aiPrediction.confidence;

    // 🔥 Pro Smart Solution Logic (Based on AI Result)
    let diseaseHi = plantDisease;
    let solutionEn = "Consult a local agricultural expert for specific treatment.";
    let solutionHi = "सटीक उपचार के लिए स्थानीय कृषि विशेषज्ञ से सलाह लें।";
    let severity = "Medium";

    // Matching logic for solutions
    if (plantDisease.includes("Early Blight")) {
        diseaseHi = "अगेती झुलसा (Early Blight)";
        solutionEn = "Remove infected leaves. Apply copper-based fungicide every 7-10 days.";
        solutionHi = "संक्रमित पत्तियों को हटा दें। हर 7-10 दिनों में तांबा आधारित कवकनाशी लगाएं।";
        severity = "High";
    } else if (plantDisease.includes("Late Blight")) {
        diseaseHi = "पछेती झुलसा (Late Blight)";
        solutionEn = "Destroy infected plants. Apply appropriate fungicide immediately.";
        solutionHi = "संक्रमित पौधों को नष्ट करें। तुरंत उचित कवकनाशी का छिड़काव करें।";
        severity = "Very High";
    } else if (plantDisease.includes("healthy")) {
        diseaseHi = "फसल स्वस्थ है";
        solutionEn = "Your crop is healthy! Keep maintaining proper water and nutrients.";
        solutionHi = "आपकी फसल स्वस्थ है! उचित पानी और पोषक तत्व देते रहें।";
        severity = "Low";
    }

    const finalResults = {
      disease: plantDisease,
      diseaseHi: diseaseHi,
      solution: solutionEn,
      solutionHi: solutionHi,
      severity: severity,
      confidence: confidence,
      imageUrl: `/uploads/${req.file.filename}`
    };

    res.json(finalResults);

  } catch (err) {
    console.error("❌ Python/AI Error:", err.message);
    res.status(500).json({ message: "Real AI Server is not responding. Make sure Python app is running." });
  }
});

// 🔥 Static Folder for Images
app.use("/uploads", express.static("uploads"));

// 🔥 Routes (Pehle wala Auth system)
app.use("/api/auth", authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});