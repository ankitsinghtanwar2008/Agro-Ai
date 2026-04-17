import { useRef, useState, useEffect } from "react";
import axios from "axios";

export default function CameraPanel() {

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [images, setImages] = useState([]);
  const [flash, setFlash] = useState(false);
  const [clickAnim, setClickAnim] = useState(false);

  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState("");

  const [error, setError] = useState(false);

  const shutterSound = new Audio(
    "https://www.soundjay.com/mechanical/camera-shutter-click-01.mp3"
  );

  // ================= GET CAMERAS =================
  const getCameras = async () => {
    try {

      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = allDevices.filter(d => d.kind === "videoinput");

      setDevices(videoDevices);

      if (videoDevices.length > 0) {
        setSelectedDevice(videoDevices[0].deviceId);
      }

    } catch (err) {
      console.error("Camera fetch error:", err);
    }
  };

  // ================= START CAMERA =================
  const startCamera = async () => {

    try {

      if (stream) {
        console.log("Camera already running");
        return;
      }

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: selectedDevice ? { exact: selectedDevice } : undefined
        }
      });

      videoRef.current.srcObject = mediaStream;
      setStream(mediaStream);

    } catch (err) {

      console.error("Camera start error:", err);
      alert("Camera start failed!");

    }

  };

  // ================= STOP CAMERA =================
  const stopCamera = () => {

    stream?.getTracks().forEach(track => track.stop());
    setStream(null);

  };

  // ================= CAPTURE IMAGE =================
  const captureImage = async () => {

    try {

      if (!stream) {
        alert("Start camera first!");
        return;
      }

      setClickAnim(true);

      const canvas = canvasRef.current;
      const video = videoRef.current;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(video, 0, 0);

      setFlash(true);
      setTimeout(() => setFlash(false), 150);

      shutterSound.play();

      canvas.toBlob(async (blob) => {

        const formData = new FormData();
        formData.append("image", blob, "capture.png");

        await axios.post("http://localhost:5000/api/camera/upload", formData);

        fetchImages();

      });

      setTimeout(() => setClickAnim(false), 150);

    } catch (err) {

      console.error("Capture Error:", err);
      alert("Capture failed!");

    }

  };

  // ================= LOAD IMAGES =================
  const fetchImages = async () => {

    try {

      const res = await axios.get("http://localhost:5000/api/camera/images");

      if (Array.isArray(res.data)) {
        setImages(res.data);
        setError(false);
      } else {
        setImages([]);
        setError(true);
      }

    } catch (err) {

      console.error("Fetch image error:", err);
      setError(true);

    }

  };

  // ================= INIT =================
  useEffect(() => {

    fetchImages();
    getCameras();

  }, []);

  return (

    <div className="grid grid-cols-2 gap-6 relative">

      {/* FLASH EFFECT */}
      {flash && (
        <div className="absolute inset-0 bg-white opacity-80 z-50 animate-pulse"></div>
      )}

      {/* LEFT PANEL */}
      <div className="bg-black/40 p-6 rounded-2xl">

        <h2 className="text-green-400 mb-4">Camera Control 📸</h2>

        <select
          value={selectedDevice}
          onChange={(e) => setSelectedDevice(e.target.value)}
          className="mb-3 w-full p-2 rounded bg-black text-white border"
        >

          {devices.length === 0 ? (
            <option>No Camera Found</option>
          ) : (
            devices.map((device, i) => (
              <option key={i} value={device.deviceId}>
                {device.label || `Camera ${i + 1}`}
              </option>
            ))
          )}

        </select>

        <button
          onClick={startCamera}
          className="bg-green-500 px-4 py-2 rounded mr-2 active:scale-95"
        >
          Start
        </button>

        <button
          onClick={captureImage}
          className={`bg-blue-500 px-4 py-2 rounded mr-2 transition-all duration-150 
          ${clickAnim ? "scale-90 shadow-inner" : "scale-100"}`}
        >
          Capture 📸
        </button>

        <button
          onClick={stopCamera}
          className="bg-red-500 px-4 py-2 rounded active:scale-95"
        >
          Stop
        </button>

      </div>

      {/* RIGHT PANEL */}
      <div className="bg-black/40 p-6 rounded-2xl">

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="rounded-xl w-full"
        />

        <canvas ref={canvasRef} className="hidden" />

      </div>

      {/* GALLERY */}
      <div className="col-span-2 mt-4">

        <h2 className="text-green-400 mb-3">Saved Images 📂</h2>

        {error && (
          <div className="text-red-400 mb-3">
            Failed to load images
          </div>
        )}

        {images.length === 0 && !error && (
          <div className="text-gray-400">
            No images captured yet
          </div>
        )}

        <div className="grid grid-cols-4 gap-3">

          {images.map((img, i) => (

            <img
              key={i}
              src={`http://localhost:5000/cameraUploads/${img}`}
              alt="capture"
              className="rounded-lg border border-white/10"
            />

          ))}

        </div>

      </div>

    </div>

  );

}