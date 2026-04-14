import express from "express";
import axios from "axios";

const router = express.Router();

// GET /api/weather
router.get("/", async (req, res) => {
  try {

    const API_KEY = process.env.WEATHER_API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=Dehradun,IN&units=metric&appid=${API_KEY}`
    );

    const data = response.data;

    const weatherData = {
      temperature: data.main.temp,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      clouds: data.clouds.all,
      windSpeed: data.wind.speed
    };

    res.json(weatherData);

  } catch (error) {

    console.error("Weather API Error:", error.message);

    res.status(500).json({
      error: "Weather fetch failed"
    });

  }
});

export default router;