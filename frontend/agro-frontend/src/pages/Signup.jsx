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

  // 📧 Email Auto Fill
  const handleEmailChange = (e) => {
    let value = e.target.value;
    if (value.endsWith("@")) {
      value += "gmail.com";
    }
    setData({ ...data, email: value });
  };

  // 📱 Fake OTP
  const sendOtp = () => {
    if (!data.mobile) return alert("Enter mobile number first");
    alert("📩 OTP Sent Successfully ");
  };

  const verifyOtp = () => {
    if (/^\d{4}$/.test(data.otp)) {
      setOtpVerified(true);
      alert("✅ OTP Verified");
    } else {
      alert("❌ Enter any 4 digit OTP");
    }
  };

  // 🚀 SUBMIT (🔥 ONLY THIS PART UPDATED)
  const handleSubmit = async () => {
    if (!otpVerified) {
      alert("Verify OTP first!");
      return;
    }

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (data.captchaInput !== captcha) {
      alert("Wrong Captcha!");
      generateCaptcha();
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email.trim().toLowerCase(),
          password: data.password.trim()
        })
      });

      const result = await res.json();

      if (!res.ok) {
        alert("❌ " + result.message);
        return;
      }

      alert("✅ Signup Successful");
      navigate("/login");

    } catch (err) {
      alert("❌ Server Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f1a] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.1),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-[380px] p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold">Create Account</h2>
          <button onClick={() => navigate("/login")} className="text-sm text-indigo-400 hover:text-indigo-300">
            Login
          </button>
        </div>

        {/* Inputs */}
        <div className="space-y-3">

          <Input placeholder="Full Name"
            onChange={(e) => setData({ ...data, name: e.target.value })} />

          <Input placeholder="Email"
            value={data.email}
            onChange={handleEmailChange} />

          {/* Password */}
          <PasswordField
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            show={showPassword}
            toggle={() => setShowPassword(!showPassword)}
          />

          <PasswordField
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
            show={showConfirmPassword}
            toggle={() => setShowConfirmPassword(!showConfirmPassword)}
          />

          {/* Mobile + OTP */}
          <div className="flex gap-2">
            <Input placeholder="Mobile Number"
              onChange={(e) => setData({ ...data, mobile: e.target.value })} />
            <button onClick={sendOtp} className="px-3 bg-white/10 rounded-lg">
              Send OTP
            </button>
          </div>

          <div className="flex gap-2">
            <Input placeholder="Enter OTP"
              onChange={(e) => setData({ ...data, otp: e.target.value })} />
            <button onClick={verifyOtp} className="px-3 bg-white/10 rounded-lg">
              Verify
            </button>
          </div>

          {/* CAPTCHA */}
          <div className="flex justify-between items-center bg-black/40 px-3 py-2 rounded-lg">
            <span className="tracking-widest font-mono">{captcha}</span>
            <button onClick={generateCaptcha} className="text-sm text-gray-400 hover:text-white">
              Refresh
            </button>
          </div>

          <Input placeholder="Enter Captcha"
            onChange={(e) => setData({ ...data, captchaInput: e.target.value })} />

        </div>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          className="mt-5 w-full py-2 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg font-medium"
        >
          Create Account
        </motion.button>

      </motion.div>
    </div>
  );
}

// 🔹 INPUT COMPONENT
function Input({ placeholder, value, onChange }) {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10 focus:outline-none focus:ring-1 focus:ring-indigo-500"
    />
  );
}

// 🔹 PASSWORD COMPONENT
function PasswordField({ placeholder, value, onChange, show, toggle }) {
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/10"
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute right-3 top-2 text-lg"
      >
        {show ? "👀" : "🙈"}
      </button>
    </div>
  );
}