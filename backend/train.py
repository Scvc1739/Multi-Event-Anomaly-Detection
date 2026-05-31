import os
import tensorflow as tf
from train_yolo import train_yolo
from train_lstm import train_advanced_anomaly_model
from evaluate import evaluate_and_compare

def full_training_pipeline():
    """
    Project: Deep Learning-Based Multi-Event Anomaly Detection
    Orchestrator for Steps 1 through 8.
    """
    print("\n" + "="*50)
    print("   SENTIENT OBSERVER: DEEP LEARNING PIPELINE")
    print("="*50 + "\n")

    # Step 7: Model Optimization - Batch & GPU check
    gpus = tf.config.list_physical_devices('GPU')
    if gpus:
        print(f"[+] GPU detected: {len(gpus)} device(s) ready for acceleration.")
        # Enable dynamic memory growth for TensorFlow
        for gpu in gpus:
            tf.config.experimental.set_memory_growth(gpu, True)
    else:
        print("[!] Warning: No GPU detected. Training will be significantally slower on CPU.")

    # 1. Video Frame Extraction (Implicitly handled in build_training_dataset)
    print("[1/4] Pre-processing Data & Extracting Spatio-Temporal Sequences...")
    
    # 2. YOLOv8 Training (Optional base detection)
    print("\n[2/4] Initializing YOLOv8 Spatial Feature Extraction...")
    if os.path.exists('data.yaml'):
        train_yolo(epochs=10)
    else:
        print("[*] Skipping YOLO training (No data.yaml found). Using pre-trained weights for feature extraction.")

    # 3. & 4. & 5. LSTM, C3D, and I3D Training
    print("\n[3/4] Initiating Spatio-Temporal Model Suite (LRCN)...")
    train_advanced_anomaly_model()

    # 6. Model Evaluation
    print("\n[4/4] Generating Performance Benchmarks & Accuracy Plots...")
    evaluate_and_compare()

    # Step 8: Final Model Verification
    model_dir = 'model'
    final_models = ['yolov8_model.pt', 'lstm_model.h5', 'c3d_model.h5']
    print("\n--- Pipeline Verification ---")
    for m in final_models:
        path = os.path.join(model_dir, m)
        status = "Present" if os.path.exists(path) else "Missing"
        print(f"> {m}: {status}")

    print("\n[✔] Training Pipeline Execution Complete.")

if __name__ == "__main__":
    # Ensure folder structure exists
    base_dir = os.path.dirname(os.path.abspath(__file__))
    folders = [
        os.path.join(base_dir, 'dataset', 'train'),
        os.path.join(base_dir, 'dataset', 'validation'),
        os.path.join(base_dir, 'model'),
        os.path.join(base_dir, 'uploads')
    ]
    for f in folders:
        os.makedirs(f, exist_ok=True)
        
    full_training_pipeline()
