import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ControlSidebar from './components/ControlSidebar';

// Dashboard Layout (same, only bg removed)
const DashboardLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">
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