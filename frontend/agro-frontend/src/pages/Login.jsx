import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login({ setToken }) {
  const [data, setData] = useState({ email: "", password: "", captchaInput: "" });
  const [captcha, setCaptcha] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let cap = "";
    for (let i = 0; i < 6; i++) {
      cap += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(cap);
  };

  useEffect(() => {
    generateCaptcha();
    const interval = setInterval(generateCaptcha, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    if (data.captchaInput.trim() !== captcha) {
      alert("Wrong Captcha!");
      generateCaptcha();
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", data);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1a] text-white relative overflow-hidden">
      {/* Premium subtle background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.08),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-[360px] p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold text-white/90">Welcome Back</h2>
          <button
            onClick={() => navigate("/signup")}
            className="text-sm text-white/60 hover:text-white transition"
          >
            Signup
          </button>
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          autoComplete="username"
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 placeholder:text-white/40 text-white/90 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />

        {/* Password with Monkey Toggle */}
        <div className="relative mt-3">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="new-password"
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 placeholder:text-white/40 text-white/90 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-2.5 text-lg"
          >
            {showPassword ? "🙈" : "👀"}
          </button>
        </div>

        {/* Captcha */}
        <div className="mt-4 flex items-center justify-between px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-sm">
          <span className="tracking-widest text-white/80">{captcha}</span>
          <button
            onClick={generateCaptcha}
            className="text-white/50 hover:text-white"
          >
            Refresh
          </button>
        </div>

        <input
          placeholder="Enter Captcha"
          value={data.captchaInput}
          onChange={(e) => setData({ ...data, captchaInput: e.target.value })}
          className="w-full mt-3 px-3 py-2 rounded-lg bg-black/40 border border-white/10 placeholder:text-white/40 text-white/90 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />

        {/* Login Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="mt-5 w-full py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 font-medium shadow-lg hover:opacity-90"
        >
          Login
        </motion.button>
      </motion.div>
    </div>
  );
}