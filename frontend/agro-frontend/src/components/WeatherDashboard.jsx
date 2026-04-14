import { useEffect, useState } from "react";
import axios from "axios";
import WeatherGraph from "./WeatherGraph";
import WindGauge from "./WindGauge";

export default function WeatherDashboard() {

  const [weather, setWeather] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [daily, setDaily] = useState([]);
  const [locationName, setLocationName] = useState("");

  const API_KEY = "YOUR_API_KEY";

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(async (pos) => {

      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;

      try {

        const current = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        const forecast = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        setWeather(current.data);
        setLocationName(`${current.data.name}, ${current.data.sys.country}`);

        const hourlyData = forecast.data.list.slice(0, 8).map((item) => ({
          time: new Date(item.dt_txt).getHours(),
          temp: item.main.temp
        }));

        setHourly(hourlyData);

        const dailyData = forecast.data.list
          .filter((item) => item.dt_txt.includes("12:00:00"))
          .slice(0, 7)
          .map((item) => ({
            day: new Date(item.dt_txt).toLocaleDateString("en-US", { weekday: "short" }),
            temp: Math.round(item.main.temp),
            icon: item.weather[0].icon
          }));

        setDaily(dailyData);

      } catch (err) {
        console.log(err);
      }

    });

  }, []);

  if (!weather) return <p>Loading weather...</p>;

  return (

    <div className="bg-black/50 p-6 rounded-3xl border border-white/10">

      <h2 className="text-xl text-orange-300">
        {locationName}
      </h2>

      <p className="text-5xl font-bold mt-2">
        {Math.round(weather.main.temp)}°C
      </p>

      <p className="text-gray-300 capitalize">
        {weather.weather[0].description}
      </p>

      <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-300">

        <p>💧 Humidity: {weather.main.humidity}%</p>
        <p>🌬 Wind: {weather.wind.speed} km/h</p>

      </div>

      <WeatherGraph data={hourly} />

      <WindGauge speed={weather.wind.speed} />

      <div className="flex justify-between mt-6">

        {daily.map((d, i) => (

          <div key={i} className="text-center">

            <p>{d.day}</p>

            <img
              src={`https://openweathermap.org/img/wn/${d.icon}.png`}
              alt=""
            />

            <p>{d.temp}°</p>

          </div>

        ))}

      </div>

    </div>

  );

}