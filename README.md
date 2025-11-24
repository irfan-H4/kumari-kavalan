# Kumari Kavalan

Kumari Kavalan is a police kiosk application designed to assist citizens with various services including filing complaints, emergency assistance, translation services, and area guidance.

## 🆕 NEW: MSG91 Emergency Calling System

**A complete emergency calling system has been integrated into the kiosk!** Users can now make outbound calls to emergency contacts directly from the kiosk using MSG91 Voice API.

### Quick Links:
- 🚀 **[QUICK_START.md](QUICK_START.md)** - Get started in 5 minutes
- 📚 **[MSG91_SETUP_GUIDE.md](MSG91_SETUP_GUIDE.md)** - Complete setup instructions
- ✅ **[FINAL_CHECKLIST.md](FINAL_CHECKLIST.md)** - Implementation overview
- 🧪 **[TESTING_GUIDE.md](TESTING_GUIDE.md)** - Testing procedures
- 📋 **[WHAT_YOU_NEED.md](WHAT_YOU_NEED.md)** - Required credentials

### Features:
- ✅ Voice calling via MSG91 API
- ✅ Real-time call status display
- ✅ Rate limiting for security
- ✅ Indian phone number validation
- ✅ Production-ready backend
- ✅ No breaking changes to existing features

---

## Table of Contents
- [Project Overview](#project-overview)
- [MSG91 Integration](#msg91-integration)
- [Code Structure](#code-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Dependencies](#dependencies)

## MSG91 Integration

The kiosk now includes a complete emergency calling system powered by MSG91 Voice API.

### What's New:
- **Backend Server**: Node.js/Express server handling MSG91 API integration
- **Emergency Caller Module**: Frontend JavaScript for call management
- **Real-time Status**: Visual feedback (Dialing → Connected → Failed)
- **Security**: Rate limiting, phone validation, environment variables

### Setup MSG91:
1. Create MSG91 account at https://msg91.com
2. Get Auth Key from dashboard
3. Create voice template and get approval
4. Configure backend (see [MSG91_SETUP_GUIDE.md](MSG91_SETUP_GUIDE.md))

### Quick Start:
```powershell
# Install backend dependencies
cd apps/kiosk-backend
npm install

# Configure environment
Copy-Item .env.example .env
# Edit .env and add your MSG91_AUTH_KEY

# Start backend
npm run dev
```

See [QUICK_START.md](QUICK_START.md) for complete instructions.

---

## Project Overview

Kumari Kavalan is built using Electron for the kiosk application interface, with Firebase for backend services. The application consists of two main parts:
1. Admin Dashboard (Web Application)
2. Kiosk App (Electron Application)

## Code Structure

```
kumari-kavalan/
├── firebase-config.js      # Firebase configuration with API keys and connection details
├── firebase.json           # Firebase project settings for deployment
├── apps/
│   ├── admin-dashboard/    # Web application for police administration
│   └── kiosk-app/          # Electron application for public kiosks
│       ├── assets/         # Static resources like images and icons
│       │   ├── icons/      # Application and feature icons
│       │   └── logo.png    # Kumari Kavalan logo
│       ├── services/       # Service modules for external integrations
│       │   └── firebase-service.js  # Handles all Firebase database operations
│       ├── config.json     # Kiosk-specific configuration (location, ID, etc.)
│       ├── index.html      # Main application UI structure
│       ├── main.js         # Electron main process - window management and IPC
│       ├── preload.js      # Secure bridge between renderer and main processes
│       ├── renderer.js     # Frontend logic handling UI interactions
│       ├── styles.css      # Application styling and themes
│       └── package.json    # Dependencies and build scripts
```

### Key Files and Their Purposes

1. **firebase-config.js**: Contains Firebase connection details including API keys, project ID for connecting with Firebase services.

2. **apps/kiosk-app/main.js**: The entry point for the Electron kiosk application, responsible for:
   - Creating and managing application windows
   - Setting up IPC (Inter-Process Communication) handlers
   - Managing kiosk mode settings
   - Handling application lifecycle events
   - Communicating with Firebase services

3. **apps/kiosk-app/preload.js**: Acts as a secure bridge between the renderer process and the main process, exposing specific API functions to the frontend.

4. **apps/kiosk-app/renderer.js**: Contains all frontend logic for the kiosk interface, including UI interaction handlers, feature initialization, and screen navigation.

5. **apps/kiosk-app/index.html**: The main UI structure defining all screens and components shown to users.

6. **apps/kiosk-app/services/firebase-service.js**: Centralized module for all Firebase operations.

## Prerequisites

Before installing Kumari Kavalan, make sure you have the following installed:

1. **Node.js** (v14 or newer)
2. **npm** (v6 or newer)
3. **Python** (v3.6 or newer) - For certain dependencies
4. **Git**

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/irfan-H4/kumari-kavalan.git
cd kumari-kavalan
```

### 2. Install dependencies for the Kiosk App

```bash
cd apps/kiosk-app
npm install
```

### 3. Install dependencies for the Admin Dashboard

```bash
cd ../admin-dashboard
npm install
```

### 4. Install Python dependencies

```bash
cd ../../
pip install -r requirements.txt
```

### 5. Set up Firebase

You need to have a Firebase project set up. Update the `firebase-config.js` file with your Firebase credentials:

```javascript
// firebase-config.js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com"
};

module.exports = firebaseConfig;
```

## Running the Application

### Running the Kiosk App (Electron Application)

```bash
cd apps/kiosk-app
npm start
```

### Building for Production

```bash
cd apps/kiosk-app
npm run build       # For current platform
npm run build:win   # For Windows
npm run build:linux # For Linux
```

The packaged applications will be in `apps/kiosk-app/dist/`.

### Running the Admin Dashboard

```bash
cd apps/admin-dashboard
npm start
```

## Dependencies

### JavaScript Dependencies
- Electron - Desktop application framework
- Firebase - Backend services (Authentication, Database, Storage)
- Various UI libraries and utilities (check package.json for details)

### Python Dependencies
From requirements.txt:
```
firebase-admin==5.0.1
google-cloud-storage==1.44.0
opencv-python==4.5.3.56
```

## Troubleshooting Common Issues

1. **Firebase Connection Issues**
   - Verify API keys and configuration
   - Check network connectivity
   - Confirm Firebase services are enabled

2. **Electron Startup Problems**
   - Check for missing dependencies
   - Review main process logs
   - Verify correct file paths

3. **Camera/Hardware Access**
   - Ensure proper permissions
   - Install required system drivers
   - Check hardware connections

## Additional Resources

- Electron Documentation: [electronjs.org](https://www.electronjs.org/docs)
- Firebase Documentation: [firebase.google.com/docs](https://firebase.google.com/docs)

## Documentation

- [project-description[project-details.txt](https://github.com/user-attachments/files/22166573/project-details.txt)
]
