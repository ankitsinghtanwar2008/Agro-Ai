import { motion } from "framer-motion";

export default function WindGauge({ speed }) {

  const maxSpeed = 120;
  const rotation = (speed / maxSpeed) * 180;

  return (

    <div className="relative w-24 h-24 flex items-center justify-center rounded-full
    bg-gradient-to-br from-black/40 to-green-900/30 backdrop-blur-md
    border border-green-400/40 shadow-[0_0_15px_rgba(34,197,94,0.4)]">

      {/* outer subtle glow */}

      <div className="absolute w-full h-full rounded-full border border-green-400/20"></div>

      {/* needle */}

      <motion.div
        animate={{ rotate: rotation }}
        transition={{ duration: 0.8 }}
        className="absolute w-[2px] h-8 bg-red-500"
        style={{
          bottom: "50%",
          transformOrigin: "bottom center"
        }}
      />

      {/* center dot */}

      <div className="absolute w-2 h-2 bg-white rounded-full"></div>

      {/* wind label */}

      <div className="absolute top-5 text-[10px] text-green-300 tracking-wide">
        Wind
      </div>

      {/* speed */}

      <div className="absolute bottom-3 text-center">

        <p className="text-xs font-bold text-white">
          {speed}
        </p>

        <p className="text-[9px] text-gray-300">
          km/h
        </p>

      </div>

    </div>

  );

}