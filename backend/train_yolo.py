import os
from ultralytics import YOLO

def train_yolo(epochs=20, imgsz=224, batch=16):
    """
    Step 2: Train YOLOv8 model for fine-tuned object detection.
    This script expects a 'data.yaml' configuration pointing to your dataset.
    """
    print("[~] Initializing YOLOv8 Training Pipeline...")
    
    # Load pretrained YOLOv8 nano model weights
    model = YOLO('yolov8n.pt') 
    
    # Trigger local fine-tuning
    results = model.train(
        data='data.yaml', 
        epochs=epochs, 
        imgsz=imgsz, 
        batch=batch,
        device=0, # Use GPU if available
        name='custom_anomaly_detector'
    )
    
    # Step 8: Save Final Model
    model_dir = 'model'
    os.makedirs(model_dir, exist_ok=True)
    model.save(os.path.join(model_dir, 'yolov8_model.pt'))
    print(f"[+] YOLOv8 weight exported to {model_dir}/yolov8_model.pt")
    
    return results

if __name__ == "__main__":
    # Check for dataset config before starting
    if os.path.exists('data.yaml'):
        train_yolo()
    else:
        print("[!] ERROR: 'data.yaml' not found. Please provide YOLO-formatted dataset config.")
