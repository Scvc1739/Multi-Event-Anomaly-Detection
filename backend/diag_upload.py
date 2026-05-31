import requests
import os

url = "http://localhost:5000/api/detect"
video_path = r"c:\vidhya\Multi-Event-Anomaly-Detection\backend\uploads\test.mp4" # I'll check if this exists or use any file

# Create a small dummy file if needed for testing
if not os.path.exists(video_path):
    with open(video_path, 'wb') as f:
        f.write(os.urandom(1024))

files = {'video': open(video_path, 'rb')}
try:
    print(f"[*] Sending diagnostic request to {url}...")
    response = requests.post(url, files=files, timeout=60)
    print(f"[+] Status Code: {response.status_code}")
    print(f"[+] Response Body: {response.text}")
except Exception as e:
    print(f"[!] Request Failed: {e}")
