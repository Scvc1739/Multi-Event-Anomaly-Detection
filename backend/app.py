import os
from flask import Flask, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from routes.detect import detect_bp

app = Flask(__name__)
CORS(app) # Enable CORS for frontend communication

# MongoDB Configuration
MONGO_URI = "mongodb://localhost:27017/"
try:
    print("[~] Connecting to MongoDB Server...")
    # Timeout set to 2 seconds so it doesn't hang if MongoDB isn't running locally
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=2000)
    db = client.anomaly_db
    client.server_info() # Triggers connection test
    app.config['DB'] = db
    print("[+] Successfully connected to MongoDB Database: 'anomaly_db'")
except Exception as e:
    print(f"[-] MongoDB connection failed (Is MongoDB running?): {e}")
    app.config['DB'] = None

# Configure Upload Folder for robust video storage
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
# Limit max upload size
app.config['MAX_CONTENT_LENGTH'] = 500 * 1024 * 1024

# Configure modular blueprint
app.register_blueprint(detect_bp, url_prefix='/api')

from flask import send_from_directory
RESULTS_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'results')
os.makedirs(RESULTS_FOLDER, exist_ok=True)

@app.route('/results/<path:filename>')
def serve_results(filename):
    return send_from_directory(RESULTS_FOLDER, filename)

@app.route('/', methods=['GET'])
def health_check():
    """Simple health check endpoint for monitoring systems."""
    db_status = "connected" if app.config.get('DB') is not None else "disconnected"
    return jsonify({
        "status": "active", 
        "service": "Sentient Observer API",
        "database": db_status
    })

from utils.predict import prewarm_models

if __name__ == '__main__':
    # Launch background pre-warming of AI clusters (non-blocking)
    prewarm_models()
    
    # Run server with multi-threading to handle concurrent analysis requests
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)
