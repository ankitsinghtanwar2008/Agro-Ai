import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken }) {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", data);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-white/10 p-6 rounded-xl backdrop-blur-lg relative w-96">
        {/* Top-right Signup button */}
        <button
          onClick={() => navigate("/signup")}
          className="absolute top-4 right-4 text-green-400 hover:underline"
        >
          Signup
        </button>

        <h2 className="text-2xl mb-4 text-green-400">Login</h2>

        {/* ✅ Email input with browser suggestion */}
        <input
          type="email"
          name="email"
          autoComplete="username"   // browser will suggest previously entered emails
          placeholder="Email"
          className="block mb-2 p-2 w-full bg-black"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        {/* ✅ Password input - never suggested */}
        <input
          type="password"
          name="password"
          autoComplete="new-password" // ensures browser won't suggest saved password
          placeholder="Password"
          className="block mb-2 p-2 w-full bg-black"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={handleSubmit}
          className="bg-green-500 w-full p-2 mt-2"
        >
          Login
        </button>
      </div>
    </div>
  );
}