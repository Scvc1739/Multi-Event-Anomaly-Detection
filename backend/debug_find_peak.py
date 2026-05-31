import cv2
import numpy as np
import os

video_path = "uploads/1775119693_violence_AyC7dbZU0gw.mp4"
if not os.path.exists(video_path):
    print("File not found")
    exit()

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
print(f"Total frames: {total_frames}")

max_motion = -1
peak_idx = 0
prev_gray = None

# Scan every 5 frames for speed, but much denser than before
for i in range(0, total_frames, 5):
    cap.set(cv2.CAP_PROP_POS_FRAMES, i)
    ret, frame = cap.read()
    if not ret: break
    
    gray = cv2.cvtColor(cv2.resize(frame, (160, 90)), cv2.COLOR_BGR2GRAY)
    if prev_gray is not None:
        motion = np.mean(cv2.absdiff(gray, prev_gray))
        if motion > max_motion:
            max_motion = motion
            peak_idx = i
    prev_gray = gray
    if i % 500 == 0:
        print(f"Processed {i}/{total_frames}...")

print(f"Best motion peak at frame: {peak_idx} with score {max_motion}")

# Save the peak frame to see if it's better
cap.set(cv2.CAP_PROP_POS_FRAMES, peak_idx)
ret, frame = cap.read()
if ret:
    cv2.imwrite("backend/results/debug_peak_violence.jpg", frame)
    print("Saved debug_peak_violence.jpg to backend/results/")

cap.release()
