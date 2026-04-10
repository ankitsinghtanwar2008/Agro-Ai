import numpy as np
import tensorflow as tf
import tensorflow_hub as hub
from flask import Flask, request, jsonify
from PIL import Image

app = Flask(__name__)

print("⌛ Loading AI model from TensorFlow Hub...")

# 🔥 Direct working model
model = tf.keras.Sequential([
    hub.KerasLayer("https://tfhub.dev/google/imagenet/mobilenet_v2_100_224/classification/5")
])

print("✅ MODEL LOADED FROM TF HUB")

# ⚠️ Note: Ye general classifier hai (plant-specific nahi)
CLASS_NAMES = [f"Class {i}" for i in range(1001)]

@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No image"}), 400

        file = request.files['image']

        # ✅ preprocessing
        img = Image.open(file).convert('RGB')
        img = img.resize((224, 224))

        img_array = np.array(img).astype('float32') / 255.0
        img_array = np.expand_dims(img_array, axis=0)

        predictions = model.predict(img_array)

        top_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][top_idx]) * 100

        return jsonify({
            "prediction": f"Detected Object Class {top_idx}",
            "confidence": f"{confidence:.2f}%"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(port=5001)