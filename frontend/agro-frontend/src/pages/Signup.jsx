import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Signup() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    mobile: "",
    otp: "",
    captchaInput: ""
  });

  const [captcha, setCaptcha] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
  }, []);

  const handleEmailChange = (e) => {
    let value = e.target.value;
    if (value.endsWith("@")) {
      value = value + "gmail.com";
    }
    setData({ ...data, email: value });
  };

  const sendOtp = () => {
    alert("OTP Sent 📩 (Enter any 4 digits)");
  };

  const verifyOtp = () => {
    const otp = data.otp.trim();
    if (/^\d{4}$/.test(otp)) {
      setOtpVerified(true);
      alert("OTP Verified ✅");
    } else {
      alert("Invalid OTP ❌ (Enter 4 digits)");
    }
  };

  const handleSubmit = () => {
    if (!otpVerified) {
      alert("Please verify OTP first!");
      return;
    }
    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (data.captchaInput.trim() !== captcha) {
      alert("Wrong Captcha!");
      generateCaptcha();
      return;
    }
    alert("Signup Successful 🎉");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f19] text-white relative overflow-hidden">
      {/* Elegant gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(168,85,247,0.12),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-[380px] p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold tracking-wide text-white/90">
            Create Account
          </h2>
          <button
            onClick={() => navigate("/login")}
            className="text-sm text-white/60 hover:text-white transition"
          >
            Login
          </button>
        </div>

        {/* Inputs */}
        <div className="space-y-3">
          <InputField placeholder="Full Name" onChange={(e) => setData({ ...data, name: e.target.value })} />

          <InputField
            type="email"
            placeholder="Email"
            value={data.email}
            onChange={handleEmailChange}
          />

          {/* Password with Monkey Toggle */}
          <PasswordField
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            show={showPassword}
            toggleShow={() => setShowPassword(!showPassword)}
          />

          <PasswordField
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
            show={showConfirmPassword}
            toggleShow={() => setShowConfirmPassword(!showConfirmPassword)}
          />

          {/* Mobile + OTP */}
          <div className="flex gap-2">
            <InputField
              placeholder="Mobile"
              onChange={(e) => setData({ ...data, mobile: e.target.value })}
            />
            <button
              onClick={sendOtp}
              className="px-4 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
            >
              Send
            </button>
          </div>

          <div className="flex gap-2">
            <InputField
              placeholder="OTP"
              value={data.otp}
              onChange={(e) => setData({ ...data, otp: e.target.value })}
            />
            <button
              onClick={verifyOtp}
              className="px-4 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
            >
              Verify
            </button>
          </div>

          {/* Captcha */}
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-black/40 border border-white/10 text-sm">
            <span className="tracking-widest text-white/80">{captcha}</span>
            <button
              onClick={generateCaptcha}
              className="text-white/50 hover:text-white"
            >
              Refresh
            </button>
          </div>

          <InputField
            placeholder="Enter Captcha"
            onChange={(e) => setData({ ...data, captchaInput: e.target.value })}
          />
        </div>

        {/* Submit */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="mt-5 w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-lg hover:opacity-90 transition"
        >
          Create Account
        </motion.button>
      </motion.div>
    </div>
  );
}

function InputField({ type = "text", placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 placeholder:text-white/40 text-white/90 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
    />
  );
}

function PasswordField({ placeholder, value, onChange, show, toggleShow }) {
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 placeholder:text-white/40 text-white/90 focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
      />
      <button
        type="button"
        onClick={toggleShow}
        className="absolute right-2 top-2 text-lg"
      >
        {show ? "🙈" : "👀"}
      </button>
    </div>
  );
}