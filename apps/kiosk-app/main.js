const {
  app,
  BrowserWindow,
  powerSaveBlocker,
  ipcMain,
  shell,
} = require("electron");
const path = require("path");
const fs = require("fs");

// Load environment variables FIRST
require("dotenv").config({ path: path.join(__dirname, ".env") });

// Initialize Sentry for error monitoring (MAIN PROCESS)
let Sentry;
try {
  Sentry = require("@sentry/electron/main");
  if (process.env.SENTRY_DSN) {
    Sentry.init({
      dsn: process.env.SENTRY_DSN,
      release: app.getVersion(),
      environment: "windowed-dev",
      beforeSend(event) {
        return event;
      },
    });
    console.log("✅ Sentry error monitoring initialized (Windowed Mode)");
  }
} catch (e) {
  console.warn("⚠️ Sentry not available:", e.message);
  Sentry = null;
}

// Initialize auto-updater
const { autoUpdater } = require("electron-updater");
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

// Load secure configuration
const { getFirebaseConfig, getKioskConfig, getAgoraConfig, getGeminiConfig, getReverieConfig } = require("./config");

// Load taskbar hider module
const taskbarHider = require('./taskbar-hider');

let mainWindow;
let powerSaveId = null;

// Basic file logger (fallback if electron-log not present)
function log(msg) {
  try {
    const line = `[${new Date().toISOString()}] ${msg}\n`;
    const logPath = path.join(app.getPath("userData"), "kiosk-windowed.log");
    fs.appendFileSync(logPath, line);
  } catch (_) {
    // Ignore logging errors
  }
}

// Auto-updater event handlers
autoUpdater.on("checking-for-update", () => {
  log("Checking for update...");
});

autoUpdater.on("update-available", (info) => {
  log(`Update available: v${info.version}`);
});

autoUpdater.on("update-not-available", () => {
  log("No updates available");
});

autoUpdater.on("download-progress", (progress) => {
  log(`Download progress: ${Math.round(progress.percent)}%`);
});

autoUpdater.on("update-downloaded", (info) => {
  log(`Update v${info.version} downloaded - will install on next restart`);
});

autoUpdater.on("error", (err) => {
  log(`Auto-updater error: ${err.message}`);
  if (Sentry && Sentry.captureException) {
    Sentry.captureException(err);
  }
});

// Security & stability hardening
// ⚡ PERFORMANCE: Hardware acceleration ENABLED for better performance
// app.disableHardwareAcceleration(); // DISABLED - was causing slow performance
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
app.commandLine.appendSwitch("disable-features", "OutOfBlinkCors"); // Better compatibility
app.commandLine.appendSwitch("enable-features", "VaapiVideoDecoder"); // Hardware video decoding
app.setAppUserModelId("com.kumari.kavalan.kiosk.windowed");

