import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ControlSidebar from './components/ControlSidebar';

// 🛠️ FIX 1: DashboardLayout ko App component ke BAHAR rakha hai
// Isse component re-render optimization barkarar rahegi
const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-900 overflow-hidden">
      {/* Sidebar */}
      <ControlSidebar />
      
      {/* Main Dashboard Area */}
      <div className="flex-1 p-10 text-white overflow-y-auto">
        <Dashboard /> 
      </div>
    </div>
  );
};

export default function App() {
  // 🛠️ FIX 2: Token ko start mein hi localStorage se read kar liya
  // (Isse hume alag se useEffect lagane ki zarurat nahi padegi aur redirect glitch theek ho jayega)
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  const isLoggedIn = () => !!token;

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login setToken={setToken} />} />

        {/* Protected Dashboard Route */}
        <Route
          path="/dashboard"
          element={isLoggedIn() ? <DashboardLayout /> : <Navigate to="/login" replace />}
        />
      </Routes>
    </Router>
  );
}