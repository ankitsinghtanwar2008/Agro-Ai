import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function AIPanel() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("en-IN"); 

  // Voice Assistant
  const speak = (textEn, textHi) => {
    const synth = window.speechSynthesis;
    const textToSpeak = lang === "hi-IN" ? textHi : textEn;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.9;
    synth.cancel(); // Stop any previous speech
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
      
      // Dynamic voice feedback
      speak(
        `Analysis Result: ${data.disease}. Solution: ${data.solution}`,
        `नतीजा: ${data.diseaseHi}। समाधान: ${data.solutionHi}`
      );
    } catch (err) {
      console.error(err);
      alert("AI Service Offline. Make sure both Python and Node servers are running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="bg-black/40 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-green-500 italic tracking-widest uppercase">AI Crop Doctor 🩺</h2>
        
        <div className="flex bg-black/60 p-1 rounded-full border border-white/10">
          <button onClick={() => setLang("en-IN")} className={`px-6 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "en-IN" ? "bg-green-600 text-white shadow-lg" : "text-gray-500"}`}>English</button>
          <button onClick={() => setLang("hi-IN")} className={`px-6 py-1.5 rounded-full text-xs font-bold transition-all ${lang === "hi-IN" ? "bg-green-600 text-white shadow-lg" : "text-gray-500"}`}>हिंदी</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex flex-col items-center">
          <div className="w-full h-72 bg-white/5 rounded-3xl border-2 border-dashed border-white/10 overflow-hidden flex items-center justify-center relative">
            {preview ? (
              <img src={preview} alt="preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-gray-600">
                <span className="text-5xl block mb-2 opacity-20">🍃</span>
                <p className="text-sm italic">Upload Sample</p>
              </div>
            )}
          </div>
          <input type="file" onChange={handleFileChange} className="mt-6 text-xs text-gray-500 cursor-pointer" />
          <button 
            onClick={handleUpload} 
            disabled={loading} 
            className="mt-6 w-full py-4 bg-green-600 hover:bg-green-500 text-white font-black tracking-widest rounded-2xl shadow-xl shadow-green-900/20 active:scale-95 transition-all"
          >
            {loading ? "SATELLITE SCANNING..." : "RUN AI ANALYSIS"}
          </button>
        </div>

        <div className="min-h-[300px]">
          {result ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="h-full bg-white/5 p-8 rounded-3xl border border-white/10">
              <div className="flex justify-between mb-4">
                <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase italic">Diagnostic Feed</span>
                <span className="text-[10px] bg-white/10 px-2 py-1 rounded text-green-400 font-bold uppercase">{result.confidence} CONF</span>
              </div>
              
              <h3 className="text-2xl font-black text-white mb-4 uppercase">
                {lang === "hi-IN" ? result.diseaseHi : result.disease}
              </h3>
              
              <div className="bg-black/40 p-5 rounded-2xl border-l-4 border-green-500 mb-6">
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  {lang === "hi-IN" ? result.solutionHi : result.solution}
                </p>
              </div>

              <button 
                onClick={() => speak(result.disease + ". " + result.solution, result.diseaseHi + ". " + result.solutionHi)} 
                className="text-green-400 text-xs font-bold flex items-center gap-2 hover:opacity-70"
              >
                <span className="bg-green-500/10 p-2 rounded-full">🔊</span> Play Voice Guidance
              </button>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-700 italic text-sm p-10 border border-white/5 rounded-3xl bg-black/20">
              <p>Please provide a high-resolution leaf sample to begin the deep-learning diagnostic process.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}