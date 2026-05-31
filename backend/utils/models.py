import os
import torch
import torch.nn as nn
from ultralytics import YOLO
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, Flatten, Conv3D, MaxPooling3D, TimeDistributed, GlobalAveragePooling3D, Input

class AnomalyLRCN(tf.keras.Model):
    """
    Advanced LRCN (Long-term Recurrent Convolutional Network)
    Combines MobileNetV2 (Spatial) and LSTM (Temporal).
    """
    def __init__(self, num_classes=5, target_frames=32, frame_size=(112, 112)):
        super(AnomalyLRCN, self).__init__()
        self.num_classes = num_classes
        self.target_frames = target_frames
        self.frame_size = frame_size
        
        # 1. Feature Extractor (Backbone)
        self.backbone = tf.keras.applications.MobileNetV2(
            input_shape=(*frame_size, 3),
            include_top=False,
            weights='imagenet',
            pooling='avg'
        )
        # Initially frozen to protect pre-trained weights
        self.backbone.trainable = False
        
    def build_model(self):
        # We define a functional model for easier saving/loading
        inputs = Input(shape=(self.target_frames, *self.frame_size, 3))
        
        # 2. Time Distributed Wrapper (Processes each frame through MobileNet)
        x = TimeDistributed(self.backbone)(inputs)
        
        # 3. Dual-Layer Recurrent Architecture for Temporal Discovery
        x = LSTM(256, return_sequences=True, dropout=0.4)(x)
        x = LSTM(128, dropout=0.4)(x)
        
        # 4. Neural Forensic Head
        x = Dense(512, activation='relu')(x)
        x = Dropout(0.5)(x)
        outputs = Dense(self.num_classes, activation='softmax')(x)
        
        model = tf.keras.Model(inputs=inputs, outputs=outputs, name="AnomalyLRCN_v4")
        
        # Standard initial compile for 'Head Warming' stage
        model.compile(
            optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
            loss='sparse_categorical_crossentropy',
            metrics=['accuracy']
        )
        return model

    def enable_fine_tuning(self, model, unfreeze_from=100):
        """
        Unfreezes the top layers of the backbone for Stage 2 training.
        """
        print(f"[*] Evolutionary Stage: Unfreezing backbone from layer {unfreeze_from}")
        self.backbone.trainable = True
        
        # Optionally freeze early layers to keep generic features
        # for layer in self.backbone.layers[:unfreeze_from]:
        #     layer.trainable = False
            
        model.compile(
            optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5), # Very low LR for fine-tuning
            loss='sparse_categorical_crossentropy',
            metrics=['accuracy']
        )
        return model

def create_c3d_model(input_shape=(32, 112, 112, 3), num_classes=6):
    """
    Step 5: 3D CNN (C3D) Requirements
    Spatio-temporal learning in a single feedforward pass.
    """
    model = Sequential()
    model.add(Conv3D(64, (3, 3, 3), activation='relu', padding='same', input_shape=input_shape))
    model.add(MaxPooling3D(pool_size=(1, 2, 2), strides=(1, 2, 2)))
    model.add(Conv3D(128, (3, 3, 3), activation='relu', padding='same'))
    model.add(MaxPooling3D(pool_size=(2, 2, 2), strides=(2, 2, 2)))
    model.add(Flatten())
    model.add(Dense(512, activation='relu'))
    model.add(Dropout(0.5))
    model.add(Dense(num_classes, activation='softmax'))
    
    model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
    return model

def create_i3d_model(input_shape=(32, 224, 224, 3), num_classes=6):
    """
    Step 5: I3D (Inflated 3D CNN)
    Advanced deep spatio-temporal features.
    """
    # Using a simplified version of the I3D structure suitable for transfer learning
    # Ideally, one would use a pretrained backbone like I3D-Kinetics
    model = Sequential([
        Input(shape=input_shape),
        Conv3D(64, (3, 3, 3), activation='relu', padding='same'),
        MaxPooling3D((1, 2, 2)),
        Conv3D(128, (3, 3, 3), activation='relu', padding='same'),
        MaxPooling3D((2, 2, 2)),
        Conv3D(256, (3, 3, 3), activation='relu', padding='same'),
        GlobalAveragePooling3D(),
        Dense(256, activation='relu'),
        Dropout(0.4),
        Dense(num_classes, activation='softmax')
    ])
    
    # Step 7: Model Optimization - Mixed Precision Training
    # Enable mixed precision for GPU acceleration if available
    # tf.keras.mixed_precision.set_global_policy('mixed_float16')
    
    model.compile(optimizer='adam', loss='sparse_categorical_crossentropy', metrics=['accuracy'])
    return model
def get_yolo_model(weights='yolov8n.pt'):
    """
    Step 2: Load YOLOv8 for spatial feature extraction.
    """
    return YOLO(weights)
