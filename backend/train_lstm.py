import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping
from sklearn.model_selection import train_test_split
from utils.preprocess import build_training_dataset
from utils.models import AnomalyLRCN, create_i3d_model

def train_advanced_anomaly_model():
    """
    Trains the Advanced LRCN model with Evolutionary Fine-Tuning.
    Stage 1: Warming up the classifier head.
    Stage 2: Unfreezing the backbone for high-precision forensic refinement.
    """
    # Detect paths
    base_dir = os.path.dirname(os.path.abspath(__file__))
    data_dir = os.path.join(base_dir, 'dataset', 'train')
    
    # [~] Step 1: Integrated Intelligence Ingestion
    X, y = build_training_dataset(data_dir, target_frames=32, frame_size=(112, 112))
    
    if len(X) == 0:
        print("[!] Dataset critical failure: No samples detected.")
        return
        
    X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.15, random_state=42)
    print(f"[+] Intelligence Node Ready: {len(X_train)} samples for training.")

    # [~] Step 2: Architecture Synthesis
    lrcn_instance = AnomalyLRCN(num_classes=6) # 0-5 classes
    model = lrcn_instance.build_model()
    
    # Setup Checkpoints
    checkpoint = ModelCheckpoint('model/anomaly_lrcn.h5', monitor='val_accuracy', save_best_only=True, mode='max', verbose=1)
    early_stop = EarlyStopping(monitor='val_loss', patience=10, restore_best_weights=True, verbose=1)
    
    # --- STAGE 1: HEAD WARMING ---
    print("\n" + "="*40)
    print("STAGE 1: [CLASSIFIER WARM-UP]")
    print("="*40)
    history_warmup = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=40, # Warmingup the head
        batch_size=4,
        callbacks=[checkpoint, early_stop]
    )
    
    # --- STAGE 2: BACKBONE EVOLUTION (FINE-TUNING) ---
    print("\n" + "="*40)
    print("STAGE 2: [BACKBONE FINE-TUNING]")
    print("="*40)
    
    # Unfreeze and Re-Compile with Ultra-Low LR
    model = lrcn_instance.enable_fine_tuning(model)
    
    history_finetune = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=60, # Deep learning phase
        batch_size=4,
        callbacks=[checkpoint, early_stop]
    )
    
    print("[+] Model achieved high-fidelity state and saved to 'model/anomaly_lrcn.h5'")
    
    # Sync for production use
    model.save('model/c3d_model.h5') 
    
    return history_finetune

if __name__ == "__main__":
    # Ensure model directory exists
    os.makedirs('model', exist_ok=True)
    train_advanced_anomaly_model()
