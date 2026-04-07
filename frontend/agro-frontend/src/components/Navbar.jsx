export default function Navbar() {
  return (
    <div className="bg-white/10 backdrop-blur-md border-b border-white/20 p-4 flex justify-between items-center">
      
      <h1 className="text-green-400 text-2xl font-bold">
        Agro AI 🌱
      </h1>

      <div className="space-x-6 text-white">
        <button className="hover:text-green-400">Dashboard</button>
        <button className="hover:text-green-400">Analytics</button>
        <button className="hover:text-green-400">AI</button>
      </div>

    </div>
  );
}