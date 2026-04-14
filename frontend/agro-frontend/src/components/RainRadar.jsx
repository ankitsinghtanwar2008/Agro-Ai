import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function RainRadar({ lat, lon }) {

  const radarTile =
    "https://tilecache.rainviewer.com/v2/radar/latest/256/{z}/{x}/{y}/2/1_1.png";

  return (
    <div className="bg-black/40 p-6 rounded-3xl">
      <h2 className="text-green-400 font-bold mb-4">
        🌧 Live Rain Radar
      </h2>

      <MapContainer
        center={[lat || 30.3165, lon || 78.0322]}
        zoom={6}
        style={{ height: "300px", width: "100%" }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <TileLayer url={radarTile} opacity={0.6} />

      </MapContainer>

    </div>
  );
}