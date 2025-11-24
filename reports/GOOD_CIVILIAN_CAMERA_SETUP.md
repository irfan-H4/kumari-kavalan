# Good Civilian Camera Capture - Setup Guide

## ✅ What's Already Done (Code Complete!)

All the code for camera capture + Firebase Storage upload is **already implemented**:

### Frontend (Kiosk App)
- ✅ Firebase Storage SDK loaded in `index.html`
- ✅ Camera UI with Start/Capture/Retake buttons
- ✅ `startCamera()` - accesses webcam
- ✅ `capturePhoto()` - captures still image from video
- ✅ `retakePhoto()` - allows retaking photo
- ✅ `stopCamera()` - releases webcam when done
- ✅ `uploadImage(blob)` - uploads to Firebase Storage
- ✅ Submit handler uploads image and stores URL in RTDB

### Data Flow
1. User clicks "Start Camera" → webcam activates
2. User clicks "Capture" → photo taken and shown as preview
3. User submits form → image uploads to Storage → URL saved to `/goodcivilian/{id}`
4. React Native app listens to `/goodcivilian` → receives new reports with `imageUrl`

---

## 🔧 What You Need to Do

### 1. Enable Firebase Storage in Console

1. Go to https://console.firebase.google.com
2. Select project: **kk-missingcomplaint**
3. Click **Storage** in left sidebar
4. Click **Get Started**
5. Choose location: **asia-southeast1** (to match your database)
6. Click **Done**

### 2. Set Storage Security Rules

In Firebase Console → Storage → Rules tab, paste this:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      // For testing: allow anyone to read/write
      allow read: if true;
      allow write: if request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType.matches('image/.*');
    }
  }
}
```

**For production**, change to require authentication:
```javascript
allow read: if request.auth != null;
allow write: if request.auth != null 
             && request.resource.size < 5 * 1024 * 1024
             && request.resource.contentType.matches('image/.*');
```

Click **Publish** to save.

### 3. Set Realtime Database Rules for `/goodcivilian`

In Firebase Console → Realtime Database → Rules tab, add:

```json
{
  "rules": {
    "goodcivilian": {
      ".write": true,
      ".read": true
    },
    "complaints": {
      ".write": true,
      ".read": true
    }
  }
}
```

**For production**, restrict writes to authenticated users only.

### 4. Test the Feature

1. **Restart your kiosk app** (Ctrl+C then `npm start`)
2. Navigate to **Good Civilian** form
3. Click **Start Camera** → should see webcam feed
4. Click **Capture** → should see still image preview
5. Fill out the form and click **Submit**
6. Check Firebase Console:
   - **Storage** → should see file under `good-civilian/`
   - **Realtime Database** → `/goodcivilian/{id}/extras/imageUrl` should contain the Storage URL

### 5. React Native App Integration

In your React Native app, add a listener for new reports:

```javascript
import { getDatabase, ref, onChildAdded, query, limitToLast } from 'firebase/database';

const db = getDatabase();
const reportsRef = query(ref(db, 'goodcivilian'), limitToLast(50));

onChildAdded(reportsRef, (snapshot) => {
  const report = snapshot.val();
  console.log('New good civilian report:', report);
  
  // Access the image
  const imageUrl = report.extras?.imageUrl;
  if (imageUrl) {
    // Display in <Image source={{ uri: imageUrl }} />
  }
});
```

Display the report:
```jsx
<View>
  <Text>{report.username} found: {report.extras.foundItems.join(', ')}</Text>
  <Text>Location: {report.extras.foundLocation}</Text>
  <Text>When: {report.extras.foundAt}</Text>
  {report.extras.imageUrl && (
    <Image 
      source={{ uri: report.extras.imageUrl }} 
      style={{ width: 300, height: 200, borderRadius: 8 }}
    />
  )}
</View>
```

---

## 📊 Database Structure

Each report saved to `/goodcivilian/{autoId}` looks like:

```json
{
  "username": "John Doe",
  "mobile": "9876543210",
  "address": "Kanyakumari, TN",
  "missingObject": "found: wallet, keys",
  "details": "Brown leather wallet\nLocation: Near bus stand\nWhen: 2025-11-10T14:30\nCondition: good\nHandover: now",
  "timestamp": "2025-11-10T14:35:22.123Z",
  "language": "english",
  "sourceForm": "civilian",
  "extras": {
    "foundItems": ["wallet", "keys"],
    "foundLocation": "Near bus stand",
    "foundAt": "2025-11-10T14:30",
    "handoverPreference": "now",
    "condition": "good",
    "reportType": "good-civilian-found",
    "imageUrl": "https://firebasestorage.googleapis.com/v0/b/kk-missingcomplaint.appspot.com/o/good-civilian%2F1731240922456-a1b2c3.jpg?alt=media&token=...",
    "imageMime": "image/jpeg",
    "storagePath": "good-civilian/1731240922456-a1b2c3.jpg"
  }
}
```

---

## 🎯 Features Summary

| Feature | Status |
|---------|--------|
| Camera access | ✅ Implemented |
| Photo capture | ✅ Implemented |
| Retake photo | ✅ Implemented |
| Upload to Storage | ✅ Implemented |
| Save URL to RTDB | ✅ Implemented |
| Fallback to file upload | ✅ Works if user prefers |
| Camera cleanup on reset | ✅ Implemented |
| RN app can consume | ✅ Via RTDB listener |

---

## 🚨 Troubleshooting

### "Camera not available"
- Check browser permissions (allow camera access)
- Ensure kiosk has a working webcam
- Try on Chrome/Edge (Firefox may have issues)

### "Unable to access camera"
- User denied permission → they can use file upload instead
- No camera device → form still works without photo

### Upload fails
- Check Firebase Storage rules allow writes
- Check Storage quota (free tier: 5GB)
- Check internet connection

### Image not showing in RN app
- Verify `imageUrl` exists in database record
- Check Storage rules allow public read (or authenticated read with login)
- Ensure RN app has internet connection

---

## 🎉 That's It!

Everything is coded and ready. Just:
1. Enable Storage in Firebase Console
2. Set rules
3. Test the camera capture
4. Add listener in RN app

No more code changes needed! 🚀
