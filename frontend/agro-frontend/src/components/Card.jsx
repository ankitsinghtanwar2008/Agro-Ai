import { motion } from "framer-motion";

export default function Card({ title, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl"
    >
      <h2 className="text-gray-300">{title}</h2>
      <p className="text-3xl text-green-400 font-bold mt-2">{value}</p>
    </motion.div>
  );
}