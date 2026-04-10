import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login({ setToken }) {
  const [data, setData] = useState({
    email: "",
    password: "",
    captchaInput: ""
  });

  const [captcha, setCaptcha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // 🔐 CAPTCHA
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    let cap = "";
    for (let i = 0; i < 6; i++) {
      cap += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(cap);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // 🚀 LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.captchaInput !== captcha) {
      alert("❌ Wrong Captcha!");
      generateCaptcha();
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email: data.email.trim().toLowerCase(),
          password: data.password.trim()
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.userName);

      setToken(res.data.token);

      alert("✅ Login Successful!");
      navigate("/dashboard");

    } catch (err) {
      alert("❌ " + (err.response?.data?.message || "Login Failed"));
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1a] text-white relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.1),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-[360px] p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold">Welcome Back</h2>
          <button
            onClick={() => navigate("/signup")}
            className="text-sm text-indigo-400 hover:text-indigo-300"
          >
            Signup
          </button>
        </div>

        <form onSubmit={handleSubmit} autoComplete="on">

          {/* 📧 EMAIL (AUTOFILL ENABLE) */}
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className="w-full px-3 py-2 mb-3 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          />

          {/* 🔐 PASSWORD (NO AUTOFILL) */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password" // ❌ disable suggestions
              placeholder="Password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              className="w-full px-3 py-2 mb-3 rounded-lg bg-black/40 border border-white/10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 text-lg"
            >
              {showPassword ? "👀" : "🙈"}
            </button>
          </div>

          {/* CAPTCHA */}
          <div className="flex justify-between items-center bg-black/40 px-3 py-2 rounded-lg mb-2">
            <span className="tracking-widest font-mono">{captcha}</span>
            <button type="button" onClick={generateCaptcha} className="text-sm text-gray-400 hover:text-white">
              Refresh
            </button>
          </div>

          <input
            placeholder="Enter Captcha"
            value={data.captchaInput}
            onChange={(e) =>
              setData({ ...data, captchaInput: e.target.value })
            }
            className="w-full px-3 py-2 mb-4 rounded-lg bg-black/40 border border-white/10"
          />

          {/* BUTTON */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg font-medium"
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>

        </form>
      </motion.div>
    </div>
  );
}