# MSG91 Voice API Integration - Complete Setup Guide

## 🎯 Overview
This guide walks you through integrating MSG91 Voice API with the Kumari Kavalan Kiosk emergency calling system.

---

## 📋 Prerequisites

### What You Need:
1. **MSG91 Account** (Sign up at https://msg91.com)
2. **MSG91 Auth Key** (API credentials)
3. **Node.js** installed (v16+ recommended)
4. **ngrok** for local webhook testing (https://ngrok.com)

---

## 🚀 Step-by-Step Setup

### 1. MSG91 Account Setup

#### A. Create MSG91 Account
1. Visit https://msg91.com/in/signup
2. Sign up with your email and mobile number
3. Verify your account via OTP

#### B. Get Your Auth Key
1. Log in to MSG91 Dashboard: https://control.msg91.com
2. Navigate to **Settings** → **API Keys**
3. Click **Create New API Key**
4. Copy your **Auth Key** (keep it secure!)

#### C. Add Credits
1. Go to **Wallet** → **Add Credits**
2. Add credits for voice calls (₹1-2 per minute typically)
3. Minimum ₹100 recommended for testing

---

### 2. Voice Template Creation

MSG91 requires a voice template for outbound calls.

#### Create Template:
1. Go to **Voice** → **Templates** in MSG91 Dashboard
2. Click **Create New Template**
3. Template Details:
   ```
   Template Name: emergency_call_template
   Language: English (or your preferred language)
   Type: Outbound Call
   ```

4. Template Content (Example):
   ```
   Hello, this is an emergency call from Kumari Kavalan Police Kiosk.
   A citizen named {{callerName}} with mobile {{callerMobile}} has requested to speak with you.
   Reason: {{reason}}
   Please hold the line to be connected.
   ```

5. Use these placeholders:
   - `{{callerName}}` - Caller's name
   - `{{callerMobile}}` - Caller's phone number
   - `{{reason}}` - Reason for call

6. **Submit for Approval** (may take 1-2 hours)

---

### 3. Backend Configuration

#### A. Install Dependencies
```powershell
cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-backend"
npm install
```

#### B. Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```

2. Edit `.env` file:
   ```env
   MSG91_AUTH_KEY=your_actual_auth_key_here
   MSG91_VOICE_URL=https://api.msg91.com/api/v5/voice/call
   PORT=3000
   RATE_LIMIT_MAX=1
   RATE_LIMIT_WINDOW_MS=60000
   NODE_ENV=development
   ```

3. **IMPORTANT**: Replace `your_actual_auth_key_here` with your real MSG91 Auth Key

#### C. Start Backend Server
```powershell
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:3000`

---

### 4. Webhook Setup with ngrok

MSG91 sends call status updates via webhooks. For local testing, use ngrok.

#### A. Install ngrok
1. Download from https://ngrok.com/download
2. Extract and place in your PATH, or run from download location

#### B. Start ngrok Tunnel
```powershell
ngrok http 3000
```

You'll see output like:
```
Forwarding    https://abc123.ngrok.io -> http://localhost:3000
```

Copy the `https://abc123.ngrok.io` URL (your webhook URL)

#### C. Configure MSG91 Webhook
1. Go to MSG91 Dashboard → **Voice** → **Settings**
2. Find **Webhook URL** field
3. Enter: `https://abc123.ngrok.io/call-status`
4. Select events to receive:
   - Call Initiated
   - Call Answered
   - Call Completed
   - Call Failed
5. Save settings

**Note**: ngrok URLs change on restart. Update webhook URL after each ngrok restart in production, use a permanent domain.

---

### 5. Testing the System

#### A. Start All Components
1. **Backend Server**:
   ```powershell
   cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-backend"
   npm run dev
   ```

2. **ngrok** (separate terminal):
   ```powershell
   ngrok http 3000
   ```

3. **Electron Kiosk App**:
   ```powershell
   cd "d:\kk kiosk\kumari-kavalan\apps\kiosk-app"
   npm start
   ```

#### B. Test Emergency Call
1. Open kiosk app (should be fullscreen)
2. Select language
3. Click **Emergency Call** button
4. Fill in form:
   - Your Name: Test User
   - Your Mobile: 9999999999
   - Person to Call: Recipient Name
   - Their Mobile: **Valid 10-digit Indian number**
   - Reason: Test emergency call
5. Click **Request Call**
6. Watch for status: "Initiating call..." → "Call connected!"

#### C. Verify Backend Logs
Check terminal running `npm run dev`:
```
POST /call-parent 200 - Response time: 234ms
Call initiated to 9999999999
MSG91 Response: { request_id: 'xyz123', message: 'Call initiated' }
```

#### D. Check MSG91 Dashboard
1. Go to **Reports** → **Voice Logs**
2. You should see your call entry with status

---

## 🔧 API Endpoints

### POST `/call-parent`
Initiates outbound call via MSG91.

**Request:**
```json
{
  "phoneNumber": "9999999999",
  "callerName": "John Doe",
  "callerMobile": "8888888888",
  "reason": "Emergency assistance needed"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Call initiated successfully",
  "data": {
    "request_id": "msg91_request_id",
    "message": "Call initiated"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid phone number format"
}
```

### POST `/call-status`
Webhook endpoint for MSG91 status updates.

**MSG91 sends:**
```json
{
  "request_id": "xyz123",
  "status": "answered",
  "duration": 45,
  "to": "9999999999",
  "timestamp": "2025-11-22T10:30:00Z"
}
```

---

## 🔒 Security Best Practices

### 1. Environment Variables
- **NEVER** commit `.env` file to git
- Use `.env.example` as template only
- Rotate Auth Keys periodically

### 2. Rate Limiting
- Default: 1 call per minute per IP
- Prevents abuse of calling system
- Adjust in `.env` if needed

### 3. Phone Number Validation
- Backend validates Indian format (10 digits)
- Rejects invalid numbers before API call
- Saves MSG91 credits

### 4. CORS Configuration
- Backend only accepts requests from kiosk app
- Update CORS settings for production domain

---

## 📊 MSG91 Pricing (India)

| Service | Rate (approx.) |
|---------|----------------|
| Voice Call | ₹1-2 per minute |
| Setup Fee | ₹0 |
| Monthly Fee | ₹0 |

*Prices vary by plan. Check MSG91 pricing page for current rates.*

---

## 🐛 Troubleshooting

### Issue: "Call failed: Authentication failed"
**Solution:**
- Verify `MSG91_AUTH_KEY` in `.env` is correct
- Check if Auth Key is active in MSG91 dashboard
- Ensure no extra spaces in `.env` file

### Issue: "Template not found"
**Solution:**
- Wait for template approval (1-2 hours)
- Check template status in MSG91 dashboard
- Use exact template name in API call

### Issue: "Insufficient balance"
**Solution:**
- Add credits to MSG91 wallet
- Check balance: Dashboard → Wallet

### Issue: "Webhook not receiving updates"
**Solution:**
- Verify ngrok is running
- Check ngrok URL matches webhook URL in MSG91
- Ensure `/call-status` endpoint is accessible
- Check backend logs for incoming requests

### Issue: "Rate limit exceeded"
**Solution:**
- Wait 60 seconds before next call
- Adjust `RATE_LIMIT_WINDOW_MS` in `.env` for testing
- Reset to secure limits for production

### Issue: "Invalid phone number"
**Solution:**
- Ensure 10-digit format (no +91 prefix)
- Use valid Indian mobile numbers only
- Test with different numbers

---

## 🎓 Understanding the Flow

```
┌─────────────┐
│ Kiosk UI    │ User fills form and clicks "Request Call"
│ (Electron)  │
└──────┬──────┘
       │ 1. AJAX POST
       ▼
┌─────────────┐
│ emergency-  │ Validates input, shows status
│ caller.js   │
└──────┬──────┘
       │ 2. Fetch to localhost:3000/call-parent
       ▼
┌─────────────┐
│ Backend     │ Validates phone, applies rate limit
│ server.js   │
└──────┬──────┘
       │ 3. Axios POST to MSG91 API
       ▼
┌─────────────┐
│ MSG91 API   │ Initiates voice call
└──────┬──────┘
       │ 4. Calls recipient
       ▼
┌─────────────┐
│ Recipient   │ Receives call, hears template message
│ Phone       │
└─────────────┘
       │
       │ 5. Status webhooks
       ▼
┌─────────────┐
│ /call-status│ Backend receives updates
│ (Webhook)   │ (answered, completed, failed)
└─────────────┘
```

---

## 📝 Important Notes

1. **Testing vs Production**:
   - Use ngrok for local testing
   - Deploy backend to cloud (Heroku, AWS, etc.) for production
   - Update webhook URL to production domain

2. **Template Approval**:
   - Templates need MSG91 approval
   - Plan ahead (1-2 hour wait)
   - Keep templates generic for flexibility

3. **Call Recording**:
   - MSG91 supports call recording
   - Enable in Voice settings if needed
   - Additional charges may apply

4. **Multi-language Support**:
   - Create templates in multiple languages
   - Pass language parameter from kiosk
   - Use appropriate template based on user's selected language

---

## 🌐 Production Deployment

### Backend Deployment (Example: Railway.app)
1. Create account at https://railway.app
2. Connect GitHub repository
3. Set environment variables in Railway dashboard
4. Deploy backend
5. Note production URL (e.g., `https://your-app.railway.app`)

### Update Kiosk App
In `emergency-caller.js`, change:
```javascript
const BACKEND_URL = 'https://your-app.railway.app';
```

### Update MSG91 Webhook
Change webhook URL to:
```
https://your-app.railway.app/call-status
```

---

## 📞 Support

- **MSG91 Support**: support@msg91.com
- **MSG91 Docs**: https://docs.msg91.com/voice
- **Kiosk App Issues**: Check repository issues

---

## ✅ Checklist

Before going live, ensure:
- [ ] MSG91 account created and verified
- [ ] Auth Key obtained and configured
- [ ] Credits added to wallet
- [ ] Voice template created and approved
- [ ] Backend `.env` configured correctly
- [ ] Backend server running without errors
- [ ] ngrok tunnel active (testing) or production URL set
- [ ] Webhook URL configured in MSG91
- [ ] Test call completed successfully
- [ ] Rate limiting tested and verified
- [ ] Kiosk app displays call status correctly
- [ ] Error handling tested (invalid numbers, failed calls)
- [ ] Backend logs monitoring setup

---

## 🎉 You're Ready!

Your MSG91-integrated emergency calling system is now operational. Users can make emergency calls directly from the kiosk, and you'll have full visibility into call status and logs.

**Remember**: Always test thoroughly before deploying to production kiosks!
