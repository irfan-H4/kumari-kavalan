from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import firebase_admin
from firebase_admin import credentials, db
import os
import json
from datetime import datetime
import requests

# Initialize Flask app
app = Flask(__name__, static_folder='public')
CORS(app)  # Enable CORS

# Initialize Firebase (use your downloaded service account key)
cred_path = 'firebase-key.json'  # Put your service account key here
if os.path.exists(cred_path):
    cred = credentials.Certificate(cred_path)
    firebase_admin.initialize_app(cred, {
        'databaseURL': 'missing-complaint.firebaseio.com'  # Replace with your URL
    })

# Serve the Electron app files
@app.route('/', defaults={'path': 'kumari-kavalan-main\apps\kiosk-app\public\index.html'})
@app.route('/<path:path>')
def serve(path):
    if path == "" or not os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, 'index.html')
    return send_from_directory(app.static_folder, path)

# API endpoint for complaint submission
@app.route('/api/submit-complaint', methods=['POST'])
def submit_complaint():
    try:
        data = request.json
        
        # Validate required fields
        if not data or 'name' not in data or 'complaint' not in data:
            return jsonify({'status': 'error', 'message': 'Missing required fields'}), 400
        
        # Add timestamp if not provided
        if 'timestamp' not in data:
            data['timestamp'] = datetime.now().isoformat()
        
        # Add default status
        data['status'] = 'new'
        
        # Write to Firebase Database
        complaints_ref = db.reference('/complaints')
        new_complaint = complaints_ref.push(data)
        
        return jsonify({
            'status': 'success',
            'message': 'Complaint submitted successfully',
            'id': new_complaint.key
        })
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'status': 'error', 'message': str(e)}), 500

# API endpoint for emergency calls
@app.route('/api/emergency-call', methods=['POST'])
def emergency_call():
    try:
        data = request.json
        
        # Validate required fields
        if not data or 'name' not in data or 'phone' not in data:
            return jsonify({'status': 'error', 'message': 'Missing required fields'}), 400
        
        # Add timestamp if not provided
        if 'timestamp' not in data:
            data['timestamp'] = datetime.now().isoformat()
        
        # Add default status
        data['status'] = 'initiated'
        
        # Write to Firebase Database
        calls_ref = db.reference('/calls')
        new_call = calls_ref.push(data)
        
        # In a real implementation, you would trigger the call here
        # For now, we're just logging it
        print(f"EMERGENCY CALL: {data['name']} - {data['phone']}")
        
        return jsonify({
            'status': 'success',
            'message': 'Emergency call logged',
            'id': new_call.key
        })
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'status': 'error', 'message': str(e)}), 500

# Simple translation API (just a placeholder - in a real app you'd use a proper service)
@app.route('/api/translate', methods=['POST'])
def translate():
    try:
        data = request.json
        
        if not data or 'text' not in data or 'target_language' not in data:
            return jsonify({'status': 'error', 'message': 'Missing required fields'}), 400
        
        # This is just a mock translation
        # In a real app, you would use a translation API
        text = data['text']
        target = data['target_language']
        
        # Very simple mock translation (just for demo)
        if target == 'ta' and text in ["Hello", "Help", "Emergency"]:
            translations = {
                "Hello": "வணக்கம்",
                "Help": "உதவி",
                "Emergency": "அவசரம்"
            }
            translated = translations.get(text, text)
        else:
            translated = f"[{target}] {text}"  # Mock translation
            
        return jsonify({
            'status': 'success',
            'original_text': text,
            'translated_text': translated,
            'target_language': target
        })
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'status': 'error', 'message': str(e)}), 500

# Area guidance API
@app.route('/api/area-guidance', methods=['GET'])
def area_guidance():
    # This would typically come from a database or API
    # For demo, we're using hardcoded locations
    locations = [
        {
            "name": "Police Station",
            "address": "123 Main St, Nagercoil",
            "phone": "100",
            "type": "police"
        },
        {
            "name": "Government Hospital",
            "address": "456 Hospital Rd, Nagercoil",
            "phone": "108",
            "type": "hospital"
        },
        {
            "name": "Fire Station",
            "address": "789 Fire Dept Rd, Nagercoil",
            "phone": "101",
            "type": "fire"
        },
        {
            "name": "Tourism Office",
            "address": "321 Tourism Blvd, Nagercoil",
            "phone": "1800-123-4567",
            "type": "tourism"
        }
    ]
    
    return jsonify({
        'status': 'success',
        'locations': locations
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)