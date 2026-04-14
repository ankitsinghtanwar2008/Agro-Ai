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

console.log("🔥 SERVER STARTED");

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= __dirname FIX =================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================= MONGODB =================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Mongo Error:", err));

// ================= USER SCHEMA =================
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String
});

const User = mongoose.model("User", UserSchema);

// ================= AUTH ROUTES =================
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

    console.log("❌ REGISTER ERROR:", err);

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

    console.log("❌ LOGIN ERROR:", err);

    res.status(500).json({ message: "Login error" });

  }

});

// ================= CAMERA STORAGE =================
const cameraDir = path.join(__dirname, "cameraUploads");

if (!fs.existsSync(cameraDir)) {

  fs.mkdirSync(cameraDir, { recursive: true });

  console.log("📁 cameraUploads folder created");

}

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, cameraDir);

  },

  filename: (req, file, cb) => {

    const uniqueName = Date.now() + ".png";

    cb(null, uniqueName);

  }

});

const upload = multer({ storage });

app.post("/api/camera/upload", upload.single("image"), (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({ message: "No file received" });

    }

    res.json({
      message: "Image saved successfully",
      file: req.file.filename
    });

  } catch (err) {

    console.log("❌ UPLOAD ERROR:", err);

    res.status(500).json({ message: "Upload failed" });

  }

});

app.get("/api/camera/images", (req, res) => {

  fs.readdir(cameraDir, (err, files) => {

    if (err) return res.status(500).json([]);

    res.json(files);

  });

});

app.use("/cameraUploads", express.static(cameraDir));

// ================= SENSOR ROUTES =================
app.use("/api/sensors", sensorRoutes);

// ================= WEATHER ROUTE =================
app.use("/api/weather", weatherRoutes);

// ================= 🌤 GPS WEATHER =================
app.get("/api/weather/gps", async (req, res) => {

  try {

    const { lat, lon } = req.query;

    const response = await axios.get(

      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.WEATHER_API_KEY}`

    );

    res.json(response.data);

  } catch (err) {

    console.log("❌ GPS WEATHER ERROR:", err);

    res.status(500).json({ error: "Weather fetch failed" });

  }

});

// ================= 📊 7 DAY FORECAST =================
app.get("/api/weather/forecast", async (req, res) => {

  try {

    const { lat, lon } = req.query;

    const response = await axios.get(

      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${process.env.WEATHER_API_KEY}`

    );

    const daily = response.data.list.filter(item =>
      item.dt_txt.includes("12:00:00")
    );

    res.json(daily);

  } catch (err) {

    console.log("❌ FORECAST ERROR:", err);

    res.status(500).json({ error: "Forecast failed" });

  }

});

// ================= 🌧 RAIN RADAR =================
app.get("/api/weather/rain", async (req, res) => {

  try {

    const { lat, lon } = req.query;

    const response = await axios.get(

      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${process.env.WEATHER_API_KEY}`

    );

    const rainData = response.data.list.map(item => ({

      time: item.dt_txt,
      probability: item.pop

    }));

    res.json(rainData);

  } catch (err) {

    console.log("❌ RAIN ERROR:", err);

    res.status(500).json({ error: "Rain fetch failed" });

  }

});

// ================= 🚜 AI IRRIGATION =================
app.get("/api/ai/irrigation", (req, res) => {

  const soilMoisture = parseInt(req.query.moisture);
  const rainChance = parseInt(req.query.rain);

  let pump = "OFF";

  if (soilMoisture < 30 && rainChance < 60) {

    pump = "ON";

  }

  res.json({
    pump
  });

});

// ================= 🔥 AI ROUTES =================
console.log("🔥 LOADING AI ROUTES...");
app.use("/api/ai", aiRoutes);
console.log("🔥 AI ROUTES ATTACHED");

// ================= TEST ROUTE =================
app.get("/api/ai/test", (req, res) => {

  res.json({ message: "AI TEST FROM SERVER 🚀" });

});

// ================= DEFAULT =================
app.get("/", (req, res) => {

  res.send("🚀 Agro AI Backend Running...");

});

// ================= START SERVER =================
app.listen(5000, () => {

  console.log("🚀 Server running on http://localhost:5000");

});