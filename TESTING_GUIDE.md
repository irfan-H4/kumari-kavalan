# 🧪 MSG91 Integration Testing Guide

This guide provides step-by-step testing procedures to verify your MSG91 emergency calling system.

---

## 📋 Pre-Test Checklist

Before testing, ensure:
- [x] Backend server running on `localhost:3000`
- [x] `.env` file configured with valid `MSG91_AUTH_KEY`
- [x] MSG91 account has sufficient credits
- [x] Voice template approved by MSG91
- [x] ngrok tunnel active (optional for full test)

---

## 🧪 Test 1: Backend Health Check

Verify the backend server is running.

### PowerShell Command:
```powershell
Invoke-WebRequest -Uri http://localhost:3000/health -Method GET
```

### Expected Response:
```json
{
  "status": "OK",
  "message": "Kiosk backend server is running",
  "timestamp": "2025-11-22T10:30:00.000Z"
}
```

### ✅ Success Criteria:
- Status Code: 200
- Response contains `"status": "OK"`

---

## 🧪 Test 2: Phone Number Validation

Test that the backend properly validates phone numbers.

### Test 2A: Invalid Phone Number (Too Short)
```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{
    phoneNumber = "12345"
    callerName = "Test User"
    callerMobile = "9999999999"
    reason = "Test"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body
```

**Expected**: Error message about invalid phone number

### Test 2B: Invalid Phone Number (Letters)
```powershell
$body = @{
    phoneNumber = "abcd123456"
    callerName = "Test User"
    callerMobile = "9999999999"
    reason = "Test"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body
```

**Expected**: Error message about invalid phone number format

### ✅ Success Criteria:
- Status Code: 400
- Response contains validation error message

---

## 🧪 Test 3: Rate Limiting

Verify that rate limiting prevents abuse.

### PowerShell Commands:
```powershell
# First call (should succeed or fail based on MSG91)
$headers = @{ "Content-Type" = "application/json" }
$body = @{
    phoneNumber = "9999999999"
    callerName = "Test User"
    callerMobile = "8888888888"
    reason = "First test call"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body

# Immediate second call (should be rate limited)
$body = @{
    phoneNumber = "9999999999"
    callerName = "Test User"
    callerMobile = "8888888888"
    reason = "Second test call"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body
```

### Expected Response (2nd call):
```json
{
  "success": false,
  "message": "Too many requests. Please wait before trying again."
}
```

### ✅ Success Criteria:
- First call: Processes normally
- Second call: Returns 429 status code
- Error message mentions rate limiting

---

## 🧪 Test 4: Successful Call Initiation

**⚠️ WARNING**: This will make an actual call using MSG91 credits!

### Prerequisites:
- Use a **real phone number** you own
- Ensure MSG91 has credits
- Template must be approved

### PowerShell Command:
```powershell
$headers = @{ "Content-Type" = "application/json" }
$body = @{
    phoneNumber = "YOUR_ACTUAL_10_DIGIT_NUMBER"  # Replace with your number
    callerName = "John Doe"
    callerMobile = "9876543210"
    reason = "Testing emergency calling system"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/call-parent -Method POST -Headers $headers -Body $body
```

### Expected Response:
```json
{
  "success": true,
  "message": "Call initiated successfully",
  "data": {
    "request_id": "some_msg91_request_id",
    "message": "Call initiated"
  }
}
```

### What Should Happen:
1. API returns success response immediately
2. Within 10-30 seconds, your phone rings
3. You hear the voice template message
4. Backend logs show successful API call

### ✅ Success Criteria:
- Status Code: 200
- Response contains `"success": true`
- Phone rings within 30 seconds
- Template message plays correctly

---

## 🧪 Test 5: Webhook Reception

Test that the backend receives MSG91 webhook updates.

### Prerequisites:
- ngrok must be running
- Webhook URL configured in MSG91

### Manual Test:
1. Make a call using Test 4
2. Watch backend terminal logs
3. Look for webhook POST requests

### Expected Backend Log Output:
```
POST /call-status 200 - Response time: 5ms
Received call status webhook:
{
  request_id: 'xyz123',
  status: 'initiated',
  to: '9999999999',
  timestamp: '2025-11-22T10:30:00Z'
}
```

Later updates:
```
POST /call-status 200 - Response time: 3ms
Received call status webhook:
{
  request_id: 'xyz123',
  status: 'answered',
  duration: 12,
  to: '9999999999',
  timestamp: '2025-11-22T10:30:12Z'
}
```

### ✅ Success Criteria:
- Backend receives webhook POST requests
- Logs show status updates: initiated → answered → completed
- No errors in webhook processing

---

## 🧪 Test 6: Frontend Integration

Test the complete flow from kiosk UI.

### Steps:
1. Start kiosk app: `npm start` (in kiosk-app directory)
2. Select any language
3. Click "Emergency Call" button
4. Fill in form:
   - **Your Name**: Test User
   - **Your Mobile**: 9999999999
   - **Person to Call**: Your Name
   - **Their Mobile**: YOUR_REAL_NUMBER (10 digits)
   - **Reason**: Testing emergency call
