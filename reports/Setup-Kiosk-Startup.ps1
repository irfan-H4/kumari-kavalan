# Setup Kiosk Startup Script
# Run this script to add your Kiosk App to Windows Startup

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Kumari Kavalan - Auto-Start Setup" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# 1. Get the Startup Folder Path
$startupPath = [Environment]::GetFolderPath("Startup")
Write-Host "Startup Folder: $startupPath" -ForegroundColor Gray

# 2. Ask for EXE Path
$defaultPath = "I:\Kumari-Kavalan-Build\Kumari Kavalan-v1.0.0.exe"
Write-Host "Enter the full path to your Kiosk EXE file:" -ForegroundColor Yellow
Write-Host "(Press Enter to use default: $defaultPath)" -ForegroundColor Gray
$exePath = Read-Host "Path"

if ([string]::IsNullOrWhiteSpace($exePath)) {
    $exePath = $defaultPath
}

# Remove quotes if user added them
$exePath = $exePath.Trim('"')

# 3. Verify EXE exists
if (-not (Test-Path $exePath)) {
    Write-Host "❌ Error: File not found at: $exePath" -ForegroundColor Red
    Write-Host "Please check the path and try again."
    Start-Sleep -Seconds 5
    exit
}

# 4. Create Shortcut
$shortcutPath = "$startupPath\Kumari Kavalan Kiosk.lnk"
$wshShell = New-Object -ComObject WScript.Shell
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $exePath
$shortcut.WorkingDirectory = [System.IO.Path]::GetDirectoryName($exePath)
$shortcut.Description = "Kumari Kavalan Kiosk App"
$shortcut.Save()

Write-Host "✅ Shortcut created successfully!" -ForegroundColor Green

# 5. Configure 'Run as Administrator' (Registry Hack for Shortcut)
# Shortcuts don't have a direct property for this in COM, so we edit the byte stream
try {
    $bytes = [System.IO.File]::ReadAllBytes($shortcutPath)
    $bytes[0x15] = $bytes[0x15] -bor 0x20 # Set the 'RunAsAdmin' bit
    [System.IO.File]::WriteAllBytes($shortcutPath, $bytes)
    Write-Host "✅ Configured to run as Administrator." -ForegroundColor Green
} catch {
    Write-Host "⚠️ Could not set 'Run as Administrator' automatically." -ForegroundColor Yellow
    Write-Host "Please right-click the shortcut in '$startupPath', go to Properties > Compatibility, and check 'Run this program as an administrator'."
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "The app will now start automatically when you log in."
Write-Host ""
Write-Host "IMPORTANT: Make sure you have enabled Windows Auto-Login!"
Write-Host "See AUTO_START_GUIDE.md for instructions."
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
