# 🚀 Quick Start Commands - Copy & Paste

## Step 1: Install Backend Dependencies
```powershell
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-backend"
npm install
```

## Step 2: Setup Environment File
```powershell
# Copy the template
Copy-Item .env.example .env

# Open in notepad to edit
notepad .env
```

**In notepad, replace:**
```
MSG91_AUTH_KEY=your_msg91_auth_key_here
```
With your actual MSG91 Auth Key, then save and close.

## Step 3: Start Backend Server
```powershell
# Make sure you're in the backend directory
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-backend"

# Start in development mode (auto-reload)
npm run dev
```

**Keep this terminal open!** You should see:
```
Server running on port 3000
MSG91 Integration Active
Rate limiting: 1 calls per 60000ms
```

## Step 4: Start ngrok (New Terminal)
Open a **new PowerShell terminal** and run:
```powershell
ngrok http 3000
```

**Keep this terminal open too!** Copy the `https://` URL you see.

Example output:
```
Forwarding    https://abc123.ngrok.io -> http://localhost:3000
```

Copy: `https://abc123.ngrok.io`

## Step 5: Configure MSG91 Webhook
1. Go to: https://control.msg91.com
2. Navigate: **Voice** → **Settings** → **Webhook URL**
3. Paste: `https://your-ngrok-url.ngrok.io/call-status`
   (Replace `your-ngrok-url` with your actual ngrok URL)
4. Click **Save**

## Step 6: Start Kiosk App (New Terminal)
Open a **third PowerShell terminal** and run:
```powershell
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-app"
npm start
```

## Step 7: Test!
1. Kiosk app opens in fullscreen
2. Select any language
3. Click **"Emergency Call"** button
4. Fill the form:
   - **Your Name:** Test User
   - **Your Mobile:** 9999999999
   - **Person to Call:** Your Name
   - **Their Mobile:** YOUR_REAL_10_DIGIT_NUMBER
   - **Reason:** Testing emergency call
5. Click **"Request Call"**
6. Watch status: "Initiating call..." → "Call connected!"
7. Your phone should ring!

---

## ✅ Verification Checklist

Before testing, ensure:
- [ ] Backend terminal shows "Server running on port 3000"
- [ ] ngrok terminal shows forwarding URL
- [ ] MSG91 webhook URL is set
- [ ] MSG91 account has credits (min ₹100)
- [ ] Voice template is approved
- [ ] Kiosk app is running

---

## 🔧 Quick Troubleshooting

### Backend won't start
```powershell
# Check if port 3000 is already in use
Get-NetTCPConnection -LocalPort 3000
```

### Can't install npm packages
```powershell
# Clear npm cache and try again
npm cache clean --force
npm install
```

### Kiosk app won't start
```powershell
# Install kiosk app dependencies first
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-app"
npm install
```

---

## 📝 Testing Commands

### Test backend health:
```powershell
Invoke-WebRequest -Uri http://localhost:3000/health -Method GET
```

### Test call API:
```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{
    phoneNumber = "9999999999"
    callerName = "Test"
    callerMobile = "8888888888"
    reason = "Test call"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body
```

---

## 🛑 Stopping Everything

To stop all services:

1. **Backend**: Press `Ctrl+C` in backend terminal
2. **ngrok**: Press `Ctrl+C` in ngrok terminal  
3. **Kiosk**: Close the Electron window or press `Ctrl+C` in kiosk terminal

---

## 📚 Need Help?

- **Setup Guide**: Read `MSG91_SETUP_GUIDE.md`
- **Testing**: Read `TESTING_GUIDE.md`
- **Credentials**: Read `WHAT_YOU_NEED.md`
- **Summary**: Read `IMPLEMENTATION_SUMMARY.md`

---

## 🎉 Ready!

Copy these commands in order, and you'll have the emergency calling system running in minutes!

**Good luck! 🚀**
