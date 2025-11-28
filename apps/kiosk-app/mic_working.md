# 🎤 How Voice Input (STT) Works - Beginner's Guide

## What is STT?

**STT** = **Speech-to-Text**

It converts your voice into written text. When you speak into the microphone, it types what you said into the input field automatically.

---

## How It Works in Your Kiosk App

### 1. **User Clicks Microphone Icon** 🎤
- Every input field (Name, Mobile, Address, etc.) has a microphone icon
- User clicks the mic icon next to any field

### 2. **Microphone Starts Listening** 👂
- The mic icon starts pulsing (animated)
- The app connects to Reverie's servers via the internet
- User's selected language is automatically detected (Tamil, English, Hindi, etc.)

### 3. **User Speaks** 🗣️
- User speaks in their selected language
- As they speak, text appears in real-time (partial results)
- Example: User speaks "முகமது இர்ஃபான்" in Tamil

### 4. **User Stops Speaking** ⏸️
- After 1 second of silence, the system knows you're done
- Final transcription appears in the input field
- Mic icon stops pulsing automatically

### 5. **Done!** ✅
- Text is now in the input field
- User can edit it if needed or move to the next field

---

## Technical Flow (Simple Version)

```
User clicks mic 
    ↓
App asks: "What language?" (checks App.lang)
    ↓
Connects to Reverie servers via internet
    ↓
Microphone captures audio
    ↓
Audio sent to Reverie servers (streaming)
    ↓
Reverie converts speech → text
    ↓
Text sent back to app
    ↓
Text appears in input field
    ↓
Done!
```

---

## Files Involved

### 1. **`public/index.html`**
- Loads the Reverie SDK from CDN
- Loads `stt-service.js`

```html
<!-- Reverie STT SDK from internet -->
<script src="https://cdn.jsdelivr.net/npm/reverie-stt-sdk/dist/bundle.js"></script>

<!-- Our custom service -->
<script src="stt-service.js" defer></script>
```

### 2. **`public/stt-service.js`**
- Main file that handles everything
- Contains your API credentials
- Connects to Reverie servers
- Handles mic button clicks
- Fills input fields with transcribed text

**Key Parts:**
```javascript
// Your credentials
apiKey: "04b35a7174cee76a1ca5659768b488f79b0d354d"
appId: "com.kumarikavalan_kkpolice"

// Language mapping
english → "en"
tamil → "ta"
malayalam → "ml"
kannada → "kn"
telugu → "te"
hindi → "hi"
```

### 3. **Reverie SDK (from CDN)**
- Loaded from internet: `cdn.jsdelivr.net`
- Creates `window.stt_stream` object
- Handles actual speech recognition
- Connects to Reverie's servers

---

## Does It Work in Electron EXE?

### ✅ **YES, it works perfectly in Electron EXE!**

**Why it works:**
1. Electron apps can access the internet (just like Chrome)
2. The CDN script loads from the internet
3. Microphone permissions work in Electron
4. WebSocket connections work in Electron

**Requirements:**
- ✅ Internet connection (required)
- ✅ Microphone access (user must grant permission)
- ✅ No firewall blocking `revapi.reverieinc.com`

**When you build the EXE:**
- The HTML, CSS, and JS files are bundled
- The Reverie SDK loads from CDN (internet) at runtime
- Everything works the same as in development

---

## API Usage & Limits

### 🆓 **Free Trial: 5 Hours**

You mentioned using "free for 5 hours". Here's what that means:

#### **What is counted?**
- **Audio processing time** (not wall-clock time)
- If a user speaks for 10 seconds, that's 10 seconds of usage
- Multiple users can use it simultaneously

#### **Example:**
- 5 hours = 300 minutes = 18,000 seconds of speech
- If average speech per form is 30 seconds:
  - You can process ~600 forms
- If average speech is 1 minute:
  - You can process ~300 forms

### ⚠️ **What Happens When Free Trial Ends?**

**Option 1: API Stops Working**
- When you exceed 5 hours, the API will return errors
- Mic icons will still appear but won't work
- Users will see no transcription
- Console will show error messages

**Option 2: You Need to Purchase Credits**
- Contact Reverie to purchase more hours
- They'll add credits to your account
- Service resumes automatically

### 💰 **Pricing (Approximate)**
Contact Reverie for exact pricing:
- Website: https://reverieinc.com
- Email: support@reverieinc.com

**Typical pricing structure:**
- Pay-per-use: ₹X per hour of audio
- Monthly subscription: ₹X for Y hours/month
- Enterprise: Custom pricing

---

## How to Check Usage

### **Method 1: Reverie Dashboard**
1. Log in to Reverie's portal (if they provide one)
2. Check your API usage statistics
3. See remaining credits

### **Method 2: Contact Reverie**
- Email them with your API Key
- Ask for current usage report

### **Method 3: Monitor Console Logs**
When API limit is reached, you'll see errors like:
```
Error: API quota exceeded
Error: Insufficient credits
```

---

## What to Do Before Inauguration

### ✅ **Checklist:**

1. **Verify API Credits**
   - Contact Reverie: "How many hours do I have left?"
   - If low, purchase more credits NOW

2. **Test Internet Connection**
   - Ensure kiosk has stable internet
   - Test: Can you access `https://revapi.reverieinc.com`?

3. **Test Microphone**
   - Ensure mic is working
   - Grant microphone permissions in Electron

4. **Test All Languages**
   - Tamil ✓
   - English ✓
   - Malayalam ✓
   - Kannada ✓
   - Telugu ✓
   - Hindi ✓

5. **Backup Plan**
   - If STT fails, users can still type manually
   - On-screen keyboard (OSK) still works

---

## Troubleshooting

### **Problem: Mic icon doesn't work**

**Check:**
1. Internet connected? (ping revapi.reverieinc.com)
2. Console shows errors? (F12 → Console)
3. API credits remaining?
4. Microphone permission granted?

**Console should show:**
```
STT Service: Ready - window.stt_stream loaded from CDN
```

### **Problem: Wrong language transcription**

**Fix:**
- Check `App.lang` is set correctly
- Verify language mapping in `stt-service.js`

### **Problem: "API quota exceeded"**

**Fix:**
- Purchase more credits from Reverie
- Contact: support@reverieinc.com

---

## For Developers

### **How to Change API Credentials**

Edit `public/stt-service.js`:
```javascript
this.apiKey = "YOUR_NEW_API_KEY";
this.appId = "YOUR_NEW_APP_ID";
```

### **How to Add More Languages**

Edit `stt-service.js`:
```javascript
this.langMap = {
  english: "en",
  tamil: "ta",
  // Add new language:
  bengali: "bn",
  gujarati: "gu"
};
```

### **How to Change Silence Detection**

In `stt-service.js`, find:
```javascript
silence: 1,  // Change to 2 for 2 seconds
```

---

## Summary

✅ **Works in Electron EXE** - Yes, perfectly!  
✅ **Requires Internet** - Yes, to connect to Reverie  
✅ **Free Trial** - 5 hours of audio processing  
⚠️ **After Trial** - Purchase credits or API stops  
💡 **Backup** - Users can still type manually  

**For Inauguration:**
1. Verify you have enough API credits
2. Test internet connection
3. Test all 6 languages
4. Have Reverie support contact ready

---

## Contact Information

**Reverie Support:**
- Website: https://reverieinc.com
- Email: support@reverieinc.com
- Phone: (Check their website)

**Your API Details:**
- API Key: `04b35a7174cee76a1ca5659768b488f79b0d354d`
- App ID: `com.kumarikavalan_kkpolice`

---

**Good luck with the inauguration! 🎉**
