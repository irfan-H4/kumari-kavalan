# 📋 WHAT YOU NEED TO PROVIDE - Quick Reference

This document lists all the information and credentials you need to provide to make the MSG91 emergency calling system work.

---

## 🔑 Required Credentials

### 1. MSG91 Auth Key
**What it is**: Your API authentication key from MSG91  
**Where to get it**:
1. Sign up at https://msg91.com
2. Go to Dashboard → Settings → API Keys
3. Create new API key or copy existing one

**Where to paste it**:
- File: `apps/kiosk-backend/.env`
- Line: `MSG91_AUTH_KEY=paste_your_key_here`

**Example**:
```env
MSG91_AUTH_KEY=323456789012345678901234567890AB
```

---

### 2. Webhook URL (for testing)
**What it is**: Public URL where MSG91 sends call status updates  
**Where to get it**:
1. Install ngrok: https://ngrok.com/download
2. Run: `ngrok http 3000`
3. Copy the `https://` URL shown (e.g., `https://abc123.ngrok.io`)

**Where to paste it**:
- MSG91 Dashboard → Voice → Settings → Webhook URL
- Paste: `https://your-ngrok-url.ngrok.io/call-status`

**Important**: ngrok URLs change each time you restart ngrok. You'll need to update the webhook URL in MSG91 dashboard after each restart.

---

## 💰 Account Setup

### MSG91 Account Requirements
- [ ] Email address for signup
- [ ] Phone number for verification
- [ ] Payment method (for adding credits)
- [ ] Minimum ₹100 credits (for testing calls)

### Pricing Info
- Voice calls: ~₹1-2 per minute
- No setup fee
- No monthly subscription
- Pay-as-you-go model

---

## 📝 Voice Template

You need to create a voice template in MSG91 dashboard.

### Template Details
**Name**: `emergency_call_template` (or your choice)  
**Type**: Outbound Voice Call  
**Language**: English (or your preferred language)

### Template Content (Example)
```
Hello, this is an emergency call from Kumari Kavalan Police Kiosk.
A citizen named {{callerName}} with mobile number {{callerMobile}} has requested to speak with you.
Reason: {{reason}}.
Please hold the line to be connected.
```

### Placeholders to Use
- `{{callerName}}` - Name of person making the request
- `{{callerMobile}}` - Phone number of person at kiosk
- `{{reason}}` - Reason for calling

**Important**: Submit template for approval (takes 1-2 hours)

---

## 🖥️ System Requirements

### On Your Computer
- [ ] Node.js v16 or higher installed
- [ ] Internet connection
- [ ] Windows PowerShell (already have)

### Backend Server
- [ ] Port 3000 available (not used by other apps)
- [ ] Firewall allows localhost connections

---

## 🎯 Setup Commands

### 1. Install Backend Dependencies
```powershell
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-backend"
npm install
```

### 2. Configure Environment
```powershell
# Copy example file
Copy-Item .env.example .env

# Then edit .env and paste your MSG91_AUTH_KEY
```

### 3. Start Backend Server
```powershell
# Development (auto-reload)
npm run dev

# Production
npm start
```

### 4. Start ngrok (separate terminal)
```powershell
ngrok http 3000
```

### 5. Start Kiosk App
```powershell
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-app"
npm start
```

---

## ✅ Verification Checklist

Before testing, confirm:
- [ ] MSG91 account created
- [ ] Auth key copied to `.env` file
- [ ] Credits added to MSG91 wallet (min ₹100)
- [ ] Voice template created and approved
- [ ] Backend server running (`npm run dev`)
- [ ] ngrok tunnel active
- [ ] Webhook URL set in MSG91 dashboard
- [ ] Kiosk app running

---

## 🧪 Test Call

### Test Data
Use these values for your first test:
- **Your Name**: Test User
- **Your Mobile**: 9999999999 (dummy for testing)
- **Person to Call**: Your Name
- **Their Mobile**: **YOUR ACTUAL PHONE NUMBER** (10 digits, no +91)
- **Reason**: Test emergency call from kiosk

### Expected Result
1. Form shows "Initiating call..."
2. Your phone rings within 10-30 seconds
3. You hear the template message
4. Status changes to "Call connected!"
5. Backend logs show success

---

## ❓ Common Questions

### Q: Do I need a verified phone number in MSG91?
**A**: Yes, verify your signup phone number via OTP during registration.

### Q: Can I use fake numbers for testing?
**A**: For recipient number, use a real number you own. MSG91 will actually call it.

### Q: How long does template approval take?
**A**: Usually 1-2 hours during business hours, may take longer on weekends.

### Q: What if I don't have ₹100 to add?
**A**: MSG91 sometimes offers free trial credits. Check their promotions page.

### Q: Can I test without ngrok?
**A**: Yes, but you won't receive webhook updates. Calls will still work.

### Q: What happens if credits run out?
**A**: Calls will fail with "insufficient balance" error. Add more credits.

---

## 📞 Support Contacts

### MSG91 Support
- Email: support@msg91.com
- Chat: Available on MSG91 dashboard
- Docs: https://docs.msg91.com/voice

### Technical Issues
- Check backend logs for errors
- Verify `.env` configuration
- Test with `curl` or Postman first

---

## 🚀 Quick Start Summary

1. **Sign up** at https://msg91.com
2. **Get Auth Key** from dashboard
3. **Add credits** (₹100 minimum)
4. **Create template** and wait for approval
5. **Paste Auth Key** in `apps/kiosk-backend/.env`
6. **Install** dependencies: `npm install`
7. **Start** backend: `npm run dev`
8. **Start** ngrok: `ngrok http 3000`
9. **Set webhook** URL in MSG91 dashboard
10. **Test** from kiosk app!

---

## 📁 Files You Modified

These files were updated with MSG91 integration:
- ✅ `apps/kiosk-backend/server.js` - Voice API endpoints
- ✅ `apps/kiosk-backend/package.json` - Dependencies
- ✅ `apps/kiosk-backend/.env.example` - Environment template
- ✅ `apps/kiosk-app/public/emergency-caller.js` - Frontend module
- ✅ `apps/kiosk-app/public/script.js` - Call integration
- ✅ `apps/kiosk-app/public/index.html` - Status display
- ✅ `apps/kiosk-app/public/styles.css` - Call status styles

**No other files were modified** - your existing kiosk functionality remains intact!

---

## 💡 Pro Tips

1. **Keep ngrok running**: Don't close the ngrok terminal during testing
2. **Monitor logs**: Watch backend terminal for real-time call status
3. **Test incrementally**: Verify each step before proceeding
4. **Save Auth Key**: Store it securely, you'll need it again
5. **Screenshot errors**: If issues occur, screenshot helps support

---

## 🎉 That's It!

You now have everything you need to set up the MSG91 emergency calling system.

**Next Step**: Follow the detailed setup guide in `MSG91_SETUP_GUIDE.md`

Good luck! 🚀
