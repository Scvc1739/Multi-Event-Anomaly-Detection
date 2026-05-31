import sys
import os
import numpy as np

# Add current directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from utils.predict import load_ai_model, load_yolo_model
from utils.preprocess import extract_frames

video_path = "uploads/1775119693_violence_AyC7dbZU0gw.mp4"
if not os.path.exists(video_path):
    print("File not found")
    exit()

# Run extraction
frames, _, _ = extract_frames(video_path)
tensor = frames.astype(np.float32) / 255.0
input_tensor = np.expand_dims(tensor, axis=0)

# Load model and predict
model = load_ai_model()
if model:
    predictions = model.predict(input_tensor, verbose=0)
    print("--- RAW PREDICTIONS ---")
    for i, conf in enumerate(predictions[0]):
        print(f"Class {i}: {conf:.4f}")
else:
    print("Model not loaded")
