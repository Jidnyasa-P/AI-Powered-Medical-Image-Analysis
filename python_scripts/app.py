from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
import cv2
import os

app = Flask(__name__)

# Load trained model (Ensure the file exists)
# model = tf.keras.models.load_model("models/medical_ai_model.h5")

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400
        
    file = request.files['image']
    
    # Preprocessing
    img_bytes = np.frombuffer(file.read(), np.uint8)
    image = cv2.imdecode(img_bytes, cv2.IMREAD_GRAYSCALE)
    image = cv2.resize(image, (256, 256)) / 255.0
    image = image.reshape(1, 256, 256, 1)
    
    # Prediction (Simulated if model file not present)
    # prediction = model.predict(image)[0][0]
    prediction = np.random.rand() # Mock prediction for demonstration
    
    result = "Pneumonia Detected" if prediction > 0.5 else "Normal"
    confidence = float(prediction if prediction > 0.5 else 1 - prediction)
    
    return jsonify({
        "prediction": result,
        "confidence": round(confidence, 4)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
