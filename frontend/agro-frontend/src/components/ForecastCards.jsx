import { motion } from "framer-motion";

export default function ForecastCards({ forecast }) {

  if (!forecast || forecast.length === 0) {
    return (
      <div className="bg-black/40 p-6 rounded-3xl">
        Loading forecast...
      </div>
    );
  }

  const daily = forecast.slice(0,7);

  return (

    <div className="bg-black/40 p-6 rounded-3xl">

      <h2 className="text-green-400 font-bold mb-4">
        📊 7 Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">

        {daily.map((day, index) => {

          const date = new Date(day.dt * 1000);

          return (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-black/60 p-3 rounded-xl text-center"
            >

              <p className="text-sm text-gray-300">
                {date.toLocaleDateString("en-US",{weekday:"short"})}
              </p>

              <p className="text-2xl mt-1">
                {Math.round(day.main?.temp || 0)}°
              </p>

              <p className="text-xs text-gray-400 capitalize">
                {day.weather?.[0]?.main || "Clear"}
              </p>

            </motion.div>

          );

        })}

      </div>

    </div>

  );

}