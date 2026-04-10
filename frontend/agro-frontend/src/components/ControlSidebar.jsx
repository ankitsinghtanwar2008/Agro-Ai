import React, { useState } from 'react';

const ControlSidebar = () => {
  // Sidebar Hide/Show State
  const [isOpen, setIsOpen] = useState(true);

  // States for toggles and sliders
  const [kisanMode, setKisanMode] = useState(false);
  const [pumpState, setPumpState] = useState(false);
  const [autoIrrigation, setAutoIrrigation] = useState(false);
  const [startPump, setStartPump] = useState(30);
  const [stopPump, setStopPump] = useState(75);

  // 🚪 LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("token"); // Browser se login token delete karega
    window.location.href = "/login"; // User ko seedha login page par bhej dega
  };

  // Agar Sidebar Closed hai
  if (!isOpen) {
    return (
      <div className="h-full bg-[#111612] w-16 border-r border-gray-800 flex flex-col items-center pt-6 transition-all duration-300 ease-in-out">
        <button 
          onClick={() => setIsOpen(true)}
          className="text-gray-400 hover:text-white transition-colors"
          title="Open Sidebar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    );
  }

  // Agar Sidebar Open hai
  return (
    <div className="w-80 h-full bg-[#111612] text-white p-6 border-r border-gray-800 flex flex-col gap-8 overflow-y-auto font-sans relative transition-all duration-300 ease-in-out">
      
      {/* Collapse Arrow Button */}
      <button 
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        title="Close Sidebar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>

      {/* Header & Logout */}
      <div className="mt-4">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          👋 Welcome, Abhinav Gupta
        </h2>
        
        <button 
          onClick={handleLogout}
          className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-2 px-6 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all flex items-center gap-2"
        >
          🚪 LOGOUT
        </button>
      </div>

      <hr className="border-gray-700" />

      {/* Controls Section */}
      <div>
        <h3 className="text-[#a4d69f] text-xl font-bold flex items-center gap-2 mb-4">
          🎛️ Controls
        </h3>
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            type="checkbox" 
            className="w-5 h-5 rounded bg-gray-800 border-gray-600 focus:ring-blue-500"
            checked={kisanMode}
            onChange={(e) => setKisanMode(e.target.checked)}
          />
          <span className="font-medium">IN Kisan Mode (हिंदी)</span>
        </label>
      </div>

      {/* Hardware Control Section */}
      <div>
        <h3 className="text-[#a4d69f] text-xl font-bold flex items-center gap-2 mb-2">
          🕹️ Hardware Control
        </h3>
        <p className="text-gray-300 text-sm mb-4">
          Control field equipment directly from dashboard.
        </p>
        
        <div className="flex items-center gap-3 mb-6">
          <div 
            className={`w-11 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${pumpState ? 'bg-blue-500' : 'bg-gray-600'}`}
            onClick={() => setPumpState(!pumpState)}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${pumpState ? 'translate-x-5' : ''}`}></div>
          </div>
          <span className="font-medium flex items-center gap-2">
            💧 Main Water Pump
          </span>
        </div>

        <button className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all flex justify-center items-center gap-2">
          🔄 REFRESH DATA
        </button>
      </div>

      <hr className="border-gray-700" />

      {/* Notification Center */}
      <div>
        <h3 className="text-[#a4d69f] text-xl font-bold flex items-center gap-2 mb-4">
          📜 Notification Center
        </h3>
        <button className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all flex justify-center items-center gap-2">
          🔔 VIEW ALERT HISTORY
        </button>
      </div>

      <hr className="border-gray-700" />

      {/* Smart Auto-Mode */}
      <div>
        <h3 className="text-[#a4d69f] text-xl font-bold flex items-center gap-2 mb-4">
          ⚙️ Smart Auto-Mode
        </h3>
        
        <div className="flex items-center gap-3 mb-6">
          <div 
            className={`w-11 h-6 rounded-full flex items-center p-1 cursor-pointer transition-colors ${autoIrrigation ? 'bg-blue-500' : 'bg-gray-600'}`}
            onClick={() => setAutoIrrigation(!autoIrrigation)}
          >
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${autoIrrigation ? 'translate-x-5' : ''}`}></div>
          </div>
          <span className="font-medium">Enable Auto-Irrigation</span>
        </div>

        {/* Start Pump Slider */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-1">
            <span>Start Pump at (%)</span>
            <span className="text-red-400">{startPump}</span>
          </div>
          <input 
            type="range" 
            min="0" max="100" 
            value={startPump}
            onChange={(e) => setStartPump(e.target.value)}
            className="w-full accent-red-500 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Stop Pump Slider */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Stop Pump at (%)</span>
            <span className="text-red-400">{stopPump}</span>
          </div>
          <input 
            type="range" 
            min="0" max="100" 
            value={stopPump}
            onChange={(e) => setStopPump(e.target.value)}
            className="w-full accent-red-500 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

    </div>
  );
};

export default ControlSidebar;