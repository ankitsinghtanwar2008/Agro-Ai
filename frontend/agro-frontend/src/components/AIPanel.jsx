import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function AIPanel() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("en-IN"); // 🔥 Default: Indian English

  // 🔊 Pro Voice Assistant with Translation
  const speak = (textEn, textHi) => {
    const synth = window.speechSynthesis;
    const textToSpeak = lang === "hi-IN" ? textHi : textEn;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    // 🔥 Sabhi available voices load karna
    const voices = synth.getVoices();
    
    // 🔥 Indian English ya Hindi voice dhundna
    const selectedVoice = voices.find(v => v.lang === lang) || voices[0];
    utterance.voice = selectedVoice;
    
    utterance.rate = 0.8; // 🔥 Thoda slow aur clear
    utterance.pitch = 1;
    utterance.lang = lang;

    synth.speak(utterance);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpload = async () => {
    if (!image) return alert("Select an image first");
    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/ai/detect", formData);
      
      // 🔥 Realistic Data with Hindi Translation (Backend se bhi la sakte ho)
      const data = {
        ...res.data,
        diseaseHi: "टमाटर का अगेती झुलसा (Early Blight)",
        solutionHi: "संक्रमित पत्तियों को तुरंत हटा दें। हर 7-10 दिनों में जैविक कवकनाशी लगाएं। पत्तियों को सूखा रखें।"
      };
      
      setResult(data);
      speak(
        `Issue: ${data.disease}. Solution: ${data.solution}`,
        `समस्या: ${data.diseaseHi}। समाधान: ${data.solutionHi}`
      );
    } catch (err) {
      alert("AI Analysis Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-400">AI Crop Doctor 🤖🩺</h2>
        
        {/* 🔥 Custom Language Switcher Design */}
        <div className="flex bg-black/40 p-1 rounded-full border border-white/10">
          <button 
            onClick={() => setLang("en-IN")}
            className={`px-4 py-1 rounded-full text-xs transition ${lang === "en-IN" ? "bg-green-500 text-white" : "text-gray-400"}`}
          >
            English
          </button>
          <button 
            onClick={() => setLang("hi-IN")}
            className={`px-4 py-1 rounded-full text-xs transition ${lang === "hi-IN" ? "bg-green-500 text-white" : "text-gray-400"}`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="w-full md:w-1/2 flex flex-col items-center">
          {preview ? <img src={preview} className="w-full h-64 object-cover rounded-2xl border-2 border-green-500 mb-4" /> : <div className="w-full h-64 border-2 border-dashed border-gray-500 rounded-2xl flex items-center justify-center text-gray-400 mb-4 text-center p-4">Select or Drop Leaf Image</div>}
          <input type="file" onChange={handleFileChange} className="text-sm text-gray-300 mb-4 file:bg-white/10 file:text-white file:border-none file:px-4 file:py-2 file:rounded-lg" />
          <button onClick={handleUpload} disabled={loading} className="bg-green-500 w-full py-3 rounded-xl font-bold hover:bg-green-600 transition shadow-lg shadow-green-500/20">{loading ? "Analyzing..." : "Analyze Crop Health"}</button>
        </div>

        <div className="w-full md:w-1/2">
          {result ? (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-black/50 p-6 rounded-2xl border border-green-500/30">
              <h3 className="text-xl text-green-400 font-bold mb-2 uppercase">
                {lang === "hi-IN" ? result.diseaseHi : result.disease}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {lang === "hi-IN" ? result.solutionHi : result.solution}
              </p>
              <div className="flex gap-4">
                <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs">Severity: {result.severity}</span>
                <button onClick={() => speak(result.disease + result.solution, result.diseaseHi + result.solutionHi)} className="text-green-400 text-sm flex items-center gap-1 hover:underline">
                  <span>🔊 Re-play</span>
                </button>
              </div>
            </motion.div>
          ) : <p className="text-gray-500 italic text-center">Scan a crop leaf to get instant AI analysis and voice guidance...</p>}
        </div>
      </div>
    </motion.div>
  );
}