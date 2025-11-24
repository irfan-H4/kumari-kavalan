const {
  app,
  BrowserWindow,
  powerSaveBlocker,
  ipcMain,
  shell,
  session,
} = require("electron");
const path = require("path");
const fs = require("fs");

// Load environment variables FIRST
require("dotenv").config({ path: path.join(__dirname, ".env") });

// Initialize Sentry for error monitoring (MAIN PROCESS)
const Sentry = require("@sentry/electron/main");
if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    release: app.getVersion(),
    environment: app.isPackaged ? "production" : "development",
    beforeSend(event) {
      // Don't send errors in development
      if (!app.isPackaged) return null;
      return event;
    },
  });
  console.log("✅ Sentry error monitoring initialized");
}

// Initialize auto-updater
const { autoUpdater } = require("electron-updater");
autoUpdater.autoDownload = true;
autoUpdater.autoInstallOnAppQuit = true;

// Load secure configuration
const { getFirebaseConfig, getKioskConfig } = require("./config");

let mainWindow;
let powerSaveId = null;

// Basic file logger (fallback if electron-log not present)
function log(msg) {
  try {
    const line = `[${new Date().toISOString()}] ${msg}\n`;
    const logPath = path.join(app.getPath("userData"), "kiosk.log");
    fs.appendFileSync(logPath, line);
  } catch (_) {
    // Ignore logging errors
  }
}

// Production detection
const isPackaged = app.isPackaged;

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
  // Auto-install after 10 seconds
  setTimeout(() => {
    log("Installing update and restarting...");
    autoUpdater.quitAndInstall();
  }, 10000);
});

autoUpdater.on("error", (err) => {
  log(`Auto-updater error: ${err.message}`);
  if (Sentry && Sentry.captureException) {
    Sentry.captureException(err);
  }
});

// Security & stability hardening
// NOTE: Hardware acceleration DISABLED for stability, but Agora video may need it
// If video calls fail, comment out the line below to enable GPU acceleration
app.disableHardwareAcceleration(); // reduce GPU crashes on some kiosks; comment if you need GPU
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
app.setAppUserModelId("com.kumari.kavalan.kiosk");

// ✅ Enable camera and microphone for Agora video calls
app.commandLine.appendSwitch('enable-media-stream');
app.commandLine.appendSwitch('use-fake-ui-for-media-stream');
app.commandLine.appendSwitch('enable-features', 'MediaStreamCamera,MediaStreamMicrophone');
app.commandLine.appendSwitch('enable-usermedia-screen-capturing');
app.commandLine.appendSwitch('disable-features', 'OutOfBlinkCors'); // Fix CORS issues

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
  mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    backgroundColor: "#ffffff",
    show: true, // show when ready for smoother first impression
    kiosk: isPackaged, // ✅ Enable kiosk mode in production ONLY
    fullscreen: isPackaged, // ✅ Fullscreen in production
    frame: !isPackaged, // ✅ No window frame in production
    autoHideMenuBar: true,
    alwaysOnTop: isPackaged, // ✅ Prevent window switching in production
    closable: !isPackaged, // ✅ Prevent closing in production
    minimizable: !isPackaged, // ✅ Prevent minimizing in production
    maximizable: false, // Already maximized
    resizable: false, // Lock window size
    skipTaskbar: isPackaged, // ✅ Hide from taskbar in production
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false, // ✅ Disable for security
      contextIsolation: true, // ✅ Enable for security (required for contextBridge)
      sandbox: false, // Keep false for now (Agora SDK compatibility)
      webSecurity: true,
      devTools: true, // ✅ DevTools enabled for debugging
      spellcheck: false,
      enableRemoteModule: false, // ✅ Security: disable remote module
      allowRunningInsecureContent: false, // ✅ Security: block insecure content
    },
  });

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
  mainWindow.removeMenu();

  // ✅ KIOSK SECURITY: Block dangerous keyboard shortcuts
  mainWindow.webContents.on("before-input-event", (event, input) => {
    if (!isPackaged) return; // Allow shortcuts in development

    // Block Alt+F4, Ctrl+W, Ctrl+Q (close/quit)
    if (
      (input.alt && input.key === "F4") ||
      (input.control && input.key === "w") ||
      (input.control && input.key === "q")
    ) {
      event.preventDefault();
      log("Blocked close shortcut attempt");
    }

    // Block F11 (fullscreen toggle)
    if (input.key === "F11") {
      event.preventDefault();
      log("Blocked F11 fullscreen toggle");
    }

    // Block Ctrl+R, F5 (refresh) - Allow Ctrl+Shift+R for maintenance
    if ((input.control && input.key === "r") || input.key === "F5") {
      if (input.control && input.shift && input.key === "r") {
        log("Maintenance refresh triggered");
        return; // Allow Ctrl+Shift+R
      }
      event.preventDefault();
      log("Blocked refresh attempt");
    }

    // Block DevTools shortcuts
    if (
      (input.control && input.shift && input.key === "i") ||
      (input.control && input.shift && input.key === "j") ||
      input.key === "F12"
    ) {
      event.preventDefault();
      log("Blocked DevTools shortcut");
    }
  });

  // ✅ KIOSK SECURITY: Prevent context menu (right-click)
  mainWindow.webContents.on("context-menu", (event) => {
    if (isPackaged) {
      event.preventDefault();
    }
  });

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

  // Open DevTools for debugging
  mainWindow.webContents.openDevTools();

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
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
  // ✅ Auto-grant camera and microphone permissions for Agora
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    const allowedPermissions = ['media', 'mediaKeySystem', 'geolocation'];
    if (allowedPermissions.includes(permission)) {
      log(`Permission auto-granted: ${permission}`);
      callback(true);
    } else {
      log(`Permission denied: ${permission}`);
      callback(false);
    }
  });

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

  // Auto-updater: Check for updates after app starts
  if (app.isPackaged) {
    setTimeout(() => {
      log("Checking for updates...");
      autoUpdater.checkForUpdatesAndNotify();
    }, 5000); // Wait 5 seconds after startup

    // Check for updates every hour
    setInterval(() => {
      log("Running hourly update check...");
      autoUpdater.checkForUpdatesAndNotify();
    }, 3600000); // 1 hour
  }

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
      const { getAgoraConfig } = require("./config");
      const config = getAgoraConfig();
      log("IPC: Returning Agora config");
      return config;
    } catch (error) {
      log(`Error getting Agora config via IPC: ${error.message}`);
      return { 
        appId: 'd2baa05b0a56435283a5f13d91c646c3',
        token: null 
      };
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
