# Kiosk Auto-Start Setup Guide

This guide explains how to make your Kiosk PC automatically log in and start the Kumari Kavalan app when restarted.

## Step 1: Enable Windows Auto-Login

This ensures the PC logs into the user account automatically without asking for a password.

### Method A: Using netplwiz (Recommended)
1. Press `Windows Key + R` on your keyboard.
2. Type `netplwiz` and press Enter.
3. Uncheck the box that says **"Users must enter a user name and password to use this computer"**.
   - *Note: If this checkbox is missing, you may need to disable "Windows Hello" in Settings > Accounts > Sign-in options first.*
4. Click **Apply**.
5. Enter the **username** and **password** of the account you want to auto-login.
6. Click **OK**.

### Method B: Using Registry (Advanced)
If Method A doesn't work, you can use the registry (be careful!):
1. Open Registry Editor (`regedit`).
2. Go to: `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon`
3. Set `AutoAdminLogon` to `1`.
4. Set `DefaultUserName` to your username.
5. Set `DefaultPassword` to your password.

---

## Step 2: Add App to Startup

This ensures the app launches automatically after the user logs in.

### Option 1: Use the Automated Script (Easiest)
1. I have created a script named `Setup-Kiosk-Startup.ps1`.
2. Right-click it and select **"Run with PowerShell"**.
3. It will ask for the path to your Kiosk EXE file.
4. It will automatically create the startup shortcut for you.

### Option 2: Manual Setup
1. Press `Windows Key + R`.
2. Type `shell:startup` and press Enter.
3. This opens the Startup folder.
4. Right-click inside the folder > **New** > **Shortcut**.
5. Browse to your `Kumari Kavalan-v1.0.0.exe` file.
6. Click **Next**, then **Finish**.
7. Right-click the new shortcut > **Properties**.
8. Click **Compatibility** tab.
9. Check **"Run this program as an administrator"**.
10. Click **OK**.

---

## Step 3: Disable Windows Update Restarts (Optional but Recommended)

To prevent the PC from restarting automatically for updates:
1. Open **Settings** > **Update & Security**.
2. Click **Change active hours**.
3. Set it to the hours the kiosk is open (e.g., 8 AM to 8 PM).

---

## ✅ Done!
Now, whenever you restart the PC:
1. Windows will auto-login.
2. The Kumari Kavalan app will launch automatically.
3. The taskbar will be hidden automatically by the app.
