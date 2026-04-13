import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

import sensorRoutes from "./routes/sensorRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ __dirname fix (ES Module)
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

// ================= REGISTER =================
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

    console.log("✅ USER REGISTERED:", email);

    res.json({ message: "Registered successfully" });

  } catch (err) {
    console.log("❌ REGISTER ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= LOGIN =================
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

// 📁 Absolute path
const cameraDir = path.join(__dirname, "cameraUploads");

// 📁 Create folder if not exists
if (!fs.existsSync(cameraDir)) {
  fs.mkdirSync(cameraDir, { recursive: true });
  console.log("📁 cameraUploads folder created");
}

// 📸 Multer config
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

// 📸 Upload API
app.post("/api/camera/upload", upload.single("image"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file received" });
    }

    console.log("📸 Image Saved:", req.file.filename);

    res.json({
      message: "Image saved successfully",
      file: req.file.filename
    });

  } catch (err) {
    console.log("❌ UPLOAD ERROR:", err);
    res.status(500).json({ message: "Upload failed" });
  }
});

// 📂 Get images
app.get("/api/camera/images", (req, res) => {
  try {
    fs.readdir(cameraDir, (err, files) => {
      if (err) {
        console.log("❌ READ ERROR:", err);
        return res.status(500).json([]);
      }

      console.log("📸 Images List:", files);
      res.json(files);
    });

  } catch (err) {
    console.log("❌ FETCH ERROR:", err);
    res.status(500).json([]);
  }
});

// 📂 Static access
app.use("/cameraUploads", express.static(cameraDir));

// ================= SENSOR ROUTES (IOT) =================
app.use("/api/sensors", sensorRoutes);

// ================= DEFAULT ROUTE =================
app.get("/", (req, res) => {
  res.send("🚀 Agro AI Backend Running...");
});

// ================= START SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});