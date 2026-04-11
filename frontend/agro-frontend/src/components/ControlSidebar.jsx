import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ControlSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [kisanMode, setKisanMode] = useState(false);
  const [pumpState, setPumpState] = useState(false);
  const [autoIrrigation, setAutoIrrigation] = useState(false);
  const [startPump, setStartPump] = useState(30);
  const [stopPump, setStopPump] = useState(75);

  // ✅ USER NAME FETCH
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  // 🔹 CLOSED BUTTON
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-1/2 left-0 -translate-y-1/2 z-[9999] bg-black/40 backdrop-blur-xl py-4 px-2 rounded-r-2xl border border-white/20 text-gray-300 hover:text-white hover:bg-green-500/30 transition-all shadow-lg"
      >
        ➤
      </button>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: -320 }}
        animate={{ x: 0 }}
        exit={{ x: -320 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 w-80 h-screen bg-black/30 backdrop-blur-2xl text-white p-6 border-r border-white/10 flex flex-col gap-8 overflow-y-auto z-[9999]"
      >
        {/* 🔥 CLOSE BUTTON (LEFT ARROW) */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-5 text-gray-300 hover:text-green-400 text-xl transition"
        >
          👈
        </button>

        {/* 🔥 HEADER (ONLY NAME) */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4 text-green-400">
            👤 {userName}
          </h2>

          <button
            onClick={handleLogout}
            className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 hover:scale-105 transition shadow-lg"
          >
            🚪 Logout
          </button>
        </div>

        <hr className="border-white/10" />

        {/* 🎛️ CONTROLS */}
        <div>
          <h3 className="text-green-400 font-bold mb-4">🎛️ Controls</h3>

          <div
            onClick={() => setKisanMode(!kisanMode)}
            className={`flex justify-between items-center p-3 rounded-xl cursor-pointer ${
              kisanMode ? "bg-green-500/30" : "bg-white/5"
            }`}
          >
            <span>Kisan Mode</span>
            <div
              className={`w-10 h-5 flex items-center rounded-full p-1 ${
                kisanMode ? "bg-green-500" : "bg-gray-600"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full transform ${
                  kisanMode ? "translate-x-5" : ""
                } transition`}
              ></div>
            </div>
          </div>
        </div>

        {/* 💧 PUMP */}
        <div>
          <h3 className="text-green-400 font-bold mb-4">💧 Pump Control</h3>

          <div
            onClick={() => setPumpState(!pumpState)}
            className={`flex justify-between items-center p-3 rounded-xl cursor-pointer ${
              pumpState ? "bg-blue-500/30" : "bg-white/5"
            }`}
          >
            <span>Pump Status</span>
            <div
              className={`w-10 h-5 flex items-center rounded-full p-1 ${
                pumpState ? "bg-blue-500" : "bg-gray-600"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full transform ${
                  pumpState ? "translate-x-5" : ""
                } transition`}
              ></div>
            </div>
          </div>
        </div>

        {/* ⚙️ AUTO MODE */}
        <div>
          <h3 className="text-green-400 font-bold mb-4">⚙️ Auto Irrigation</h3>

          <div
            onClick={() => setAutoIrrigation(!autoIrrigation)}
            className={`flex justify-between items-center p-3 rounded-xl cursor-pointer ${
              autoIrrigation ? "bg-purple-500/30" : "bg-white/5"
            }`}
          >
            <span>Auto Mode</span>
            <div
              className={`w-10 h-5 flex items-center rounded-full p-1 ${
                autoIrrigation ? "bg-purple-500" : "bg-gray-600"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full transform ${
                  autoIrrigation ? "translate-x-5" : ""
                } transition`}
              ></div>
            </div>
          </div>

          {/* 🎚 SLIDERS */}
          <div className="mt-6">
            <p className="text-sm mb-1">Start Pump: {startPump}%</p>
            <input
              type="range"
              min="0"
              max="100"
              value={startPump}
              onChange={(e) => setStartPump(e.target.value)}
              className="w-full accent-green-500"
            />
          </div>

          <div className="mt-4">
            <p className="text-sm mb-1">Stop Pump: {stopPump}%</p>
            <input
              type="range"
              min="0"
              max="100"
              value={stopPump}
              onChange={(e) => setStopPump(e.target.value)}
              className="w-full accent-red-500"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ControlSidebar;