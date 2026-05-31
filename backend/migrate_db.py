from pymongo import MongoClient
import os

# MongoDB Configuration
MONGO_URI = "mongodb://localhost:27017/"
client = MongoClient(MONGO_URI)
db = client.anomaly_db

def migrate():
    print("[*] Starting Database Migration: Converting anomalies to list format...")
    
    # 1. Identity all records where 'anomalies' is NOT a list (i.e., it's a dict)
    cursor = db.detections.find()
    update_count = 0
    total_records = 0
    
    for record in cursor:
        total_records += 1
        anomalies = record.get('anomalies')
        
        # If it's a dictionary, we need to wrap it in a list
        if isinstance(anomalies, dict):
            db.detections.update_one(
                {'_id': record['_id']},
                {'$set': {'anomalies': [anomalies]}}
            )
            update_count += 1
            
    print(f"[+] Migration Complete!")
    print(f"    - Total records scanned: {total_records}")
    print(f"    - Records updated: {update_count}")

if __name__ == "__main__":
    migrate()
