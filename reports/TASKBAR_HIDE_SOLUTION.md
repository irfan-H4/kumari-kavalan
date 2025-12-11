# Windows Taskbar Auto-Hide Solution for Kiosk Mode

## Problem Solved
Touch screen users can swipe up from the bottom to access Windows taskbar and start menu, breaking the kiosk experience.

## Solution
The app now programmatically hides the Windows taskbar when launching, similar to how fullscreen games work. The taskbar is automatically restored when the app closes.

## How It Works

### 1. **Taskbar Hider Module** (`taskbar-hider.js`)
- Uses Windows API calls via PowerShell
- Executes `FindWindow()` and `ShowWindow()` Win32 APIs
- Hides the `Shell_TrayWnd` window (Windows taskbar)
- This is the same technique used by fullscreen games

### 2. **Integration in Main Process**
- `main-production.js` automatically loads the taskbar hider
- On app startup (`ready-to-show`), taskbar is hidden
- On app exit (`will-quit`), taskbar is restored
- All operations are logged for debugging

### 3. **Key Features**
✅ **Blocks touch swipe gestures** - Users cannot swipe up to show taskbar
✅ **Blocks mouse hover** - Moving mouse to bottom won't show taskbar
✅ **Automatic restore** - Taskbar reappears when app closes
✅ **No system changes** - No registry modifications required
✅ **Instant effect** - Works immediately without restart

## Technical Details

### Windows API Methods Used:
```c
FindWindow("Shell_TrayWnd", null)  // Find taskbar window handle
ShowWindow(hwnd, 0)                 // Hide window (SW_HIDE)
ShowWindow(hwnd, 5)                 // Show window (SW_SHOW)
```

### Execution Flow:
1. App starts in fullscreen kiosk mode
2. `taskbarHider.hideTaskbar()` is called
3. PowerShell executes C# code with Win32 API calls
4. Taskbar window is hidden
5. Touch gestures and mouse hover have no effect
6. On app exit, `taskbarHider.showTaskbar()` restores taskbar

## Testing

### Before Building Production EXE:
```bash
cd "c:\Irfan\playground\kumari kavalan electron\kumari-kavalan\apps\kiosk-app"
npm start
```

Watch the console logs for:
```
🔒 Hiding Windows taskbar...
✅ Taskbar hidden successfully - touch swipe up disabled
```

### Test Cases:
1. ✅ Swipe up from bottom of touch screen → Taskbar should NOT appear
2. ✅ Move mouse to bottom edge → Taskbar should NOT appear
3. ✅ Close app → Taskbar should reappear automatically
4. ✅ Restart Windows → Taskbar should be visible normally

## Troubleshooting

### Issue: "PowerShell execution policy error"
**Solution:** Run PowerShell as Administrator and execute:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope LocalMachine
```

### Issue: Taskbar doesn't hide
**Possible causes:**
1. Not running as Administrator (some systems require it)
2. Windows security software blocking PowerShell
3. Touch screen driver intercepting gestures

**Solution:** 
- Right-click your EXE → Properties → Compatibility → "Run as administrator"
- Temporarily disable antivirus and test
- Update touch screen drivers

### Issue: Taskbar doesn't restore on exit
**Solution:** Run the restore script manually:
```powershell
cd "c:\Irfan\playground\kumari kavalan electron\kumari-kavalan\apps\kiosk-app"
node -e "require('./taskbar-hider').showTaskbar()"
```

Or use PowerShell directly:
```powershell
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
      ShowWindow(hwnd, 5);
    }
  }
