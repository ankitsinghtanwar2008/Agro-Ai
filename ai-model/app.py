import os
import io
import numpy as np
import tensorflow as tf
import tensorflow_hub as hub
from flask import Flask, request, jsonify
from PIL import Image

app = Flask(__name__)

# 🔥 Step 1: Model Loading (Safe Mode)
MODEL_PATH = os.path.join('models', 'plant_disease_model.h5')
print(f"⌛ Loading Real ML Model from {MODEL_PATH}...")

try:
    # compile=False helps in avoiding version mismatch errors
    model = tf.keras.models.load_model(
        MODEL_PATH, 
        custom_objects={'KerasLayer': hub.KerasLayer},
        compile=False
    )
    print("✅ Real ML Model Loaded Successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    print("Tip: Check if your .h5 file is corrupt or if h5py version is correct.")
    exit(1)

# 🔥 Step 2: 38 Crop Class Labels (PlantVillage)
CLASS_NAMES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry___Powdery_mildew', 'Cherry___healthy',
    'Corn___Cercospora_leaf_spot Gray_leaf_spot', 'Corn___Common_rust', 'Corn___Northern_Leaf_Blight', 'Corn___healthy',
    'Grape___Black_rot', 'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)', 'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot', 'Peach___healthy',
    'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy', 'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy',
    'Raspberry___healthy', 'Soybean___healthy', 'Squash___Powdery_mildew', 'Strawberry___Leaf_scorch', 'Strawberry___healthy',
    'Tomato___Bacterial_spot', 'Tomato___Early_blight', 'Tomato___Late_blight', 'Tomato___Leaf_Mold', 'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites Two-spotted_spider_mite', 'Tomato___Target_Spot', 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus', 'Tomato___healthy'
]

# 🔥 Step 3: Image Pre-processing
def process_image(img_path):
    img = Image.open(img_path).convert('RGB')
    img = img.resize((224, 224)) # EfficientNet size
    img_array = np.array(img)
    img_array = img_array.astype('float32') / 255.0 # Normalization
    img_array = np.expand_dims(img_array, axis=0) # Add batch dimension
    return img_array

# 🔥 Step 4: API Route
@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No image uploaded"}), 400
            
        file = request.files['image']
        temp_path = "temp_prediction.jpg"
        file.save(temp_path)
        
        # ML Inference
        processed_img = process_image(temp_path)
        predictions = model.predict(processed_img)
        
        predicted_idx = np.argmax(predictions[0])
        predicted_class = CLASS_NAMES[predicted_idx]
        confidence = float(predictions[0][predicted_idx]) * 100
        
        os.remove(temp_path) # Cleanup
        
        # Formatting label (Tomato___Early_blight -> Tomato Early Blight)
        cleaned_label = predicted_class.replace('___', ' ').replace('_', ' ')
        
        print(f"📸 Prediction: {cleaned_label} | Confidence: {confidence:.2f}%")
        
        return jsonify({
            "status": "success",
            "prediction": cleaned_label,
            "confidence": f"{confidence:.2f}%"
        })
        
    except Exception as e:
        print(f"❌ Prediction Error: {e}")
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    # Flask port set to 5001 to avoid conflict with Node.js on 5000
    app.run(port=5001, debug=False)