// Single-instance lock
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function createWindow() {
  // Get primary display dimensions
  const { screen } = require("electron");
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.bounds;

  mainWindow = new BrowserWindow({
    width: width,
    height: height,
    backgroundColor: "#ffffff",
    show: false, // Don't show until ready
    kiosk: true, // 🔒 FULL KIOSK MODE ENABLED
    fullscreen: true, // 🔒 FULLSCREEN ENABLED
    frame: false, // 🔒 NO WINDOW FRAME (no title bar, no borders)
    autoHideMenuBar: true,
    alwaysOnTop: true, // 🔒 ALWAYS ON TOP
    closable: false, // 🔒 PREVENT CLOSING
    minimizable: false, // 🔒 PREVENT MINIMIZING
    maximizable: false, // 🔒 PREVENT MAXIMIZING
    resizable: false, // 🔒 PREVENT RESIZING
    skipTaskbar: true, // 🔒 HIDE FROM TASKBAR
    hasShadow: false,
    movable: false, // 🔒 PREVENT MOVING
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false, // Keep false for Agora SDK compatibility
      webSecurity: true,
      devTools: false, // 🔒 DISABLE DEVTOOLS IN PRODUCTION
      spellcheck: false,
      enableRemoteModule: false,
      allowRunningInsecureContent: false,
      // ⚡ PERFORMANCE: Enable features for better performance
      experimentalFeatures: false,
      offscreen: false,
      backgroundThrottling: false, // Prevent throttling when window not focused
    },
  });

  // ✅ Auto-grant camera and microphone permissions for Agora
  mainWindow.webContents.session.setPermissionRequestHandler(
    (webContents, permission, callback) => {
      const allowedPermissions = ['media', 'mediaKeySystem', 'geolocation'];
      if (allowedPermissions.includes(permission)) {
        callback(true);
      } else {
        callback(false);
      }
    }
  );

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // Allow Google Maps to open in default browser
    if (
      url.startsWith("https://maps.google.com") ||
      url.startsWith("https://maps.app.goo.gl") ||
      url.startsWith("https://www.google.com/maps")
    ) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "deny" };
  });

  // 🔒 REMOVE MENU BAR COMPLETELY
  mainWindow.removeMenu();

  // Enable console logging from renderer process
  mainWindow.webContents.on(
    "console-message",
    (event, level, message, line, sourceId) => {
      const levels = ["LOG", "WARN", "ERROR"];
      console.log(
        `[Renderer ${levels[level] || "LOG"}] ${message} (${sourceId}:${line})`
      );
      log(
        `[Renderer ${levels[level] || "LOG"}] ${message} (${sourceId}:${line})`
      );
    }
  );

  // Open DevTools automatically in windowed mode
  // mainWindow.webContents.openDevTools();

  mainWindow.once("ready-to-show", async () => {
    mainWindow.show();
    mainWindow.focus();
    log(`Production Kiosk Mode started - ${width}x${height} fullscreen`);
    
    // Hide Windows taskbar programmatically (like fullscreen games)
    log("🔒 Hiding Windows taskbar...");
    const result = await taskbarHider.hideTaskbar();
    if (result.success) {
      log("✅ Taskbar hidden successfully - touch swipe up disabled");
    } else {
      log(`⚠️ Failed to hide taskbar: ${result.error}`);
    }
  });

  mainWindow.on("unresponsive", () => log("Renderer became unresponsive"));
  mainWindow.on("responsive", () => log("Renderer responsive again"));

  const indexPath = path.join(__dirname, "public", "index.html");
  mainWindow.loadFile(indexPath).catch((err) => log(`loadFile error: ${err}`));
}

// Global error handling
process.on("uncaughtException", (err) =>
  log(`uncaughtException: ${err.stack || err}`)
);
process.on("unhandledRejection", (reason) =>
  log(`unhandledRejection: ${reason}`)
);

app.on("render-process-gone", (_e, contents, details) => {
  log(`render-process-gone: ${details.reason}`);
  contents.reload();
});

