const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/", async (req, res) => {

  const { lat, lon } = req.query;

  try {

    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          lat: lat,
          lon: lon,
          appid: process.env.WEATHER_API_KEY,
          units: "metric"
        }
      }
    );

    res.json(response.data.list);

  } catch (error) {

    console.log("Forecast API error:", error.message);
    res.status(500).json({ error: "Forecast fetch failed" });

  }

});

module.exports = router;