import sys
import os
import time

# Add current directory to path so we can import utils
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from utils.predict import process_and_predict

video_path = "uploads/1775119693_violence_AyC7dbZU0gw.mp4"
if not os.path.exists(video_path):
    print(f"File not found: {video_path}")
    sys.exit(1)

print(f"=== Starting Speed Test for {video_path} ===")
start_time = time.time()
result = process_and_predict(video_path)
end_time = time.time()

print("--- Result ---")
print(f"Event ID: {result.get('event_id')}")
print(f"Type: {result.get('type')}")
print(f"Confidence: {result.get('confidence')}")
print(f"Is Anomaly: {result.get('is_anomaly')}")
print(f"Description: {result.get('description')[:50]}...")
print(f"Total Processing Time: {end_time - start_time:.2f} seconds")
print("==============")