5. Click "Request Call" button

### Expected UI Behavior:
1. Button shows "Processing request..."
2. Status appears: "Initiating call..."
3. Spinner animation displays
4. Status updates to: "Call connected! Please speak now."
5. Success message shows
6. Form resets after 5 seconds

### Expected Backend:
- Backend logs show POST request from frontend
- MSG91 API call logged
- Call status recorded

### ✅ Success Criteria:
- UI shows all status transitions smoothly
- No JavaScript errors in browser console
- Backend processes request correctly
- Phone receives call

---

## 🧪 Test 7: Error Handling

Test various error scenarios.

### Test 7A: Backend Offline
1. Stop backend server
2. Try making call from kiosk UI
3. Observe error handling

**Expected**: 
- Status shows "Call failed: Network error"
- User-friendly error message
- Form doesn't reset (allows retry)

### Test 7B: Invalid MSG91 Auth Key
1. Edit `.env`, set wrong auth key
2. Restart backend
3. Try making call

**Expected**:
- Backend logs show authentication error
- Frontend shows "Call failed" status

### Test 7C: Insufficient MSG91 Credits
1. Ensure MSG91 wallet is empty
2. Try making call

**Expected**:
- Backend logs show "insufficient balance" error
- Frontend shows appropriate error message

### ✅ Success Criteria:
- All errors handled gracefully
- No app crashes
- Clear error messages for users
- Logs provide diagnostic information

---

## 📊 Test Results Template

Use this template to record your test results:

```
Date: _______________
Tester: _____________

Test 1: Backend Health Check
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 2: Phone Validation
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 3: Rate Limiting
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 4: Successful Call
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 5: Webhook Reception
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 6: Frontend Integration
[ ] Pass  [ ] Fail
Notes: ________________________________

Test 7: Error Handling
[ ] Pass  [ ] Fail
Notes: ________________________________

Overall Result: [ ] All Pass  [ ] Some Failures

Action Items:
1. ____________________________________
2. ____________________________________
3. ____________________________________
```

---

## 🔍 Debugging Tips

### Check Backend Logs
Backend logs show detailed information about each request:
```
Server running on port 3000
POST /call-parent - IP: ::1
Validating phone number: 9999999999
Making MSG91 API call...
MSG91 Response: { request_id: 'xyz', message: 'Call initiated' }
```

### Check Browser Console
Open DevTools (F12) in Electron/browser:
- Look for JavaScript errors
- Check Network tab for API requests
- Verify emergency-caller.js is loaded

### Check MSG91 Dashboard
1. Go to Reports → Voice Logs
2. Filter by date/time
3. Check call status
4. View detailed call information

### Common Issues

**"ECONNREFUSED"**:
- Backend not running
- Wrong port number
- Firewall blocking connection

**"Authentication failed"**:
- Invalid MSG91_AUTH_KEY
- Auth key expired
- Key not activated

**"Template not found"**:
- Template not approved yet
- Wrong template name
- Template deleted

**"Rate limit exceeded"**:
- Making too many calls
- Wait 60 seconds between calls
- Expected behavior (security feature)

---

## 🎯 Production Readiness Tests

Before deploying to production:

### Performance Tests
- [ ] Test with 5 concurrent users
- [ ] Verify response times < 2 seconds
- [ ] Check memory usage over 1 hour

### Security Tests
- [ ] Verify rate limiting works
- [ ] Test with SQL injection attempts
- [ ] Ensure .env is not accessible via HTTP

### Reliability Tests
- [ ] Test with intermittent internet
- [ ] Verify auto-reconnect on network restore
- [ ] Test error recovery mechanisms

### User Experience Tests
- [ ] Test with non-technical users
- [ ] Verify all status messages are clear
- [ ] Ensure form validation is helpful

---

## 📞 Support Checklist

If tests fail, gather this information before seeking help:

- [ ] Backend logs (last 50 lines)
- [ ] Frontend console errors
- [ ] MSG91 dashboard call logs
- [ ] Test data used (phone numbers, etc.)
- [ ] Network configuration (firewall, proxy)
- [ ] Node.js version: `node --version`
- [ ] npm version: `npm --version`
- [ ] Operating system version

---

## ✅ Sign-Off

All tests must pass before production deployment:

```
Tested by: _________________
Date: _____________________
Environment: [ ] Development  [ ] Staging  [ ] Production

Critical Tests:
[x] Backend health check passes
[x] Phone validation works
[x] Rate limiting active
[x] Successful call completed
[x] Webhooks received
[x] Frontend integration works
[x] Error handling verified

Approved for production: [ ] Yes  [ ] No

Signature: _________________
```

---

## 🎉 All Tests Passed?

Congratulations! Your MSG91 emergency calling system is fully operational and ready for deployment.

**Next Steps**:
1. Document any customizations
2. Train kiosk operators
3. Monitor first week of production usage
4. Gather user feedback
5. Iterate and improve

---

**Remember**: Test early, test often, test thoroughly! 🧪🚀
