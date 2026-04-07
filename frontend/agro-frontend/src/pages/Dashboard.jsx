import Navbar from "../components/Navbar";
import Card from "../components/Card";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      <Navbar />

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card title="Soil Moisture" value="45%" />
        <Card title="Temperature" value="28°C" />
        <Card title="pH Level" value="6.5" />

      </div>

    </div>
  );
}