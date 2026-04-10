import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartComponent from "../components/Chart";
import AIPanel from "../components/AIPanel";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const userName = localStorage.getItem("userName") || "Farmer";
  const [moisture, setMoisture] = useState(45);

  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture(prev => (prev > 30 ? prev - 1 : 45));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-green-500/30">
      
      {/* 🎥 FIXED VIDEO BACKGROUND */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-1] pointer-events-none"
      >
        <source src="/earth.mp4" type="video/mp4" />
      </video>

      {/* 🌑 DARK OVERLAY */}
      <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-[-1] backdrop-blur-[2px]"></div>

      {/* 🧭 SCROLLABLE CONTENT */}
      <div className="relative z-10">
        <Navbar />
        
        {/* 🔹 HEADER SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-8 pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
        >
          <div>
            <p className="text-green-400 text-xs uppercase tracking-[0.3em] font-bold mb-1 drop-shadow-md">Global Satellite Monitoring</p>
            <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">Welcome, {userName} 🤝</h1>
          </div>
          <div className="bg-black/40 border border-white/20 px-4 py-2 rounded-2xl backdrop-blur-xl">
            <p className="text-green-400 text-sm font-mono flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
              Satellite Sync: Active
            </p>
          </div>
        </motion.div>

        {/* 🔹 TOP ANALYTICS CARDS */}
        <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }}>
            <Card title="Soil Moisture" value={`${moisture}%`} />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }}>
            <Card title="Temperature" value="24°C" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }}>
            <Card title="Soil pH Level" value="6.8" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 400 }}>
            <Card title="Air Humidity" value="75%" />
          </motion.div>
        </div>

        {/* 🔹 MAIN CONTENT: CHART + SMART PANEL */}
        <div className="px-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          <motion.div 
            className="lg:col-span-2 bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-green-400">
                Soil Health Analytics 📈
              </h2>
            </div>
            <ChartComponent />
          </motion.div>

          <div className="flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-br from-green-600/30 to-emerald-900/30 border border-green-500/30 p-6 rounded-[2.5rem] backdrop-blur-2xl"
            >
              <h3 className="text-lg font-bold text-green-400 mb-3 flex items-center gap-2">
                Smart Advice 💡
              </h3>
              <div className="text-gray-200 text-sm leading-relaxed space-y-2">
                {moisture < 40 ? (
                  <>
                    <p className="font-semibold text-orange-400 italic">Critical: Low Soil Moisture Detected!</p>
                    <p>• Activate the smart drip irrigation system for at least 25 minutes.</p>
                    <p>• Avoid nitrogen-based fertilizers until moisture stabilizes.</p>
                    <p>• Current humidity is high, keep a check on potential fungal growth.</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-green-400 italic">Optimal: Field Conditions are Stable.</p>
                    <p>• No additional irrigation required for the next 12 hours.</p>
                    <p>• Perfect timing for organic mulching to preserve ground temperature.</p>
                    <p>• Use potassium-rich boosters to enhance crop immunity against pests.</p>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-black/40 border border-white/10 p-6 rounded-[2.5rem] backdrop-blur-2xl"
            >
              <h3 className="text-lg font-semibold mb-4 text-orange-400">Weather Forecast 🌤️</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-black">Partly Cloudy</p>
                  <p className="text-xs text-gray-400 uppercase mt-1">Dehradun, Uttarakhand</p>
                </div>
                <div className="text-5xl animate-bounce">⛅</div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs">
                <span>Wind: 8km/h</span>
                <span>Rain Chance: 15%</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 🤖 AI CROP DOCTOR SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-8 pb-16"
        >
          <AIPanel />
        </motion.div>
      </div>

    </div>
  );
}