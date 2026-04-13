

import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// ==========================================
// 1. DEFINE MODEL DIRECTLY HERE (No Import Needed!)
// ==========================================
const sensorSchema = new mongoose.Schema({
  soilMoisture: { type: Number, required: true },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  lightLevel: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

// Check if model exists to prevent overwrite errors, otherwise create it
const SensorData = mongoose.models.SensorData || mongoose.model("SensorData", sensorSchema);

// ==========================================
// 2. DEFINE API ROUTES
// ==========================================

// POST Route: Raspberry Pi se data receive karne ke liye
router.post("/upload", async (req, res) => {
  try {
    const { soilMoisture, temperature, humidity, lightLevel } = req.body;

    if (soilMoisture === undefined || temperature === undefined || humidity === undefined || lightLevel === undefined) {
      return res.status(400).json({ error: "Missing sensor data fields" });
    }

    const newData = new SensorData({ soilMoisture, temperature, humidity, lightLevel });
    await newData.save();

    res.status(201).json({ message: "Sensor data saved successfully!" });
  } catch (err) {
    console.error("Error saving sensor data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET Route: Dashboard ko latest data bhejne ke liye
router.get("/latest", async (req, res) => {
  try {
    const latestData = await SensorData.findOne().sort({ timestamp: -1 });

    if (!latestData) {
      return res.status(200).json({ soilMoisture: 0, temperature: 0, humidity: 0, lightLevel: 0 });
    }

    res.status(200).json(latestData);
  } catch (err) {
    console.error("Error fetching latest data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET Route: Chart ke liye history data
router.get("/history", async (req, res) => {
    try {
        const historyData = await SensorData.find().sort({ timestamp: -1 }).limit(20);
        res.status(200).json(historyData.reverse());
    } catch (err) {
        console.error("Error fetching history:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;