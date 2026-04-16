import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

import aiRoutes from "./routes/aiRoutes.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import weatherRoutes from "./routes/weather.js";

dotenv.config();

const app = express();

// Debug
console.log("🔥 SERVER STARTED");
console.log("🔑 GEMINI KEY:", process.env.GEMINI_API_KEY);

// Middleware
app.use(cors());
app.use(express.json());

// __dirname fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Temp folder
const tempDir = path.join(__dirname, "temp");

if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
  console.log("📁 temp folder created");
}

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

// ================= USER MODEL =================

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String
});

const User = mongoose.model("User", UserSchema);

// ================= AUTH =================

app.post("/api/auth/register", async (req, res) => {
  try {

    let { name, email, password } = req.body;

    email = email.trim().toLowerCase();
    password = password.trim();

    const exist = await User.findOne({ email });

    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.json({ message: "Registered successfully" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {

    let { email, password } = req.body;

    email = email.trim().toLowerCase();
    password = password.trim();

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    res.json({
      token: "session-" + user._id,
      userName: user.name
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: "Login error" });
  }
});

// ================= CAMERA =================

const cameraDir = path.join(__dirname, "cameraUploads");

if (!fs.existsSync(cameraDir)) {
  fs.mkdirSync(cameraDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, cameraDir),
  filename: (req, file, cb) => cb(null, Date.now() + ".png")
});

const upload = multer({ storage });

app.post("/api/camera/upload", upload.single("image"), (req, res) => {

  if (!req.file) {
    return res.status(400).json({ message: "No file received" });
  }

  res.json({
    message: "Image saved successfully",
    file: req.file.filename
  });

});

app.use("/cameraUploads", express.static(cameraDir));

// ================= SENSOR =================

app.use("/api/sensors", sensorRoutes);

// ================= WEATHER =================

app.use("/api/weather", weatherRoutes);

// ================= AI IRRIGATION =================

app.get("/api/ai/irrigation", (req, res) => {

  const soilMoisture = parseInt(req.query.moisture);
  const rainChance = parseInt(req.query.rain);

  let pump = "OFF";

  if (soilMoisture < 30 && rainChance < 60) {
    pump = "ON";
  }

  res.json({ pump });

});

// ================= AI ROUTES =================

app.use("/api/ai", aiRoutes);

// ================= GEMINI TEST =================

app.get("/test-gemini", async (req, res) => {

  try {

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: "Hello AI" }]
          }
        ]
      }
    );

    res.json(response.data);

  } catch (err) {

    console.log("GEMINI ERROR:", err.response?.data || err.message);

    res.status(500).json({
      error: "Gemini failed",
      details: err.response?.data || err.message
    });
  }

});

// ROOT

app.get("/", (req, res) => {
  res.send("🚀 Agro AI Backend Running...");
});

// START SERVER

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});