app.whenReady().then(() => {
  // Validate configuration before starting
  try {
    log("Loading Firebase configuration...");
    const firebaseConfig = getFirebaseConfig();
    log(`Firebase config loaded: ${firebaseConfig.projectId}`);

    const kioskConfig = getKioskConfig();
    log(`Kiosk initialized: ${kioskConfig.kioskId} at ${kioskConfig.location}`);
  } catch (error) {
    log(`FATAL: Configuration error: ${error.message}`);
    log(`Error stack: ${error.stack}`);
    console.error("Configuration error:", error);
    app.quit();
    return;
  }

  // Setup IPC handlers for secure config access
  setupIPC();

  // Prevent system sleep during kiosk session
  try {
    powerSaveId = powerSaveBlocker.start("prevent-display-sleep");
  } catch (_) {}

  createWindow();

  app.on("activate", function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

/**
 * Setup IPC handlers to securely expose Firebase config to renderer
 * Only exposes what's needed, keeps tokens secure in main process
 */
function setupIPC() {
  log("Setting up IPC handlers...");

  // Provide Firebase config to renderer process
  ipcMain.handle("get-firebase-config", async () => {
    try {
      log("IPC: get-firebase-config called");
      const config = getFirebaseConfig();
      log("IPC: Returning Firebase config");
      return config;
    } catch (error) {
      log(`Error getting Firebase config via IPC: ${error.message}`);
      console.error("IPC Error:", error);
      return null;
    }
  });

  // Provide kiosk ID (NOT the auth token)
  ipcMain.handle("get-kiosk-id", async () => {
    try {
      log("IPC: get-kiosk-id called");
      const config = getKioskConfig();
      return {
        kioskId: config.kioskId,
        location: config.location,
      };
    } catch (error) {
      log(`Error getting kiosk ID via IPC: ${error.message}`);
      return { kioskId: "unknown", location: "unknown" };
    }
  });

  // Validate kiosk auth token (server-side only)
  ipcMain.handle("validate-kiosk-token", async (event, token) => {
    const config = getKioskConfig();
    return token === config.authToken;
  });

  // Provide Agora RTC config to renderer process
  ipcMain.handle("get-agora-config", async () => {
    try {
      log("IPC: get-agora-config called");
      const config = getAgoraConfig();
      log("IPC: Returning Agora config");
      return config;
    } catch (error) {
      log(`Error getting Agora config via IPC: ${error.message}`);
      throw error;
    }
  });

  // Provide Google Gemini API config to renderer process
  ipcMain.handle("get-gemini-config", async () => {
    try {
      log("IPC: get-gemini-config called");
      const config = getGeminiConfig();
      log("IPC: Returning Gemini config (API key secured)");
      return config;
    } catch (error) {
      log(`Error getting Gemini config via IPC: ${error.message}`);
      throw error;
    }
  });

  // Provide Reverie STT API config to renderer process
  ipcMain.handle("get-reverie-config", async () => {
    try {
      log("IPC: get-reverie-config called");
      const config = getReverieConfig();
      log("IPC: Returning Reverie STT config (API key secured)");
      return config;
    } catch (error) {
      log(`Error getting Reverie config via IPC: ${error.message}`);
      throw error;
    }
  });

  // Initiate a phone call on a connected Android device via ADB
  ipcMain.handle("make-device-call", async (_event, phoneNumber) => {
    try {
      log(`IPC: make-device-call requested for ${phoneNumber}`);

      // Basic validation: Indian mobile numbers (10 digits starting 6-9)
      const cleaned = String(phoneNumber || "").replace(/\D/g, "");
      if (!/^[6-9]\d{9}$/.test(cleaned)) {
        log(`ADB: Invalid phone number format: ${phoneNumber}`);
        return { success: false, error: "Invalid phone number format" };
      }

      // Ensure ADB is available
      const { spawn } = require("child_process");

      // Check that a device is connected
      log("ADB: Checking for connected devices...");
      const devices = await new Promise((resolve) => {
        const p = spawn("adb", ["devices"], { shell: false });
        let out = "";
        let err = "";
        p.stdout.on("data", (d) => (out += d.toString()));
        p.stderr.on("data", (d) => (err += d.toString()));
        p.on("error", (e) => {
          log(`ADB: spawn error - ${e.message}`);
          resolve("");
        });
        p.on("close", (code) => {
          log(`ADB devices output (code ${code}): ${out}`);
          if (err) log(`ADB devices stderr: ${err}`);
          resolve(out);
        });
      });

      const hasDevice = /\n[\w-]+\s+device\s*\n/.test(devices);
      if (!hasDevice) {
        log(`ADB: No connected device detected. Output: ${devices}`);
        return { success: false, error: "No Android device connected via ADB. Please connect device and enable USB debugging." };
      }

      // Start call intent on the connected device
      const intentArgs = [
        "shell",
        "am",
        "start",
        "-a",
        "android.intent.action.CALL",
        "-d",
        `tel:${cleaned}`,
      ];

      log(`ADB: Executing command: adb ${intentArgs.join(" ")}`);
      const result = await new Promise((resolve) => {
        const p = spawn("adb", intentArgs, { shell: false });
        let out = "";
        let err = "";
        p.stdout.on("data", (d) => (out += d.toString()));
        p.stderr.on("data", (d) => (err += d.toString()));
        p.on("error", (e) => {
          log(`ADB: call spawn error - ${e.message}`);
          resolve({ code: -1, out: "", err: e.message });
        });
        p.on("close", (code) => {
          log(`ADB call result (code ${code}): stdout="${out}", stderr="${err}"`);
          resolve({ code, out, err });
        });
      });

      if (result.code !== 0) {
        log(`ADB call failed with code ${result.code}: ${result.out || result.err}`);
        return { success: false, error: `Failed to initiate call via ADB (code ${result.code}): ${result.err || result.out || "Unknown error"}` };
      }

      log(`ADB call initiated successfully: ${cleaned}`);
      return { success: true };
    } catch (error) {
      log(`IPC make-device-call error: ${error.message}`);
      log(`Error stack: ${error.stack}`);
      return { success: false, error: error.message };
    }
  });

  // End/terminate the active call on the connected Android device
  ipcMain.handle("end-device-call", async () => {
    try {
      log("IPC: end-device-call requested");
      const { spawn } = require("child_process");

      const intentArgs = ["shell", "input", "keyevent", "KEYCODE_ENDCALL"];
      const result = await new Promise((resolve) => {
        const p = spawn("adb", intentArgs, { shell: false });
        let out = "";
        p.stdout.on("data", (d) => (out += d.toString()));
        p.stderr.on("data", (d) => (out += d.toString()));
        p.on("close", (code) => resolve({ code, out }));
      });

      if (result.code !== 0) {
        log(`ADB end-call failed: ${result.out}`);
        return { success: false, error: "Failed to end call via ADB" };
      }

      log("ADB end-call sent");
      return { success: true };
    } catch (error) {
      log(`IPC end-device-call error: ${error.message}`);
      return { success: false, error: error.message };
    }
  });

  // Get current call state from the connected Android device
  ipcMain.handle("get-device-call-state", async () => {
    try {
      log("IPC: get-device-call-state requested");
      const { spawn } = require("child_process");

      // Query telephony registry for call state
      // mCallState: 0=idle, 1=ringing, 2=offhook (in-call), 3=on-hold
      const result = await new Promise((resolve) => {
        const p = spawn("adb", ["shell", "dumpsys", "telephony.registry"], { shell: false });
        let out = "";
        p.stdout.on("data", (d) => (out += d.toString()));
        p.stderr.on("data", (d) => (out += d.toString()));
        p.on("close", () => resolve(out));
      });

      // Parse mCallState from output
      const match = result.match(/mCallState=(\d+)/);
      const callState = match ? parseInt(match[1], 10) : 0;

      const stateMap = {
        0: "idle",
        1: "ringing",
        2: "connected",
        3: "on_hold",
      };

      log(`ADB call state: ${stateMap[callState] || "unknown"} (${callState})`);
      return { callState, stateText: stateMap[callState] || "unknown" };
    } catch (error) {
      log(`IPC get-device-call-state error: ${error.message}`);
      return { callState: 0, stateText: "error", error: error.message };
    }
  });
}

app.on("window-all-closed", function () {
  if (powerSaveId && powerSaveBlocker.isStarted(powerSaveId)) {
    try {
      powerSaveBlocker.stop(powerSaveId);
    } catch (_) {}
  }
  if (process.platform !== "darwin") app.quit();
});

// Clean up global shortcuts on quit and restore taskbar
app.on("will-quit", async () => {
  // Restore Windows taskbar on exit
  if (taskbarHider.isHidden()) {
    log("🔓 Restoring Windows taskbar...");
    const result = await taskbarHider.showTaskbar();
    if (result.success) {
      log("✅ Taskbar restored successfully");
    } else {
      log(`⚠️ Failed to restore taskbar: ${result.error}`);
    }
  }
});
