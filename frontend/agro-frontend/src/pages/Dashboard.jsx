import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartComponent from "../components/Chart";
import AIPanel from "../components/AIPanel";
import CameraPanel from "../components/CameraPanel"; // ✅ NEW ADD
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const userName = localStorage.getItem("userName") || "Farmer";

  const [sensorData, setSensorData] = useState({
    soilMoisture: 0,
    temperature: 0,
    humidity: 0,
    lightLevel: 0
  });

  const fetchSensorData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/sensors/latest");
      if (res.data) setSensorData(res.data);
    } catch (err) {
      console.error("Sensor fetch error:", err);
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 5000);
    return () => clearInterval(interval);
  }, []);

  const isMoistureLow = sensorData.soilMoisture < 30;
  const isPumpOn = isMoistureLow;

  // 🔥 SCROLL FUNCTION
  const scrollToSection = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-green-500/30">
      
      {/* 🎥 VIDEO */}
      <video autoPlay loop muted playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-1]">
        <source src="/earth.mp4" type="video/mp4" />
      </video>

      <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-[-1] backdrop-blur-[2px]" />

      {/* 🔥 NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar scrollToSection={scrollToSection} />
      </div>

      <div className="relative z-10 pt-16">
        
        {/* 🔹 HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
        >
          <div>
            <p className="text-green-400 text-xs uppercase tracking-[0.3em] font-bold mb-1">
              Global Satellite Monitoring
            </p>
            <h1 className="text-4xl font-extrabold">
              Welcome, {userName} 🤝
            </h1>
          </div>

          <div className="bg-black/40 border border-white/20 px-4 py-2 rounded-2xl backdrop-blur-xl">
            <p className="text-green-400 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              Live IoT Sync
            </p>
          </div>
        </motion.div>

        {/* 🔹 CARDS */}
        <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Card title="Soil Moisture" value={`${sensorData.soilMoisture}%`} />
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Card title="Temperature" value={`${sensorData.temperature}°C`} />
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Card title="Humidity" value={`${sensorData.humidity}%`} />
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Card title="Light Level" value={`${sensorData.lightLevel}%`} />
          </motion.div>
        </div>

        {/* 🔹 MAIN */}
        <div className="px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          {/* 📊 ANALYTICS SECTION */}
          <motion.div 
            id="analytics"
            className="lg:col-span-2 bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <h2 className="text-xl font-bold text-green-400 mb-6">
              Soil Analytics 📈
            </h2>

            <ChartComponent />
          </motion.div>

          {/* ⚡ SIDE PANEL */}
          <div className="flex flex-col gap-6">
            
            <motion.div className="bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl">
              <h3 className="text-lg font-bold text-green-400 mb-4">
                Smart Controls ⚡
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Pump</span>
                  <span className={isPumpOn ? "text-green-400" : "text-gray-400"}>
                    {isPumpOn ? "ON (Auto)" : "OFF"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Light</span>
                  <span className="text-blue-300">{sensorData.lightLevel}%</span>
                </div>

                <div className="flex justify-between">
                  <span>Soil Status</span>
                  <span className={isMoistureLow ? "text-red-400" : "text-green-400"}>
                    {isMoistureLow ? "Dry ⚠" : "Healthy ✅"}
                  </span>
                </div>
              </div>

              {isMoistureLow && (
                <div className="mt-4 bg-red-500/20 border border-red-500 p-3 rounded-xl text-red-400 text-sm">
                  ⚠ Low moisture detected! Pump activated.
                </div>
              )}
            </motion.div>

            <motion.div className="bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl">
              <h3 className="text-lg font-semibold text-orange-400 mb-4">
                Weather Forecast 🌤️
              </h3>

              <p className="text-2xl font-bold">Partly Cloudy</p>
              <p className="text-xs text-gray-400">Dehradun</p>
            </motion.div>
          </div>
        </div>

        {/* 📸 CAMERA SECTION (NEW - CORRECT PLACE) */}
        <div className="px-8 mb-12">
          <div className="bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl">
            <h2 className="text-xl font-bold text-green-400 mb-6">
              Live Camera Monitoring 📸
            </h2>

            <CameraPanel />
          </div>
        </div>

        {/* 🤖 AI SECTION */}
        <div id="ai" className="px-8 pb-16">
          <AIPanel />
        </div>

      </div>
    </div>
  );
}