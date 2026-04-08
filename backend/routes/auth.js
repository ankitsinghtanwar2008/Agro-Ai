import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import twilio from "twilio";

const router = express.Router();

// 🔐 Twilio setup
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

//
// ================= SEND OTP =================
//
router.post("/send-otp", async (req, res) => {
  try {
    const { mobile } = req.body;

    if (!mobile) {
      return res.status(400).json({ message: "Mobile number required" });
    }

    // 🔹 OTP generate
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    console.log("📲 Sending OTP to:", mobile);
    console.log("🔑 OTP:", otp);

    let user = await User.findOne({ mobile });

    if (!user) {
      user = new User({ mobile });
    }

    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // 🔥 TRY TWILIO SEND
    try {
      const message = await client.messages.create({
        body: `Your OTP is ${otp}`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: mobile
      });

      console.log("✅ Twilio SID:", message.sid);

      res.json({ message: "OTP sent successfully" });

    } catch (twilioErr) {
      console.error("❌ Twilio Error:", twilioErr.message);

      // 🔥 FALLBACK (IMPORTANT FOR TESTING)
      res.status(500).json({
        message: "OTP sending failed (Twilio issue)",
        debugOtp: otp // 👈 this helps frontend testing
      });
    }

  } catch (err) {
    console.error("❌ Server Error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

//
// ================= VERIFY OTP =================
//
router.post("/verify-otp", async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (user.otpExpires < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;

    await user.save();

    res.json({ message: "OTP verified successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "OTP verification failed" });
  }
});

//
// ================= SIGNUP =================
//
router.post("/signup", async (req, res) => {
  console.log(req.body);
  try {
    const { name, email, password, mobile } = req.body;

    const user = await User.findOne({ mobile });

    if (!user || !user.isVerified) {
      return res.status(400).json({ message: "Mobile not verified" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.name = name;
    user.email = email;
    user.password = hashedPassword;

    await user.save();

    res.json({ message: "User registered successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Signup failed" });
  }
});

//
// ================= LOGIN =================
//
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
});

export default router;