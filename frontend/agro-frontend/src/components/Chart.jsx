import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function ChartComponent({ data }) {

  // 🔥 Convert live data into chart format
  const labels = data?.map((_, index) => `#${index + 1}`) || [];

  const chartData = {
    labels,
    datasets: [
      {
        label: "Soil Moisture",
        data: data?.map(d => d.soil) || [],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.2)",
        fill: true,
        tension: 0.4,
        pointRadius: 3
      },
      {
        label: "Temperature",
        data: data?.map(d => d.temp) || [],
        borderColor: "#f97316",
        backgroundColor: "rgba(249,115,22,0.2)",
        fill: false,
        tension: 0.4,
        pointRadius: 3
      },
      {
        label: "Humidity",
        data: data?.map(d => d.hum) || [],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        fill: false,
        tension: 0.4,
        pointRadius: 3
      },
      {
        label: "Light",
        data: data?.map(d => d.light) || [],
        borderColor: "#eab308",
        backgroundColor: "rgba(234,179,8,0.2)",
        fill: false,
        tension: 0.4,
        pointRadius: 3
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white"
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "white" }
      },
      y: {
        ticks: { color: "white" }
      }
    }
  };

  return <Line data={chartData} options={options} />;
}