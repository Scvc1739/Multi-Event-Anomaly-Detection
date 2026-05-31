import cv2
import numpy as np
import os

video_path = "backend/uploads/1775057159_traffic_4e4iE1FxRkk_1.mp4"
if not os.path.exists(video_path):
    video_path = "uploads/1775057159_traffic_4e4iE1FxRkk_1.mp4"

if not os.path.exists(video_path):
    print("Video file not found")
    exit()

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
print(f"Total frames: {total_frames}")

# Extract 16 frames spaced evenly through the video
indices = np.linspace(0, total_frames - 1, 16).astype(int)
frames = []

for idx in indices:
    cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
    ret, frame = cap.read()
    if ret:
        # Resize to make a small collage
        frame = cv2.resize(frame, (320, 180))
        # Add index text
        cv2.putText(frame, f"F:{idx}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
        frames.append(frame)

cap.release()

if len(frames) == 16:
    # Build 4x4 collage
    top_row = np.hstack(frames[0:4])
    mid1_row = np.hstack(frames[4:8])
    mid2_row = np.hstack(frames[8:12])
    bot_row = np.hstack(frames[12:16])
    collage = np.vstack([top_row, mid1_row, mid2_row, bot_row])
    
    cv2.imwrite("backend/results/violence_collage.jpg", collage)
    print("Collage saved to backend/results/violence_collage.jpg")
else:
    print(f"Could only extract {len(frames)} frames")
