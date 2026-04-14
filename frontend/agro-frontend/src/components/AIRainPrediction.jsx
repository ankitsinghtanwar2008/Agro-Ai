import { useEffect, useState } from "react";

export default function AIRainPrediction({ humidity, clouds, pressure }) {

  let result = "Loading...";

  if (humidity !== "--") {

    result = "Low Chance ☀";

    if (humidity > 40) {
      result = "Possible Rain 🌧";
    }

    if (humidity > 70 && clouds > 60) {
      result = "High Chance Rain ⛈";
    }

  }

  return (
    <div className="bg-black/40 p-6 rounded-3xl">

      <h2 className="text-green-400 font-bold mb-4">
        AI Rain Prediction
      </h2>

      <p className="text-2xl">{result}</p>

      <div className="text-sm text-gray-400 mt-3">
        Humidity: {humidity}%  
        <br/>
        Clouds: {clouds}%  
        <br/>
        Pressure: {pressure} hPa
      </div>

    </div>
  );
}