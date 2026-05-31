import requests
from pymongo import MongoClient
from bson import ObjectId

client = MongoClient('mongodb://localhost:27017/')
db = client.anomaly_db

# 1. Grab a record
record = db.detections.find_one()
if not record:
    print("No records found to test deletion.")
    exit()

id_str = str(record['_id'])
print(f"[*] Testing deletion of record: {id_str}")

# 2. Call DELETE API
response = requests.delete(f"http://localhost:5000/api/history/{id_str}")
print(f"[*] API Status Code: {response.status_code}")
print(f"[*] API Response: {response.json()}")

# 3. Verify in DB
after = db.detections.find_one({"_id": ObjectId(id_str)})
if not after:
    print("[+] Verification SUCCESS: Record is gone from MongoDB.")
else:
    print("[-] Verification FAILED: Record still exists in MongoDB.")
