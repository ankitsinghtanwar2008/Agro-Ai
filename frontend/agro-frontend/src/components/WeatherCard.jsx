import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function WeatherCard({ weather: propWeather, forecast }) {

  const [weather, setWeather] = useState(propWeather || null);
  const [graphData, setGraphData] = useState([]);
  const [locationName, setLocationName] = useState("");

  const API_KEY = "4e55676dd38b71225c1d5187e7e32b7e";

  useEffect(() => {

    // agar dashboard se weather aata hai to use karo
    if (propWeather) {
      setWeather(propWeather);
      setLocationName(`${propWeather.name}, ${propWeather.sys?.country || ""}`);
    }

  }, [propWeather]);

  useEffect(() => {

    const loadWeather = async (lat, lon) => {

      try {

        const current = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        const forecastRes = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        const currentData = current.data;

        setWeather(currentData);
        setLocationName(`${currentData.name}, ${currentData.sys.country}`);

        const hourly = forecastRes.data.list.slice(0, 6).map((item) => ({
          time: new Date(item.dt_txt).getHours() + "h",
          temp: item.main.temp
        }));

        setGraphData(hourly);

      } catch (err) {

        console.log("Weather error:", err);

      }

    };

    // GPS location
    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(
        (pos) => {

          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          loadWeather(lat, lon);

        },
        () => {

          // fallback location (Dehradun)
          loadWeather(30.3165, 78.0322);

        }
      );

    } else {

      loadWeather(30.3165, 78.0322);

    }

  }, []);

  if (!weather || !weather.main) {

    return (
      <div className="text-gray-400 text-sm animate-pulse">
        Loading weather...
      </div>
    );

  }

  const temp = Math.round(weather.main.temp);
  const desc = weather.weather?.[0]?.description || "";
  const humidity = weather.main.humidity;
  const rainChance = weather.clouds?.all || 0;

  return (

    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden rounded-3xl p-6 bg-gradient-to-br from-blue-900/40 to-black/60 border border-white/10"
    >

      <div className="absolute top-0 right-0 text-[80px] opacity-10">
        ☁️
      </div>

      <h3 className="text-lg font-bold text-orange-300">
        {locationName || "Loading location..."}
      </h3>

      <p className="text-4xl font-extrabold mt-2">
        {temp}°C
      </p>

      <p className="text-sm text-gray-300 capitalize">
        {desc}
      </p>

      <div className="mt-3 text-sm space-y-1 text-gray-300">
        <p>💧 Humidity: {humidity}%</p>
        <p>🌧️ Rain Chance: {rainChance}%</p>
      </div>

      {/* GRAPH */}

      {graphData.length > 0 && (

        <div className="h-32 mt-6">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={graphData}>

              <XAxis dataKey="time" stroke="#aaa" />
              <YAxis hide />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="temp"
                stroke="#22c55e"
                strokeWidth={3}
                dot={false}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      )}

    </motion.div>

  );

}