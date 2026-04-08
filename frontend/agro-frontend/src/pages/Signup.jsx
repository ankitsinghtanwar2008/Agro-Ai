import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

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

  // 🔐 CAPTCHA
  const generateCaptcha = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let cap = "";
    for (let i = 0; i < 6; i++) {
      cap += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(cap);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  // 📱 SEND OTP (JUST UI)
  const sendOtp = () => {
    alert("OTP Sent 📩 (Enter any 4 digits)");
  };

  // ✅ VERIFY OTP (ANY 4 DIGIT)
  const verifyOtp = () => {
    const otp = data.otp.trim();

    if (/^\d{4}$/.test(otp)) {
      setOtpVerified(true);
      alert("OTP Verified ✅");
    } else {
      alert("Invalid OTP ❌ (Enter 4 digits)");
    }
  };

  // 🚀 SUBMIT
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
    <div className="h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-white/10 p-6 rounded-xl backdrop-blur-lg w-96 space-y-3">

        {/* LOGIN BUTTON */}
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/login")}
            className="text-green-400 text-sm"
          >
            Login
          </button>
        </div>

        <h2 className="text-2xl text-green-400 text-center">Signup</h2>

        {/* NAME */}
        <input
          placeholder="Name"
          className="w-full p-2 bg-black rounded"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        {/* EMAIL */}
        <input
          placeholder="Email"
          className="w-full p-2 bg-black rounded"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 bg-black rounded"
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        {/* CONFIRM PASSWORD */}
        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-2 bg-black rounded"
          onChange={(e) =>
            setData({ ...data, confirmPassword: e.target.value })
          }
        />

        {/* MOBILE + SEND OTP */}
        <div className="flex gap-2">
          <input
            placeholder="Mobile"
            className="w-full p-2 bg-black rounded"
            onChange={(e) => setData({ ...data, mobile: e.target.value })}
          />
          <button onClick={sendOtp} className="bg-green-500 px-3 rounded">
            Send
          </button>
        </div>

        {/* 🔐 OTP SECTION (ALWAYS VISIBLE NOW) */}
        <div className="flex gap-2">
          <input
            placeholder="Enter OTP (any 4 digits)"
            className="w-full p-2 bg-black rounded"
            value={data.otp}
            onChange={(e) => setData({ ...data, otp: e.target.value })}
          />
          <button onClick={verifyOtp} className="bg-blue-500 px-3 rounded">
            Verify
          </button>
        </div>

        {/* CAPTCHA */}
        <div className="flex items-center justify-between bg-black p-2 rounded">
          <span className="text-green-400 font-bold tracking-widest">
            {captcha}
          </span>
          <button onClick={generateCaptcha} className="text-blue-400 text-sm">
            Refresh
          </button>
        </div>

        <input
          placeholder="Enter Captcha"
          className="w-full p-2 bg-black rounded"
          onChange={(e) =>
            setData({ ...data, captchaInput: e.target.value })
          }
        />

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="bg-green-500 w-full p-2 rounded mt-2"
        >
          Signup
        </button>

      </div>
    </div>
  );
}