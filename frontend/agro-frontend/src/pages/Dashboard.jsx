import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartComponent from "../components/Chart";
import AIPanel from "../components/AIPanel";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      <Navbar />

      {/* 🔹 TOP CARDS */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card title="Soil Moisture" value="45%" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card title="Temperature" value="28°C" />
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card title="pH Level" value="6.5" />
        </motion.div>

      </div>

      {/* 🔥 MAIN SECTION (GRAPH + FEATURES) */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 📊 LEFT: GRAPH */}
        <motion.div 
          className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-xl mb-4 text-green-400">Soil Analytics 📊</h2>
          <ChartComponent />
        </motion.div>

        {/* ⚡ RIGHT: FEATURES PANEL */}
        <motion.div 
          className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg flex flex-col gap-4"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-xl text-green-400">Smart Controls ⚡</h2>

          {/* 🌿 Irrigation */}
          <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg">
            <span>Irrigation System</span>
            <button className="bg-green-500 px-3 py-1 rounded">ON</button>
          </div>

          {/* 🌡 Weather */}
          <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg">
            <span>Weather Forecast</span>
            <span className="text-green-400">Sunny ☀️</span>
          </div>

          {/* 🧪 Soil Status */}
          <div className="flex justify-between items-center bg-black/40 p-3 rounded-lg">
            <span>Soil Status</span>
            <span className="text-green-400">Healthy ✅</span>
          </div>

          {/* 🚨 Alert */}
          <div className="bg-red-500/20 p-3 rounded-lg text-red-400">
            ⚠ Low moisture detected!
          </div>

        </motion.div>

      </div>

      {/* 🤖 AI PANEL */}
      <div className="p-6">
        <AIPanel />
      </div>

    </div>
  );
}