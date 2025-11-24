# 📊 System Architecture Diagram

## Complete MSG91 Emergency Calling System

```
┌─────────────────────────────────────────────────────────────────────┐
│                        KUMARI KAVALAN KIOSK                         │
│                     (Electron Fullscreen App)                       │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ User clicks "Emergency Call"
                                  │ Fills form with phone number
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      KIOSK UI (index.html)                          │
│  ┌──────────────────────────────────────────────────────────┐      │
│  │  Emergency Call Form                                     │      │
│  │  • Your Name: [____________]                             │      │
│  │  • Your Mobile: [__________]                             │      │
│  │  • Person to Call: [________]                            │      │
│  │  • Their Mobile: [__________]                            │      │
│  │  • Reason: [_________________]                           │      │
│  │                                                           │      │
│  │  [Request Call Button]                                   │      │
│  │                                                           │      │
│  │  Call Status: [Initiating call... 🔄]                   │      │
│  └──────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Form submit triggers
                                  │ emergency-caller.js
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│               FRONTEND MODULE (emergency-caller.js)                 │
│                                                                     │
│  • Validates phone number format                                   │
│  • Checks rate limiting (1 call/session/minute)                    │
│  • Shows status: Dialing → Connected → Failed                      │
│  • Handles errors gracefully                                       │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ HTTP POST Request
                                  │ fetch('http://localhost:3000/call-parent')
                                  │ { phoneNumber, callerName, reason }
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                   BACKEND SERVER (server.js)                        │
│                   Running on localhost:3000                         │
│                                                                     │
│  Endpoints:                                                         │
│  ┌──────────────────────────────────────────────────────────┐     │
│  │  GET /health                                              │     │
│  │  • Returns server status                                  │     │
│  └──────────────────────────────────────────────────────────┘     │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐     │
│  │  POST /call-parent                                        │     │
│  │  • Validates Indian phone (10 digits)                     │     │
│  │  • Applies rate limiting (1 call/min/IP)                  │     │
│  │  • Makes axios POST to MSG91 API                          │     │
│  │  • Returns success/error response                         │     │
│  └──────────────────────────────────────────────────────────┘     │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐     │
│  │  POST /call-status (Webhook)                              │     │
│  │  • Receives status from MSG91                             │     │
│  │  • Logs: initiated, answered, completed, failed           │     │
│  └──────────────────────────────────────────────────────────┘     │
│                                                                     │
│  Security:                                                          │
│  • Rate limiting: express-rate-limit                                │
│  • CORS enabled                                                     │
│  • Environment variables for secrets                                │
│  • Phone validation                                                 │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Axios POST with Auth Key
                                  │ https://api.msg91.com/api/v5/voice/call
                                  │ Authorization: Bearer MSG91_AUTH_KEY
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                       MSG91 VOICE API                               │
│                   (Cloud Service - India)                           │
│                                                                     │
│  • Receives call request                                            │
│  • Validates auth key                                               │
│  • Checks account balance                                           │
│  • Loads voice template                                             │
│  • Initiates outbound call                                          │
│  • Returns request_id                                               │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Dials recipient number
                                  │ Plays voice template
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    RECIPIENT PHONE (Mobile)                         │
│                                                                     │
│  Phone Rings 📱                                                     │
│  Recipient answers                                                  │
│  Hears message:                                                     │
│  "Hello, this is an emergency call from Kumari Kavalan              │
│   Police Kiosk. A citizen named [Name] has requested to             │
│   speak with you. Reason: [Reason]. Please hold..."                 │
│                                                                     │
│  [Call connects to kiosk]                                           │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Call status events
                                  │ (initiated, answered, completed)
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          NGROK TUNNEL                               │
│                  (Local Development Only)                           │
│                                                                     │
│  • Exposes localhost:3000 to internet                               │
│  • Provides public HTTPS URL                                        │
│  • Routes MSG91 webhooks to local server                            │
│                                                                     │
│  Example: https://abc123.ngrok.io → localhost:3000                  │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  │ Webhook POST requests
                                  │ POST /call-status
                                  ▼
                           [Back to Backend]
                           Backend logs status
                           Frontend can poll/update


═══════════════════════════════════════════════════════════════════════
                          DATA FLOW EXAMPLE
═══════════════════════════════════════════════════════════════════════

STEP 1: User submits form
───────────────────────────
{
  "callerName": "John Doe",
  "callerMobile": "9876543210",
  "recipientName": "Jane Smith",
  "recipientMobile": "9999888877",
  "reason": "Emergency medical assistance"
}

STEP 2: Frontend → Backend
───────────────────────────
POST http://localhost:3000/call-parent
{
  "phoneNumber": "9999888877",
  "callerName": "John Doe",
  "callerMobile": "9876543210",
  "reason": "Emergency medical assistance"
}

STEP 3: Backend → MSG91
───────────────────────────
POST https://api.msg91.com/api/v5/voice/call
Headers: { "Authorization": "Bearer YOUR_AUTH_KEY" }
Body: {
  "to": "919999888877",
  "from": "your_sender_id",
  "template_id": "your_template_id",
  "variables": {
    "callerName": "John Doe",
    "callerMobile": "9876543210",
    "reason": "Emergency medical assistance"
  }
}

STEP 4: MSG91 → Backend (Webhook)
───────────────────────────
POST https://abc123.ngrok.io/call-status
{
  "request_id": "msg91_xyz123",
  "status": "initiated",
  "to": "9999888877",
  "timestamp": "2025-11-22T10:30:00Z"
}

POST https://abc123.ngrok.io/call-status
{
  "request_id": "msg91_xyz123",
  "status": "answered",
  "duration": 5,
  "to": "9999888877",
  "timestamp": "2025-11-22T10:30:05Z"
}

POST https://abc123.ngrok.io/call-status
{
  "request_id": "msg91_xyz123",
  "status": "completed",
  "duration": 45,
  "to": "9999888877",
  "timestamp": "2025-11-22T10:30:45Z"
}


═══════════════════════════════════════════════════════════════════════
                          SECURITY LAYERS
═══════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 1: Frontend Validation                                        │
│ • Phone number format check (10 digits)                             │
│ • Required fields validation                                        │
│ • Session rate limiting (1 call/minute)                             │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 2: Backend Rate Limiting                                      │
│ • express-rate-limit middleware                                     │
│ • 1 call per minute per IP address                                  │
│ • 429 status code if exceeded                                       │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 3: Backend Validation                                         │
│ • Indian phone number regex /^[0-9]{10}$/                           │
│ • Input sanitization                                                │
│ • Required fields check                                             │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 4: Environment Security                                       │
│ • MSG91_AUTH_KEY in .env (not in code)                              │
│ • .env in .gitignore                                                │
│ • CORS restrictions                                                 │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────┐
│ LAYER 5: MSG91 API Security                                         │
│ • Auth key validation                                               │
│ • Account balance check                                             │
│ • Template approval system                                          │
└─────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                          FILE STRUCTURE
═══════════════════════════════════════════════════════════════════════

kumari-kavalan/
│
├── apps/
│   ├── kiosk-app/
│   │   ├── main.js                     (Electron main process)
│   │   ├── package.json
│   │   └── public/
│   │       ├── index.html              (✨ Modified: Added call status UI)
│   │       ├── script.js               (✨ Modified: MSG91 integration)
│   │       ├── styles.css              (✨ Modified: Call status styles)
│   │       ├── emergency-caller.js     (✨ NEW: Frontend module)
│   │       └── ... (other files)
│   │
│   └── kiosk-backend/
│       ├── server.js                   (✨ NEW: Express + MSG91 API)
│       ├── package.json                (✨ NEW: Dependencies)
│       ├── .env.example                (✨ NEW: Config template)
│       └── .env                        (Created by user)
│
├── MSG91_SETUP_GUIDE.md                (✨ NEW: Complete setup guide)
├── WHAT_YOU_NEED.md                    (✨ NEW: Credential checklist)
├── TESTING_GUIDE.md                    (✨ NEW: Test procedures)
├── QUICK_START.md                      (✨ NEW: Copy-paste commands)
├── IMPLEMENTATION_SUMMARY.md           (✨ NEW: Project summary)
└── ARCHITECTURE.md                     (✨ NEW: This file!)


═══════════════════════════════════════════════════════════════════════
                      DEPLOYMENT SCENARIOS
═══════════════════════════════════════════════════════════════════════

SCENARIO 1: Local Development (Current)
────────────────────────────────────────
• Kiosk: Electron app on local machine
• Backend: localhost:3000
• Webhook: ngrok tunnel (https://abc123.ngrok.io)
• Database: Firebase (cloud)

SCENARIO 2: Production (Single Kiosk)
──────────────────────────────────────
• Kiosk: Electron app on kiosk hardware
• Backend: Same machine, localhost:3000
• Webhook: Not needed (no external access)
• Database: Firebase (cloud)

SCENARIO 3: Production (Multiple Kiosks)
─────────────────────────────────────────
• Kiosks: Multiple Electron apps across locations
• Backend: Cloud server (Railway/Heroku/AWS)
• Webhook: Cloud server public URL
• Database: Firebase (cloud)
• Each kiosk connects to central backend


═══════════════════════════════════════════════════════════════════════
                        MONITORING & LOGS
═══════════════════════════════════════════════════════════════════════

Backend Console Logs:
─────────────────────
✅ Server running on port 3000
✅ MSG91 Integration Active
✅ POST /call-parent - 200 OK - 234ms
✅ Call initiated to 9999888877
✅ MSG91 Response: { request_id: 'xyz', message: 'Call initiated' }
✅ POST /call-status - 200 OK - 5ms
✅ Webhook received: status=answered, duration=5s

Browser Console Logs:
──────────────────────
✅ Emergency caller module loaded
✅ Initiating call to 9999888877
✅ Backend response: success
✅ Call status: connected

MSG91 Dashboard:
────────────────
✅ Voice Logs → Recent Calls
✅ Call Details: Status, Duration, Cost
✅ Webhook Logs → Delivery status


═══════════════════════════════════════════════════════════════════════
                          TECHNOLOGY STACK
═══════════════════════════════════════════════════════════════════════

Frontend:
─────────
• Electron (Desktop app framework)
• HTML5 + CSS3 (UI)
• JavaScript ES6+ (Logic)
• Fetch API (HTTP requests)

Backend:
────────
• Node.js v16+ (Runtime)
• Express.js (Web framework)
• axios (HTTP client for MSG91)
• dotenv (Environment variables)
• express-rate-limit (Rate limiting)
• cors (Cross-origin requests)

External Services:
──────────────────
• MSG91 Voice API (Voice calls)
• Firebase Realtime Database (Data storage)
• ngrok (Local webhook testing)

Development Tools:
──────────────────
• npm (Package manager)
• PowerShell (Command line)
• VS Code (Editor)
• Git (Version control)


═══════════════════════════════════════════════════════════════════════
                          SUCCESS METRICS
═══════════════════════════════════════════════════════════════════════

Call Success Rate:
──────────────────
✅ >95% calls successfully initiated
✅ <2s response time from backend
✅ >90% calls answered by recipients

System Reliability:
───────────────────
✅ 99%+ uptime
✅ Error handling for all scenarios
✅ Graceful degradation if MSG91 down

User Experience:
────────────────
✅ Clear status indicators
✅ Helpful error messages
✅ <5s from button click to call initiation

Security:
─────────
✅ No unauthorized calls
✅ Rate limiting effective
✅ No credential leaks


═══════════════════════════════════════════════════════════════════════
                          COST ANALYSIS
═══════════════════════════════════════════════════════════════════════

MSG91 Costs (Estimated):
────────────────────────
• Voice calls: ₹1-2 per minute
• 1 emergency call (~2 min avg): ₹2-4
• 100 calls per month: ₹200-400
• 1000 calls per month: ₹2000-4000

Infrastructure:
───────────────
• Electron app: Free (runs locally)
• Firebase: Free tier (sufficient for testing)
• Backend hosting (if cloud): ₹0-1000/month
• ngrok: Free tier (testing) or $8/month (production)

Total Monthly Cost (100 calls):
───────────────────────────────
• Development: ₹0 (all free tiers)
• Production (single kiosk): ₹200-400 (just MSG91)
• Production (multiple kiosks): ₹500-2000 (MSG91 + hosting)


═══════════════════════════════════════════════════════════════════════

END OF ARCHITECTURE DOCUMENTATION

For implementation details, see IMPLEMENTATION_SUMMARY.md
For setup instructions, see MSG91_SETUP_GUIDE.md
For testing procedures, see TESTING_GUIDE.md

═══════════════════════════════════════════════════════════════════════
```
