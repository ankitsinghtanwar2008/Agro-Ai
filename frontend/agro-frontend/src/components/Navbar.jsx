export default function Navbar({ scrollToSection }) {

  return (

    <div className="bg-white/10 backdrop-blur-md border-b border-white/20 p-4 flex justify-between items-center">

      <h1
        className="text-green-400 text-2xl font-bold cursor-pointer"
        onClick={() => scrollToSection("top")}
      >
        Agro AI 🌱
      </h1>

      <div className="space-x-6 text-white">

        <button
          onClick={() => scrollToSection("top")}
          className="hover:text-green-400 transition"
        >
          Dashboard
        </button>

        <button
          onClick={() => scrollToSection("analytics")}
          className="hover:text-green-400 transition"
        >
          Analytics
        </button>

        <button
          onClick={() => scrollToSection("camera")}
          className="hover:text-green-400 transition"
        >
          Live Camera
        </button>

        <button
          onClick={() => scrollToSection("ai")}
          className="hover:text-green-400 transition"
        >
          AI
        </button>

      </div>

    </div>

  );

}