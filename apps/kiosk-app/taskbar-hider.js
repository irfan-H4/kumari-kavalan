/**
 * Taskbar Hider Module for Windows Kiosk Mode
 * Uses Windows API via PowerShell to hide/show taskbar programmatically
 * This mimics how games enter true fullscreen mode
 */

const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

class TaskbarHider {
  constructor() {
    this.isTaskbarHidden = false;
    this.platform = process.platform;
  }

  /**
   * Hide Windows taskbar using PowerShell and Windows API
   * Uses the same technique as fullscreen games
   */
  async hideTaskbar() {
    if (this.platform !== 'win32') {
      console.log('[TaskbarHider] Not on Windows, skipping taskbar hide');
      return { success: true, message: 'Not on Windows' };
    }

    try {
      // PowerShell script to hide taskbar using Windows API
      const psScript = `
        Add-Type @"
          using System;
          using System.Runtime.InteropServices;
          public class Taskbar {
            [DllImport("user32.dll")]
            public static extern IntPtr FindWindow(string className, string windowName);
            
            [DllImport("user32.dll")]
            public static extern int ShowWindow(IntPtr hwnd, int command);
            
            public static void Hide() {
              IntPtr hwnd = FindWindow("Shell_TrayWnd", null);
              ShowWindow(hwnd, 0); // 0 = SW_HIDE
            }
            
            public static void Show() {
              IntPtr hwnd = FindWindow("Shell_TrayWnd", null);
              ShowWindow(hwnd, 5); // 5 = SW_SHOW
            }
          }
"@
        [Taskbar]::Hide();
        Write-Output "Taskbar hidden successfully"
      `;

      const { stdout, stderr } = await execAsync(
        `powershell -NoProfile -ExecutionPolicy Bypass -Command "${psScript.replace(/"/g, '\\"')}"`,
        { timeout: 5000 }
      );

      if (stderr && stderr.length > 0) {
        console.warn('[TaskbarHider] Warning:', stderr);
      }

      this.isTaskbarHidden = true;
      console.log('[TaskbarHider] ✓ Taskbar hidden:', stdout.trim());
      
      return { success: true, message: 'Taskbar hidden' };
    } catch (error) {
      console.error('[TaskbarHider] Failed to hide taskbar:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Show Windows taskbar (restore on app exit)
   */
  async showTaskbar() {
    if (this.platform !== 'win32') {
      return { success: true, message: 'Not on Windows' };
    }

    try {
      const psScript = `
        Add-Type @"
          using System;
          using System.Runtime.InteropServices;
          public class Taskbar {
            [DllImport("user32.dll")]
            public static extern IntPtr FindWindow(string className, string windowName);
            
            [DllImport("user32.dll")]
            public static extern int ShowWindow(IntPtr hwnd, int command);
            
            public static void Show() {
              IntPtr hwnd = FindWindow("Shell_TrayWnd", null);
              ShowWindow(hwnd, 5); // 5 = SW_SHOW
            }
          }
"@
        [Taskbar]::Show();
        Write-Output "Taskbar restored successfully"
      `;

      const { stdout, stderr } = await execAsync(
        `powershell -NoProfile -ExecutionPolicy Bypass -Command "${psScript.replace(/"/g, '\\"')}"`,
        { timeout: 5000 }
      );

      if (stderr && stderr.length > 0) {
        console.warn('[TaskbarHider] Warning:', stderr);
      }

      this.isTaskbarHidden = false;
      console.log('[TaskbarHider] ✓ Taskbar restored:', stdout.trim());
      
      return { success: true, message: 'Taskbar restored' };
    } catch (error) {
      console.error('[TaskbarHider] Failed to show taskbar:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Alternative method: Hide taskbar using registry (requires restart)
   * More permanent solution but needs explorer.exe restart
   */
  async hideTaskbarViaRegistry() {
    if (this.platform !== 'win32') {
      return { success: true, message: 'Not on Windows' };
    }

    try {
      const psScript = `
        # Set taskbar to auto-hide
        $path = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\StuckRects3"
        if (Test-Path $path) {
          $value = Get-ItemProperty -Path $path -Name Settings
          $value.Settings[8] = 3
          Set-ItemProperty -Path $path -Name Settings -Value $value.Settings
          
          # Restart Explorer to apply
          Stop-Process -Name explorer -Force
          Start-Sleep -Milliseconds 500
          Start-Process explorer
          
          Write-Output "Taskbar set to auto-hide"
        } else {
          Write-Output "Registry path not found"
        }
      `;

      const { stdout } = await execAsync(
        `powershell -NoProfile -ExecutionPolicy Bypass -Command "${psScript.replace(/"/g, '\\"')}"`,
        { timeout: 10000 }
      );

      console.log('[TaskbarHider] Registry method:', stdout.trim());
      return { success: true, message: 'Taskbar hidden via registry' };
    } catch (error) {
      console.error('[TaskbarHider] Registry method failed:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get current taskbar state
   */
  isHidden() {
    return this.isTaskbarHidden;
  }
}

module.exports = new TaskbarHider();
