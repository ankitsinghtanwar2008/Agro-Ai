import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative h-screen w-full overflow-hidden">

      {/* ✅ VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute w-full h-full object-cover z-0"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* ✅ OVERLAY */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* ✅ CONTENT */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-6xl font-bold text-green-400">
          Agro AI 🌱
        </h1>

        <p className="mt-4 text-lg max-w-xl text-gray-200">
          Smart Farming with AI + IoT
        </p>

        <button
          onClick={() => navigate("/signup")}
          className="mt-8 bg-green-500 px-8 py-3 rounded-full"
        >
          Enter Dashboard 🚀
        </button>
      </div>

    </div>
  );
}