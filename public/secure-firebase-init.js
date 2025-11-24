/**
 * Secure Firebase Initialization for Renderer Process
 * Loads Firebase config from main process via IPC
 * This replaces hardcoded credentials in script.js
 */

(async function initializeSecureFirebase() {
  console.log("[SecureFirebase] Initializing...");

  try {
    // Get Firebase configuration securely from main process
    const firebaseConfig = await window.electronAPI.getFirebaseConfig();

    if (!firebaseConfig) {
      throw new Error("Failed to load Firebase configuration");
    }

    console.log(
      "[SecureFirebase] Config loaded for project:",
      firebaseConfig.projectId
    );

    // Check if Firebase is already initialized
    if (!firebase.apps || firebase.apps.length === 0) {
      // Initialize Firebase with secure config
      firebase.initializeApp(firebaseConfig);
      console.log("[SecureFirebase] Firebase initialized");
    } else {
      console.log("[SecureFirebase] Firebase already initialized");
    }

    // Get kiosk information
    const kioskInfo = await window.electronAPI.getKioskId();
    console.log("[SecureFirebase] Kiosk ID:", kioskInfo.kioskId);
    console.log("[SecureFirebase] Location:", kioskInfo.location);

    // Store kiosk info globally for form submissions
    window._kioskInfo = kioskInfo;

    // Initialize Firebase Database
    try {
      const database = firebase.database();
      console.log("[SecureFirebase] Database initialized");

      // Test connection
      const connectedRef = database.ref(".info/connected");
      connectedRef.on("value", (snap) => {
        if (snap.val() === true) {
          console.log("[SecureFirebase] Connected to Firebase");
        } else {
          console.log("[SecureFirebase] Disconnected from Firebase");
        }
      });
    } catch (error) {
      console.error("[SecureFirebase] Database initialization error:", error);
    }

    // Dispatch custom event to notify app that Firebase is ready
    window.dispatchEvent(
      new CustomEvent("firebase-ready", {
        detail: {
          projectId: firebaseConfig.projectId,
          kioskId: kioskInfo.kioskId,
        },
      })
    );
  } catch (error) {
    console.error("[SecureFirebase] Initialization failed:", error);

    // Show user-friendly error message
    const errorDiv = document.createElement("div");
    errorDiv.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      backdrop-filter: blur(5px);
    `;
    errorDiv.innerHTML = `
      <div style="
        background: white;
        padding: 40px;
        border-radius: 16px;
        text-align: center;
        max-width: 500px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        font-family: 'Segoe UI', sans-serif;
      ">
        <div style="font-size: 48px; margin-bottom: 20px;">⚠️</div>
        <h3 style="margin: 0 0 10px; color: #d32f2f; font-size: 24px;">Service Unavailable</h3>
        <p style="color: #666; margin-bottom: 20px; line-height: 1.5;">
          We are unable to connect to the secure service at this moment.
          <br>Please contact the station officer.
        </p>
        <div style="
          background: #f5f5f5;
          padding: 10px;
          border-radius: 8px;
          font-family: monospace;
          font-size: 12px;
          color: #666;
          text-align: left;
          overflow: auto;
          max-height: 100px;
        ">Error: ${error.message}</div>
      </div>
    `;
    document.body.appendChild(errorDiv);
  }
})();

/**
 * Secure Firebase helper functions
 */
window.SecureFirebase = {
  /**
   * Write data to Firebase with kiosk information automatically included
   */
  async writeData(path, data) {
    try {
      const kioskInfo = window._kioskInfo || {};
      const timestamp = firebase.database.ServerValue.TIMESTAMP;

      const enrichedData = {
        ...data,
        kioskId: kioskInfo.kioskId,
        kioskLocation: kioskInfo.location,
        timestamp: timestamp,
        submittedAt: new Date().toISOString(),
      };

      const ref = firebase.database().ref(path);
      await ref.push(enrichedData);

      console.log("[SecureFirebase] Data written successfully to:", path);
      return { success: true };
    } catch (error) {
      console.error("[SecureFirebase] Write error:", error);
      return { success: false, error: error.message };
    }
  },

  /**
   * Upload file to Firebase Storage
   */
  async uploadFile(file, path) {
    try {
      if (!firebase.storage) {
        throw new Error("Firebase Storage not initialized");
      }

      const storageRef = firebase.storage().ref();
      const fileRef = storageRef.child(path);

      const snapshot = await fileRef.put(file);
      const downloadURL = await snapshot.ref.getDownloadURL();

      console.log("[SecureFirebase] File uploaded:", downloadURL);
      return { success: true, url: downloadURL };
    } catch (error) {
      console.error("[SecureFirebase] Upload error:", error);
      return { success: false, error: error.message };
    }
  },

  /**
   * Get kiosk information
   */
  getKioskInfo() {
    return window._kioskInfo || { kioskId: "unknown", location: "unknown" };
  },
};

console.log("[SecureFirebase] Helper functions loaded");
