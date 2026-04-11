import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function AIPanel() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("en-IN");

  const speak = (textEn, textHi) => {
    const synth = window.speechSynthesis;
    const textToSpeak = lang === "hi-IN" ? textHi : textEn;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    synth.cancel();
    synth.speak(utterance);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!image) return alert("Please select a leaf image first!");
    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/ai/detect", formData);
      const data = res.data;
      setResult(data);

      speak(
        `Analysis Result: ${data.disease}. Solution: ${data.solution}`,
        `नतीजा: ${data.diseaseHi}। समाधान: ${data.solutionHi}`
      );
    } catch (err) {
      alert("AI Service Offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-[0_0_80px_rgba(0,255,150,0.08)]"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-black text-green-400 uppercase">
          AI Crop Doctor 🌱
        </h2>

        <div className="flex bg-black/50 p-1 rounded-full border border-white/10">
          <button
            onClick={() => setLang("en-IN")}
            className={`px-5 py-1 rounded-full text-xs font-bold ${
              lang === "en-IN" ? "bg-green-500 text-white" : "text-gray-500"
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang("hi-IN")}
            className={`px-5 py-1 rounded-full text-xs font-bold ${
              lang === "hi-IN" ? "bg-green-500 text-white" : "text-gray-500"
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        
        {/* LEFT */}
        <div className="flex flex-col items-center w-full">

          {/* UPLOAD BOX */}
          <div className="w-full h-72 rounded-3xl border-2 border-dashed border-green-500/30 bg-black/40 flex items-center justify-center overflow-hidden relative group">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
            ) : (
              <div className="text-center text-gray-500">
                <div className="text-6xl mb-2 opacity-30">🌿</div>
                <p>Upload Leaf Image</p>
              </div>
            )}
          </div>

          {/* 🔥 PREMIUM FILE BUTTON */}
          <label className="mt-6 px-6 py-3 bg-black/50 border border-green-500/30 rounded-xl text-sm text-green-400 font-semibold cursor-pointer hover:bg-green-500 hover:text-white transition-all shadow-lg hover:shadow-green-500/30 flex items-center gap-2">
            📁 Choose File
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* RUN BUTTON */}
          <button
            onClick={handleUpload}
            disabled={loading}
            className="mt-6 w-full py-4 rounded-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 hover:scale-105 transition"
          >
            {loading ? "🔄 ANALYZING..." : "🚀 RUN AI ANALYSIS"}
          </button>
        </div>

        {/* RIGHT */}
        <div className="min-h-[320px]">
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-black/40 p-8 rounded-3xl border border-green-500/20"
            >
              <div className="flex justify-between mb-4">
                <span className="text-xs text-gray-500">AI Result</span>
                <span className="text-xs text-green-400 font-bold">
                  {result.confidence}
                </span>
              </div>

              <h3 className="text-2xl font-black mb-4">
                {lang === "hi-IN" ? result.diseaseHi : result.disease}
              </h3>

              <p className="text-gray-300 mb-6">
                {lang === "hi-IN" ? result.solutionHi : result.solution}
              </p>

              <button
                onClick={() =>
                  speak(
                    result.disease + ". " + result.solution,
                    result.diseaseHi + ". " + result.solutionHi
                  )
                }
                className="text-green-400 text-sm"
              >
                🔊 Play Voice
              </button>
            </motion.div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-600 text-sm italic border border-white/10 rounded-3xl bg-black/20 p-10">
              Upload image to start AI analysis 🌱
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}