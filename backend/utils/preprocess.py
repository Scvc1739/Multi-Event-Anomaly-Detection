import cv2
import numpy as np
import os
import time
from tqdm import tqdm

def extract_frames(video_path, target_frames=32, frame_size=(112, 112)):
    """
    Extracts a fixed number of frames from a video, resizes them, and returns as a tensor.
    Also calculates motion to find the "peak action" frame during the same pass.
    Now with "Hybrid Dense Discovery" for high-accuracy peak finding on long videos.
    Returns: (frames_tensor, peak_frame_idx, total_frames)
    """
    ext = os.path.splitext(video_path)[1].lower()
    
    # Handle image uploads
    if ext in ['.jpg', '.jpeg', '.png', '.webp']:
        frame = cv2.imread(video_path)
        if frame is None:
            return np.zeros((target_frames, *frame_size, 3), dtype=np.float32), 0, 1
        frame_resized = cv2.resize(frame, frame_size)
        frame_norm = frame_resized.astype(np.float32) / 255.0
        return np.array([frame_norm] * target_frames, dtype=np.float32), 0, 1
        
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        return np.zeros((target_frames, *frame_size, 3), dtype=np.float32), 0, 0

    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    
    if total_frames <= 0:
        total_frames = 1000 # Safety limit
    
    # Calculate sampling interval for AI model (e.g. 32 frames across video)
    ai_interval = max(1, total_frames // target_frames)
    
    # DENSE MOTION SAMPLING: If video is long, check for motion every 1 second (approx 30 frames)
    motion_interval = min(ai_interval, 30) 
    
    frames = []
    current_frame_idx = 0
    start_time = time.time()
    
    # Top 3 motion peaks tracking
    peak_candidates = [] # list of (motion_score, frame_idx)
    max_motion = -1.0
    prev_gray = None
    
    print(f"[~] Multi-Peak Extraction: {total_frames} frames (Model: {ai_interval}, Discovery: {motion_interval})")
    
    while True:
        ret, frame = cap.read()
        if not ret: break
        
        # Is this a frame needed for the AI model (LRCN sequence)?
        if current_frame_idx % ai_interval == 0 and len(frames) < target_frames:
             f_small = cv2.resize(frame, frame_size)
             frame_norm = f_small.astype(np.float32) / 255.0
             frames.append(frame_norm)
        
        # Dense Motion Check: Sample more frequently for the best "Forensic Shot"
        if current_frame_idx % motion_interval == 0:
             f_mini = cv2.resize(frame, (160, 90)) # Tiny resize for ultra-fast motion calc
             gray = cv2.cvtColor(f_mini, cv2.COLOR_BGR2GRAY)
             if prev_gray is not None:
                 motion = np.mean(cv2.absdiff(gray, prev_gray))
                 peak_candidates.append((motion, current_frame_idx))
                 # Keep only top 5 unique candidates to avoid overcrowding
                 peak_candidates = sorted(peak_candidates, key=lambda x: x[0], reverse=True)[:5]
             prev_gray = gray
        
        # Fast skipping logic (same as before)
        skip_to = current_frame_idx + motion_interval
        next_ai = ((current_frame_idx // ai_interval) + 1) * ai_interval
        if len(frames) < target_frames and next_ai < skip_to:
            skip_to = next_ai
            
        frames_to_skip = skip_to - current_frame_idx - 1
        if frames_to_skip > 0:
            for _ in range(frames_to_skip):
                cap.grab()
                current_frame_idx += 1
                
        current_frame_idx += 1
        
        # Safety: Process at most 12s
        if (time.time() - start_time) > 12.0:
            break
            
    cap.release()
    
    # Extract only the top 3 indices
    top_peaks = [p[1] for p in peak_candidates[:3]]
    if not top_peaks: top_peaks = [0]
    
    # Pad if video was too short
    while len(frames) < target_frames:
        if len(frames) > 0:
            frames.append(frames[-1])
        else:
            frames.append(np.zeros((*frame_size, 3), dtype=np.float32))
            
    return np.array(frames[:target_frames], dtype=np.float32), top_peaks, total_frames

def build_training_dataset(base_dir, target_frames=16, frame_size=(112, 112)):
    """
    Iterates through structured folders (violence, theft, etc.) and
    extracts frame sequences for LRCN training.
    """
    # Mapping to ensure indices match predict.py LABELS
    classes = {
        'violence': 0,
        'theft': 1,
        'crowd': 2,
        'traffic': 3,
        'object': 4,
        'normal': 5
    }
    
    X, y = [], []
    abs_base = os.path.abspath(base_dir)
    print(f"[~] Ingesting Intelligence Dataset: {abs_base}")
    
    for cls_name, cls_idx in classes.items():
        cls_dir = os.path.join(abs_base, cls_name)
        if not os.path.exists(cls_dir):
            print(f"[!] Warning: Data folder not found: {cls_dir}")
            continue
            
        video_files = [f for f in os.listdir(cls_dir) if f.endswith(('.mp4', '.avi', '.mov', '.mkv'))]
        print(f"[*] Analyzing class: {cls_name.upper()} ({len(video_files)} streams)")
        
        for video_file in tqdm(video_files):
            video_path = os.path.join(cls_dir, video_file)
            try:
                # 1. Standard Extraction
                seq, _, _ = extract_frames(video_path, target_frames=target_frames, frame_size=frame_size)
                if seq.shape == (target_frames, *frame_size, 3):
                    X.append(seq)
                    y.append(cls_idx)
                    
                    # --- ADVANCED INTELLIGENCE AUGMENTATION ---
                    # To hit >90% accuracy on small data, we must synthesize samples
                    
                    # Aug 1: Spatial Mirroring (Flip Horizontal)
                    X.append(np.flip(seq, axis=2))
                    y.append(cls_idx)
                    
                    # Aug 2: Low-Level Surveillance Grain/Brightness (Simulation)
                    # Shifts brightness slightly up/down to handle low-light cams
                    bright_seq = np.clip(seq * 1.2, 0, 1.0)
                    X.append(bright_seq)
                    y.append(cls_idx)
                    
                    # Aug 3: Kinetic Temporal Shift (Sample from a different point)
                    # We slightly shift everything to create a new "motion" pattern
                    shifted_seq = np.roll(seq, 2, axis=0) # Shift sequence by 2 frames
                    X.append(shifted_seq)
                    y.append(cls_idx)
                    
                    # Aug 4: Inversion (Vertical Flip - for some top-down cams)
                    X.append(np.flip(seq, axis=1))
                    y.append(cls_idx)
                    
            except Exception as e:
                print(f"[!] Input Error @ {video_file}: {e}")
                
    return np.array(X), np.array(y)
