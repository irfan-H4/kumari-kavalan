/**
 * Secure Firebase Configuration Module
 * Loads Firebase credentials from environment variables
 * This file is safe to commit to Git
 */

// Load environment variables in main process
if (typeof require !== 'undefined') {
  try {
    require('dotenv').config();
  } catch (e) {
    console.error('dotenv not available:', e);
  }
}

/**
 * Get Firebase configuration from environment
 * Falls back to process.env in Electron main process
 */
function getFirebaseConfig() {
  // In Electron, environment variables are available in main process
  // We'll expose them safely through IPC
  
  const config = {
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
    databaseURL: process.env.FIREBASE_DATABASE_URL || '',
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || '',
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || ''
  };

  // Validate that all required fields are present
  const requiredFields = ['apiKey', 'authDomain', 'databaseURL', 'projectId'];
  const missingFields = requiredFields.filter(field => !config[field]);
  
  if (missingFields.length > 0) {
    console.error('Missing required Firebase config fields:', missingFields);
    throw new Error('Firebase configuration is incomplete. Check your .env file.');
  }

  return config;
}

/**
 * Get kiosk-specific configuration
 */
function getKioskConfig() {
  return {
    kioskId: process.env.KIOSK_ID || 'unknown_kiosk',
    location: process.env.KIOSK_LOCATION || 'unknown_location',
    authToken: process.env.KIOSK_AUTH_TOKEN || ''
  };
}

/**
 * Get Agora RTC configuration
 */
function getAgoraConfig() {
  return {
    appId: process.env.AGORA_APP_ID || 'd2baa05b0a56435283a5f13d91c646c3',
    appCertificate: process.env.AGORA_APP_CERTIFICATE || '',
    token: process.env.AGORA_TOKEN || null
  };
}

/**
 * Get Google Gemini API configuration
 */
function getGeminiConfig() {
  const apiKey = process.env.GOOGLE_GEMINI_API_KEY || '';
  if (!apiKey) {
    console.error('GOOGLE_GEMINI_API_KEY not set in .env file');
  }
  return {
    apiKey: apiKey
  };
}

/**
 * Get Reverie STT API configuration
 */
function getReverieConfig() {
  const apiKey = process.env.REVERIE_STT_API_KEY || '';
  if (!apiKey) {
    console.error('REVERIE_STT_API_KEY not set in .env file');
  }
  return {
    apiKey: apiKey
  };
}

// Export for Node.js (main process)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    getFirebaseConfig,
    getKioskConfig,
    getAgoraConfig,
    getGeminiConfig,
    getReverieConfig
  };
}
