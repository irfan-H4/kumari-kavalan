# 🚀 How to Run Kumari Kavalan Kiosk

## Quick Start

```powershell
# 1. Navigate to kiosk app directory
cd "c:\Users\joshu\Downloads\kumari-kavalan-main\kumari-kavalan-main\apps\kiosk-app"

# 2. Install dependencies (first time only)
npm install

# 3. Run the app
npm start
```

## ✅ What Was Fixed

### Camera & Microphone Permissions
- ✅ Added `enable-media-stream` flag
- ✅ Added `MediaStreamCamera` and `MediaStreamMicrophone` features
- ✅ Auto-grant camera/microphone permissions in Electron
- ✅ Added CORS fix for media streams

### Agora SDK Integration
- ✅ Exposed Agora SDK through preload.js (contextBridge)
- ✅ Fixed `setupLocalVideo()` to use canvas config object
- ✅ Removed deprecated `setChannelProfile()` and `setClientRole()` methods
- ✅ Changed `initialize()` to accept string instead of object

## 🔧 Troubleshooting

### If video call still fails:

1. **Run as Administrator** (Windows may block camera access)
   ```powershell
   # Right-click PowerShell → Run as Administrator, then:
   cd "c:\Users\joshu\Downloads\kumari-kavalan-main\kumari-kavalan-main\apps\kiosk-app"
   npm start
   ```

2. **Check Windows Privacy Settings**
   - Go to: Settings → Privacy & Security → Camera
   - Enable "Camera access" 
   - Enable "Let desktop apps access your camera"

3. **Check if camera is in use**
   - Close other apps using camera (Teams, Zoom, etc.)

4. **Enable Hardware Acceleration** (if video is black)
   - Edit `main.js` line 87
   - Comment out: `// app.disableHardwareAcceleration();`

5. **Check console logs**
   - When app runs, check the terminal/console
   - Look for: "Agora SDK loaded in preload"
   - Look for: "Available methods:" (should show SDK functions)

### If Agora methods are still "not a function":

Check the console output after startup to see available methods:
```javascript
Available methods: [...list of functions...]
```

This will tell us the correct API for your Agora SDK version.

## 📋 System Requirements

- Node.js v16 or higher
- Windows 10/11
- Webcam with microphone
- Internet connection (for Agora RTC)

## 🎥 Agora Configuration

Current setup:
- **App ID**: `d2baa05b0a56435283a5f13d91c646c3`
- **Channel**: Uses complaint ID as channel name
- **Token**: null (no token authentication)

## 📝 Project Structure

```
apps/kiosk-app/
├── main.js          ← Electron main process (UPDATED)
├── preload.js       ← Context bridge (UPDATED)
├── public/
│   ├── index.html
│   └── script.js    ← Video call logic (UPDATED)
├── config.js        ← Firebase config
└── package.json
```

## ⚠️ Known Issues

- Hardware acceleration is disabled for stability
  - May cause black video if GPU is needed
  - Solution: Enable it in main.js (see troubleshooting)

- Agora SDK v4.x has different APIs than v3.x
  - Methods like `setChannelProfile()` don't exist
  - We're using direct `joinChannel()` instead

## 🆘 Getting Help

If video calls still fail, check the console and share:
1. The "Available methods" log output
2. Any red error messages
3. The line number where it fails
