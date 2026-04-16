import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartComponent from "../components/Chart";
import AIPanel from "../components/AIPanel";
import CameraPanel from "../components/CameraPanel";
import WeatherCard from "../components/WeatherCard";
import WindGauge from "../components/WindGauge";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {

const userName = localStorage.getItem("userName") || "Farmer";

// ================= SENSOR =================
const [sensorData, setSensorData] = useState({
  soilMoisture: 0,
  temperature: 0,
  humidity: 0,
  lightLevel: 0
});

// 🔥 NEW: HISTORY FOR GRAPH
const [history, setHistory] = useState([]);

const [weather, setWeather] = useState(null);
const [rainChance, setRainChance] = useState(0);
const [windSpeed, setWindSpeed] = useState(8);

// ================= FETCH SENSOR =================
const fetchSensorData = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/sensors/latest");

    if (res?.data) {
      setSensorData(res.data);

      // 🔥 LIVE GRAPH DATA STORE
      setHistory(prev => [
        ...prev.slice(-9),
        {
          soil: res.data.soilMoisture,
          temp: res.data.temperature,
          hum: res.data.humidity,
          light: res.data.lightLevel
        }
      ]);
    }

  } catch (err) {
    console.log("Sensor error:", err);
  }
};

// ================= WEATHER =================
const fetchWeather = async (lat, lon) => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/weather/gps?lat=${lat}&lon=${lon}`
    );

    if (res?.data) {
      setWeather(res.data);
    }
  } catch (err) {
    console.log("Weather error:", err);
  }
};

const fetchRain = async (lat, lon) => {
  try {
    const res = await axios.get(
      `http://localhost:5000/api/weather/rain?lat=${lat}&lon=${lon}`
    );

    if (res?.data?.length > 0) {
      setRainChance(Math.round(res.data[0].probability * 100));
    }
  } catch (err) {
    console.log("Rain error:", err);
  }
};

const getLocation = () => {
  if (!navigator.geolocation) return;

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      fetchWeather(lat, lon);
      fetchRain(lat, lon);
    },
    (err) => {
      console.log("GPS error:", err);
    }
  );
};

// ================= 🔥 SMART CONTROL (UPDATED LOGIC) =================
const [pumpDecision, setPumpDecision] = useState("OFF");

useEffect(() => {
  const moisture = sensorData.soilMoisture;

  // ✅ IoT LOGIC MATCH
  if (moisture < 40) {
    setPumpDecision("ON");
  } 
  else if (moisture > 60) {
    setPumpDecision("OFF");
  }
  // between 40–60 → previous state maintain

}, [sensorData]);

// ================= INIT =================
useEffect(() => {
  fetchSensorData();
  getLocation();

  const interval = setInterval(fetchSensorData, 5000);
  return () => clearInterval(interval);
}, []);

// ================= WIND =================
useEffect(() => {
  const windInterval = setInterval(() => {
    const randomSpeed = Math.floor(Math.random() * (15 - 6 + 1)) + 6;
    setWindSpeed(randomSpeed);
  }, 3000);

  return () => clearInterval(windInterval);
}, []);

// 🔥 UPDATED CONDITION
const isMoistureLow = sensorData.soilMoisture < 40;

const scrollToSection = (id) => {
  if (id === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  }
};

return (

<div className="relative min-h-screen text-white font-sans">

<video autoPlay loop muted className="fixed top-0 left-0 w-full h-full object-cover -z-10">
<source src="/earth.mp4" type="video/mp4" />
</video>

<div className="fixed top-0 left-0 w-full h-full bg-black/60 -z-10"></div>

<div className="fixed top-0 left-0 w-full z-50">
<Navbar scrollToSection={scrollToSection} />
</div>

<div className="relative z-10 pt-16">

<motion.div
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
className="px-8 flex justify-between items-center"
>

<div>
<p className="text-green-400 text-xs uppercase tracking-[0.3em]">
Global Satellite Monitoring
</p>

<h1 className="text-4xl font-extrabold">
Welcome, {userName} 🤝
</h1>
</div>

</motion.div>

<div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

<Card title="Soil Moisture" value={`${sensorData.soilMoisture}%`} />
<Card title="Temperature" value={`${sensorData.temperature}°C`} />
<Card title="Humidity" value={`${sensorData.humidity}%`} />
<Card title="Light Level" value={`${sensorData.lightLevel}%`} />

</div>

<div id="analytics" className="px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">

<div className="lg:col-span-2 bg-black/40 p-6 rounded-3xl">

<h2 className="text-xl font-bold text-green-400 mb-6">
Soil Analytics
</h2>

{/* 🔥 LIVE GRAPH */}
<ChartComponent data={history} />

</div>

<div className="flex flex-col gap-6">

<div className="bg-gradient-to-br from-black/60 to-black/30 backdrop-blur-xl border border-green-400/20 p-6 rounded-3xl shadow-2xl">

<h3 className="text-lg font-bold text-green-400 mb-6 tracking-wide">
Smart Controls ⚡
</h3>

<div className="flex flex-col gap-5">

<motion.div whileHover={{ scale: 1.03 }}
className="flex justify-between items-center bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">

<span className="text-gray-300 font-medium">
Irrigation Pump
</span>

<div className={`px-4 py-1 rounded-full text-sm font-bold
${pumpDecision === "ON"
? "bg-green-500/20 text-green-400 border border-green-400"
: "bg-gray-500/20 text-gray-300 border border-gray-400"}`}>

{pumpDecision}

</div>

</motion.div>

<motion.div whileHover={{ scale: 1.03 }}
className="flex justify-between items-center bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">

<span className="text-gray-300 font-medium">
Light Level
</span>

<span className="text-blue-400 font-bold text-lg">
{sensorData.lightLevel}%
</span>

</motion.div>

<motion.div whileHover={{ scale: 1.03 }}
className="flex justify-between items-center bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/10">

<span className="text-gray-300 font-medium">
Soil Status
</span>

<span className={`font-bold text-lg
${isMoistureLow ? "text-red-400" : "text-green-400"}`}>

{isMoistureLow ? "Dry ⚠" : "Healthy"}

</span>

</motion.div>

{isMoistureLow && (

<motion.div
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
className="bg-red-500/10 border border-red-500/40 backdrop-blur-md
p-4 rounded-xl text-red-400 text-center font-semibold shadow-lg"
>

⚠ Low moisture detected! Pump activated automatically.

</motion.div>

)}

</div>

</div>

<WeatherCard weather={weather} />

</div>

</div>

<div id="camera" className="px-8 mb-12">
<div className="bg-black/40 p-6 rounded-3xl">

<h2 className="text-xl font-bold text-green-400 mb-6">
Live Camera Monitoring
</h2>

<CameraPanel />

</div>
</div>

<div id="ai" className="px-8 pb-16">
<AIPanel />
</div>

</div>

<div className="fixed bottom-6 right-6 z-50">
<WindGauge speed={windSpeed} />
</div>

</div>

);

}