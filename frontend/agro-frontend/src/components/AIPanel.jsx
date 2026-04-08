import { useState } from "react";
import axios from "axios";

export default function AIPanel() {
  const [result, setResult] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("http://localhost:5000/predict", formData);
    
    setResult(res.data.result);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl m-6">
      
      <h2 className="text-xl text-green-400 mb-4">
        🤖 AI Crop Detection
      </h2>

      <input type="file" onChange={handleUpload} />

      <p className="mt-4 text-white">
        {result}
      </p>

    </div>
  );
}