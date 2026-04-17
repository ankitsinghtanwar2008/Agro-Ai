import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function AIPanel() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("en-IN");

  const [cameraImages, setCameraImages] = useState([]);
  const [showGallery, setShowGallery] = useState(false);

  const BASE_URL = "http://localhost:5000";

  /* ================= VOICE ================= */

  const speak = (textEn, textHi) => {

    const synth = window.speechSynthesis;

    const textToSpeak = lang === "hi-IN" ? textHi : textEn;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    const voices = synth.getVoices();

    const voice = voices.find(v =>
      lang === "hi-IN"
        ? v.lang.includes("hi")
        : v.lang.includes("en")
    );

    if (voice) utterance.voice = voice;

    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    synth.cancel();
    synth.speak(utterance);
  };

  /* ================= FILE SELECT ================= */

  const handleFileChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);

    }

  };

  /* ================= CAMERA IMAGES ================= */

  const fetchCameraImages = async () => {

    try {

      const res = await axios.get(`${BASE_URL}/api/camera/images`);

      if (Array.isArray(res.data)) {

        setCameraImages(res.data);

      } else {

        setCameraImages([]);

      }

    } catch (err) {

      console.error("❌ Fetch Error:", err);
      alert("Failed to load images");

    }

  };

  const selectFromCamera = (img) => {

    setPreview(`${BASE_URL}/cameraUploads/${img}`);
    setImage(null);
    setResult(null);
    setShowGallery(false);

  };

  /* ================= AI CALL ================= */

  const handleUpload = async () => {

    if (!preview) return alert("Please select image first!");

    setLoading(true);

    try {

      const formData = new FormData();

      if (image) {

        formData.append("image", image);

      } else {

        formData.append("imageUrl", preview);

      }

      const res = await axios.post(`${BASE_URL}/api/ai/detect`, formData);

      const data = res.data;

      setResult(data);

      speak(
        `Analysis Result: ${data.disease}. Solution: ${data.solution}`,
        `नतीजा: ${data.diseaseHi}. समाधान: ${data.solutionHi}`
      );

    } catch (err) {

      console.error(err);
      alert("AI Service Offline.");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchCameraImages();

  }, []);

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

        {/* LEFT SIDE */}

        <div className="flex flex-col items-center w-full">

          <div className="w-full h-72 rounded-3xl border-2 border-dashed border-green-500/30 bg-black/40 flex items-center justify-center overflow-hidden">

            {preview ? (

              <img src={preview} className="w-full h-full object-cover" />

            ) : (

              <div className="text-center text-gray-500">

                <div className="text-6xl mb-2 opacity-30">🌿</div>

                <p>Upload Leaf Image</p>

              </div>

            )}

          </div>

          <label className="mt-6 px-6 py-3 bg-black/50 border border-green-500/30 rounded-xl text-sm text-green-400 cursor-pointer">

            📁 Choose File

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

          </label>

          <button
            onClick={() => {
              fetchCameraImages();
              setShowGallery(!showGallery);
            }}
            className="mt-3 px-6 py-2 bg-purple-500 rounded-xl hover:scale-105 transition"
          >
            📸 Select from Agro
          </button>

          {showGallery && (

            <div className="w-full mt-4 bg-black/40 p-3 rounded-xl border border-green-500/20">

              <p className="text-xs text-gray-400 mb-2">
                Recent Captured Images 👇
              </p>

              {cameraImages.length === 0 ? (

                <p className="text-red-400 text-xs">
                  No images found ❌
                </p>

              ) : (

                <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">

                  {cameraImages.map((img, i) => (

                    <img
                      key={i}
                      src={`${BASE_URL}/cameraUploads/${img}`}
                      onClick={() => selectFromCamera(img)}
                      className="cursor-pointer rounded-lg border border-transparent hover:border-green-400 hover:scale-105 transition"
                    />

                  ))}

                </div>

              )}

            </div>

          )}

          <button
            onClick={handleUpload}
            disabled={loading}
            className="mt-6 w-full py-4 rounded-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 hover:scale-105 transition"
          >
            {loading ? "🔄 ANALYZING..." : "🚀 RUN AI ANALYSIS"}
          </button>

        </div>

        {/* RIGHT SIDE */}

        <div className="min-h-[320px]">

          {result ? (

            <div className="bg-black/40 p-8 rounded-3xl space-y-4">

              <h3 className="text-xl font-bold text-red-400">
                ⚠ {lang === "hi-IN" ? result.diseaseHi : result.disease}
              </h3>

              <p className="text-sm text-yellow-400">
                Confidence: {result.confidence}
              </p>

              <div>

                <h4 className="text-green-300 font-bold mb-2">
                  🛠 Best Solutions
                </h4>

                {(lang === "hi-IN" ? result.solutionHi : result.solution)
                  .split(/[.]/)
                  .filter(Boolean)
                  .slice(0,4)
                  .map((step, i) => (

                    <div key={i} className="flex gap-2 text-gray-300">

                      <span className="text-green-400 font-bold">
                        ✔
                      </span>

                      <span>{step.trim()}</span>

                    </div>

                  ))}

              </div>

              <div>

                <h4 className="text-green-300 font-bold mt-4">
                  💊 Treatment
                </h4>

                <p className="text-gray-300">
                  <span className="text-green-400 font-bold">
                    Pesticide:
                  </span>{" "}
                  {result.pesticide}
                </p>

                <p className="text-gray-300">
                  <span className="text-green-400 font-bold">
                    Fertilizer:
                  </span>{" "}
                  {result.fertilizer}
                </p>

              </div>

            </div>

          ) : (

            <div className="text-gray-500 text-sm text-center mt-10">
              Upload image to start AI 🌱
            </div>

          )}

        </div>

      </div>

    </motion.div>

  );

}