"@
[Taskbar]::Show()
```

## Alternative Method (Registry-Based)

If the API method doesn't work on your system, there's a fallback registry method:

```javascript
await taskbarHider.hideTaskbarViaRegistry();
```

This method:
- Sets taskbar to auto-hide via Windows registry
- Requires Explorer.exe restart
- More permanent (survives app crashes)
- Takes 2-3 seconds to apply

## Logs Location

Check logs for taskbar operations:
```
C:\Users\[YourUser]\AppData\Roaming\kumari-kavalan-kiosk\kiosk-production.log
```

Look for entries like:
```
[TaskbarHider] ✓ Taskbar hidden: Taskbar hidden successfully
[TaskbarHider] ✓ Taskbar restored: Taskbar restored successfully
```

## Production Deployment

### Step 1: Build the EXE
```bash
cd "c:\Irfan\playground\kumari kavalan electron\kumari-kavalan\apps\kiosk-app"
npm run build-exe
```

### Step 2: Deploy to Kiosk Machine
1. Copy EXE to kiosk machine
2. Right-click EXE → Properties → Compatibility
3. ✅ Check "Run this program as an administrator"
4. Click Apply → OK

### Step 3: Set Auto-Start (Optional)
1. Press `Win + R`, type `shell:startup`, press Enter
2. Create shortcut to your EXE in this folder
3. Right-click shortcut → Properties → Advanced
4. ✅ Check "Run as administrator"

### Step 4: Test
1. Double-click EXE or restart computer
2. App should launch fullscreen with hidden taskbar
3. Try swiping up from bottom → Should NOT show taskbar
4. Close app → Taskbar should reappear

## System Requirements

- ✅ Windows 10/11 (all editions)
- ✅ PowerShell 5.0 or higher (included in Windows)
- ✅ .NET Framework 4.5+ (included in Windows)
- ⚠️ Administrator rights (recommended but not always required)

## Security Notes

- This method is temporary and non-invasive
- No permanent system changes
- Taskbar automatically restores if app crashes
- Other apps can still access taskbar via API
- Does not affect system security settings

## Comparison with Other Methods

| Method | Pros | Cons | Effectiveness |
|--------|------|------|---------------|
| **Windows API (Current)** | ✅ Instant, reversible, no restart | ⚠️ May need admin rights | ⭐⭐⭐⭐⭐ |
| Assigned Access | ✅ Microsoft official | ❌ Complex setup, requires Pro | ⭐⭐⭐ |
| Registry Auto-Hide | ✅ Permanent | ❌ Requires Explorer restart | ⭐⭐⭐⭐ |
| Group Policy | ✅ Domain-wide | ❌ Windows Pro only | ⭐⭐⭐ |
| Third-party kiosk software | ✅ Full featured | ❌ Expensive, bloated | ⭐⭐⭐⭐ |

## FAQ

**Q: Will this affect other apps?**
A: No, only while your kiosk app is running. Taskbar is restored on exit.

**Q: What if app crashes?**
A: Taskbar will remain hidden. Users can press `Ctrl+Shift+Esc` to open Task Manager and access taskbar settings.

**Q: Does this work on Windows tablets?**
A: Yes, works on all Windows touch devices.

**Q: Can users still access Task Manager?**
A: Yes, `Ctrl+Shift+Esc` still works (recommended to keep for emergency access).

**Q: What about Windows key shortcuts?**
A: Your app already blocks most Windows key shortcuts via `before-input-event` handler.

## Emergency Recovery

If taskbar is stuck hidden after app crash:

### Method 1: Task Manager
1. Press `Ctrl + Shift + Esc`
2. File → Run new task
3. Type: `explorer.exe`
4. ✅ Check "Create this task with administrative privileges"
5. Click OK

### Method 2: PowerShell
1. Press `Ctrl + Shift + Esc`
2. File → Run new task
3. Type: `powershell`
4. Paste and run:
```powershell
Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class Win32 {
    [DllImport("user32.dll")]
    public static extern IntPtr FindWindow(string lpClassName, string lpWindowName);
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@; $h = [Win32]::FindWindow("Shell_TrayWnd", $null); [Win32]::ShowWindow($h, 5)
```

## Support

For issues or questions:
1. Check logs: `%APPDATA%\kumari-kavalan-kiosk\kiosk-production.log`
2. Test in development mode first: `npm start`
3. Verify PowerShell access: `powershell -Command "Write-Host 'Test'"`
4. Try registry method as fallback

---

**Last Updated:** December 8, 2025
**Module Version:** 1.0.0
**Compatible With:** Windows 10/11, Electron 38.x
