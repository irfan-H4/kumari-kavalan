// Preload script for Electron kiosk app
// Securely exposes IPC methods to renderer process

const { contextBridge, ipcRenderer } = require('electron');

console.log("Preload script loaded");

// Expose secure API to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Get Firebase configuration securely from main process
  getFirebaseConfig: () => ipcRenderer.invoke('get-firebase-config'),
  
  // Get kiosk ID (without exposing auth token)
  getKioskId: () => ipcRenderer.invoke('get-kiosk-id'),
  
  // Validate kiosk token (server-side validation)
  validateKioskToken: (token) => ipcRenderer.invoke('validate-kiosk-token', token),
  
  // Get Google Gemini API configuration securely
  getGeminiConfig: () => ipcRenderer.invoke('get-gemini-config'),
  
  // Get Reverie STT API configuration securely
  getReverieConfig: () => ipcRenderer.invoke('get-reverie-config'),
  
  // Electron/Node version info
  versions: {
    electron: process.versions.electron,
    node: process.versions.node,
    chrome: process.versions.chrome
  }
  ,
  // Initiate call on connected Android device via ADB
  makeDeviceCall: (phoneNumber) => ipcRenderer.invoke('make-device-call', phoneNumber),
  endDeviceCall: () => ipcRenderer.invoke('end-device-call'),
  getDeviceCallState: () => ipcRenderer.invoke('get-device-call-state')
});

console.log("Secure API exposed to renderer");
