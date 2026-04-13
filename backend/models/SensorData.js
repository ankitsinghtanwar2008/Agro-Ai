
import mongoose from "mongoose";

const sensorSchema = new mongoose.Schema({
  soilMoisture: { type: Number, required: true },
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  lightLevel: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("SensorData", sensorSchema);