import os
import time
from datetime import datetime
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from bson import ObjectId
from utils.predict import process_and_predict

# Initializing modular Blueprint for scalable routing
detect_bp = Blueprint('detect', __name__)

ALLOWED_EXTENSIONS = {'mp4', 'avi', 'mkv', 'mov', 'jpg', 'jpeg', 'png', 'webp'}

def allowed_file(filename):
    """Validation helper to ensure safe file handling."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@detect_bp.route('/detect', methods=['POST'])
def detect_anomaly():
    """
    Main endpoint for receiving surveillance video and passing it
    to the deep learning inference service.
    """
    if 'video' not in request.files:
        return jsonify({"error": "No video file provided in form data"}), 400
    
    file = request.files['video']
    email = request.form.get('email', 'anonymous') # Capture user email for isolation
    
    if file.filename == '':
        return jsonify({"error": "Filename cannot be empty"}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        # Create a unique timestamped filename
        timestamp_id = int(time.time())
        unique_filename = f"{timestamp_id}_{filename}"
        filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], unique_filename)
        
        try:
            # 1. Intelligently save stream to disk
            file.save(filepath)
            
            # 2. Pass to TensorFlow/PyTorch prediction engine
            results = process_and_predict(filepath)
            
            # 3. Construct DB Log Entry with User Isolation
            log_entry = {
                "timestamp": datetime.utcnow(),
                "file_analyzed": filename,
                "anomalies": [results], # Wrap in list for frontend compatibility
                "user_email": email
            }
            
            # 4. Save to MongoDB
            db = current_app.config.get('DB')
            if db is not None:
                inserted_doc = db.detections.insert_one(log_entry)
                log_entry['_id'] = str(inserted_doc.inserted_id) # Serialize ID for client
                print(f"[+] Saved event {log_entry['_id']} for user {email} to MongoDB.")
            else:
                log_entry['db_status'] = "Warning: MongoDB not connected. Log not saved."
                print("[-] Skipped saving to MongoDB due to connection error.")
            
            return jsonify({
                "message": "AI analysis completed",
                "record": log_entry
            }), 200
            
        except Exception as e:
            import traceback
            traceback.print_exc()
            return jsonify({"error": f"Internal inference error: {str(e)}"}), 500
            
    return jsonify({"error": f"Invalid format. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"}), 415

@detect_bp.route('/history', methods=['GET'])
def get_history():
    """Endpoint for the frontend History Table to pull isolated logs."""
    db = current_app.config.get('DB')
    if db is None:
        return jsonify({"error": "Database not connected"}), 500
        
    email = request.args.get('email')
    query = {"user_email": email} if email else {}
    
    try:
        # Fetch records for specific user, ordered by newest first
        records = list(db.detections.find(query).sort("timestamp", -1).limit(50))
        for r in records:
            r['_id'] = str(r['_id'])
            
        return jsonify(records), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@detect_bp.route('/history/<event_id>', methods=['DELETE'])
def delete_event(event_id):
    """Endpoint to permanently remove tactical logs from the neural archive."""
    db = current_app.config.get('DB')
    if db is None:
        return jsonify({"error": "Database not connected"}), 500
        
    try:
        result = db.detections.delete_one({"_id": ObjectId(event_id)})
        if result.deleted_count > 0:
            return jsonify({"message": "Event successfully purged"}), 200
        else:
            return jsonify({"error": "Event core not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500
