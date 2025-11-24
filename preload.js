// Preload script for Electron kiosk app
// Securely exposes IPC methods to renderer process

const { contextBridge, ipcRenderer } = require('electron');

console.log("Preload script loaded");

// Load Agora SDK for video calls
let AgoraRtcEngine = null;
try {
  AgoraRtcEngine = require('agora-electron-sdk').default;
  console.log("Agora SDK loaded in preload");
} catch (err) {
  console.error("Failed to load Agora SDK in preload:", err);
}

// Expose secure API to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Get Firebase configuration securely from main process
  getFirebaseConfig: () => ipcRenderer.invoke('get-firebase-config'),
  
  // Get kiosk ID (without exposing auth token)
  getKioskId: () => ipcRenderer.invoke('get-kiosk-id'),
  
  // Validate kiosk token (server-side validation)
  validateKioskToken: (token) => ipcRenderer.invoke('validate-kiosk-token', token),
  
  // Get Agora RTC configuration
  getAgoraConfig: () => ipcRenderer.invoke('get-agora-config'),
  
  // Expose Agora SDK for video calls
  AgoraRtcEngine: AgoraRtcEngine,
  
  // Electron/Node version info
  versions: {
    electron: process.versions.electron,
    node: process.versions.node,
    chrome: process.versions.chrome
  }
});

console.log("Secure API exposed to renderer");
