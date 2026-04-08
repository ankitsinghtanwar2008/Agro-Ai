import { motion } from "framer-motion";

export default function Card({ title, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg hover:shadow-green-500/20 transition duration-300">
      <h2 className="text-lg text-gray-300">{title}</h2>
      <p className="text-3xl text-green-400 mt-2 font-bold">{value}</p>
    </div>
  );
}