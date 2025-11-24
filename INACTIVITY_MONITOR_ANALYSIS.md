# Inactivity Monitor Implementation Analysis

## Overview

Both the Kiosk App and AI Page implement a four-stage inactivity monitoring system:

- **Stage 1**: Any page (10s idle) → Police intro
- **Stage 2**: Police intro (15s idle) → Screensaver
- **Stage 3**: Screensaver (10s idle) → Home page

---

## 1. Kiosk App Implementation (script.js)

### Location

`d:\kumari-kavalan\apps\kiosk-app\public\script.js` (Lines 4300-4705)

### Structure

- **Type**: Object-based (`App.inactivityMonitor`)
- **Initialization**: Called from `App.init()` and auto-initializes on DOM ready
- **Integration**: Fully integrated with App object, referenced by intro.js

### Timeouts

```javascript
policeIntroTimeout: 10 * 1000; // 10 seconds
screensaverTimeout: 15 * 1000; // 15 seconds
homeTimeout: 10 * 1000; // 10 seconds
```

### Key Features

✅ Check interval: 5 seconds
✅ Skip pages: Intro page (`view-intro`) and Home page (`view-home`)
✅ Police intro: Tap-only with ghost touch prevention (10px/300ms thresholds)
✅ Screensaver: Hover/touch to dismiss and show police intro
✅ Activity events: mousedown, mousemove, keydown, touchstart, scroll, click
✅ Form cleanup: Resets forms, hangs up video calls, closes modals on timeout
✅ Police intro timer: setInterval checks every 5s for Stage 2 transition
✅ Screensaver capture: Uses capture phase with stopPropagation

### Methods

- `init()` - Creates overlay, binds events, starts monitoring
- `check()` - Main state machine, checks stages 1 & 3
- `showPoliceIntro()` - Stage 1 transition, starts Stage 2 timer
- `hidePoliceIntro()` - Dismisses police intro
- `showScreensaver()` - Stage 2 transition, plays video
- `hideScreensaver(skipPoliceIntro)` - Stage 3 transition, can skip police intro
- `returnToHome()` - Full cleanup and navigation
- `createPoliceIntroOverlay()` - Creates tap-only overlay with ghost prevention

### Page Exclusions

```javascript
const isOnIntro = App.current === "view-intro";
this.isOnHome = App.current === "view-home";
if (isOnIntro || this.isOnHome) return; // Skip inactivity
```

### Activity Tracking

```javascript
["mousedown", "mousemove", "keydown", "touchstart", "scroll", "click"].forEach(
  (event) => {
    document.addEventListener(event, resetActivity, { passive: true });
  }
);
```

---

## 2. AI Page Implementation (index.html)

### Location

`d:\kumari-kavalan\apps\kiosk-app\kk assistant\static\index.html` (Lines 1410-1710)

### Structure

- **Type**: Inline IIFE (Immediately Invoked Function Expression)
- **Initialization**: Self-executing script tag at bottom of HTML
- **Integration**: Standalone, no dependencies

### Timeouts

```javascript
const POLICE_INTRO_TIMEOUT = 10 * 1000; // 10 seconds
const SCREENSAVER_TIMEOUT = 15 * 1000; // 15 seconds
const HOME_TIMEOUT = 10 * 1000; // 10 seconds
```

### Key Features

✅ Check interval: 2 seconds (faster than kiosk)
✅ Skip pages: None (always active)
✅ Police intro: Tap-only with ghost touch prevention (10px/300ms thresholds)
✅ Screensaver: Hover/touch to dismiss and show police intro
✅ Activity events: mousemove, mousedown, touchstart, touchend, click, keydown, scroll
✅ Activity logging: Counts every 20 events
✅ Navigation: Redirects to `../../public/index.html#view-home`
⚠️ No form cleanup or cleanup logic
⚠️ Police intro timer: Not implemented - relies on main check loop only

### Functions

- `createPoliceIntro()` - Creates tap-only overlay, returns element
- `createScreensaver()` - Creates screensaver overlay with dismiss handlers, returns element
- `showPoliceIntro()` - Shows police intro, resets activity
- `hidePoliceIntro()` - Hides police intro
- `showScreensaver()` - Shows screensaver, plays video
- `hideScreensaver()` - Hides screensaver, pauses video
- `resetActivity()` - Updates lastActivity, hides police intro if active

### Page Exclusions

❌ None - AI page is always monitored

### Activity Tracking

```javascript
[
  "mousemove",
  "mousedown",
  "touchstart",
  "touchend",
  "click",
  "keydown",
  "scroll",
].forEach((ev) => {
  document.addEventListener(ev, resetActivity, {
    capture: true,
    passive: true,
  });
});
```

### Main Check Loop

```javascript
checkTimer = setInterval(() => {
  const now = Date.now();
  const idle = now - lastActivity;

  // Stage 3: screensaver → home (10s)
  if (isScreensaverActive && idle >= HOME_TIMEOUT) {
    window.location.href = "../../public/index.html#view-home";
    return;
  }

  if (isScreensaverActive) return;

  // Stage 1: AI page → police intro (10s)
  if (!isPoliceIntroActive && idle >= POLICE_INTRO_TIMEOUT) {
    showPoliceIntro();
    return;
  }

  // Stage 2: police intro → screensaver (15s)
  if (isPoliceIntroActive && idle >= SCREENSAVER_TIMEOUT) {
    hidePoliceIntro();
    showScreensaver();
    return;
  }
}, 2000);
```

---

## Side-by-Side Comparison

| Feature                | Kiosk App                             | AI Page                             |
| ---------------------- | ------------------------------------- | ----------------------------------- |
| **Check Interval**     | 5 seconds                             | 2 seconds                           |
| **Police Intro Timer** | ✅ Separate setInterval               | ❌ Main loop only                   |
| **Page Exclusions**    | ✅ Intro & Home                       | ❌ None                             |
| **Form Cleanup**       | ✅ Full cleanup                       | ❌ None                             |
| **Activity Count**     | ❌ No logging                         | ✅ Logs every 20                    |
| **Navigation**         | `App.show("view-home")`               | `window.location.href`              |
| **Touch Events**       | touchstart                            | touchstart, touchend                |
| **Mouse Events**       | mousedown, mousemove                  | mousedown, mousemove                |
| **Video Handling**     | Loop enabled                          | Loop enabled                        |
| **Element IDs**        | `police-intro-overlay`, `screensaver` | `ai-police-intro`, `ai-screensaver` |
| **Image Path**         | `police intro.png`                    | `../../public/police intro.png`     |
| **Video Path**         | Direct reference                      | `../../public/WhatsApp Video...`    |

---

## Critical Differences (Potential Bug Sources)

### 🔴 **BUG #1: Missing Police Intro Timer in AI Page**

**Kiosk App**: Uses a separate `setInterval` in `showPoliceIntro()` that checks every 5s if 15s has passed

```javascript
const policeIntroTimer = setInterval(() => {
  if (!this.isOnPoliceIntro) {
    clearInterval(policeIntroTimer);
    return;
  }
  const idle = now - this.lastActivity;
  if (idle >= this.screensaverTimeout) {
    clearInterval(policeIntroTimer);
    this.hidePoliceIntro();
    this.showScreensaver();
  }
}, 5000);
```

**AI Page**: Relies ONLY on main check loop running every 2s

```javascript
// In main setInterval (2000ms)
if (isPoliceIntroActive && idle >= SCREENSAVER_TIMEOUT) {
  hidePoliceIntro();
  showScreensaver();
}
```

**Issue**: If `lastActivity` is reset (e.g., by resetActivity during police intro), the AI page will restart the 15s countdown. The kiosk app's separate timer prevents this.

### 🟡 **Difference #2: Activity Resets Police Intro**

**Kiosk App**: Activity does NOT dismiss police intro automatically

- Police intro only dismisses on tap or timeout
- Activity events reset `lastActivity` but don't hide overlay

**AI Page**: Activity DOES dismiss police intro

```javascript
function resetActivity() {
  lastActivity = Date.now();
  if (isPoliceIntroActive) {
    hidePoliceIntro();
  }
}
```

**Issue**: In AI page, any activity (even hovering) dismisses police intro, which may not be intended behavior.

### 🟡 **Difference #3: Screensaver Dismissal Behavior**

**Kiosk App**: `hideScreensaver(skipPoliceIntro)` parameter controls behavior

- User interaction: Shows police intro
- Timeout: Goes directly to home (skipPoliceIntro=true)

**AI Page**: Always shows police intro when screensaver dismissed by user

- No skip parameter
- Timeout redirects to home page URL

### 🟡 **Difference #4: Check Intervals**

**Kiosk App**: 5 seconds (less responsive but more efficient)
**AI Page**: 2 seconds (more responsive but more frequent checks)

**Issue**: Faster checks in AI page mean it's more sensitive to timing edge cases.

### 🟡 **Difference #5: Event Listeners**

**Kiosk App**: Missing `touchend`
**AI Page**: Has both `touchstart` and `touchend`

**Issue**: `touchend` can catch different gestures than `touchstart` alone.

---

## Likely Root Cause of AI Page Bug

### **Primary Suspect: Activity Dismissing Police Intro**

```javascript
// AI Page - resetActivity() function
if (isPoliceIntroActive) {
  hidePoliceIntro();
}
```

**Scenario**:

1. User idle for 10s → Police intro appears
2. User moves mouse/hovers (without tapping) → Police intro disappears
3. Timer resets, cycle repeats
4. **Screensaver never appears** because police intro keeps being dismissed by activity

**Expected Behavior**: Police intro should only dismiss on TAP, not hover/activity

**Fix**: Remove the auto-hide logic from `resetActivity()`

---

## Recommended Fixes for AI Page

### Fix #1: Remove Activity-Based Police Intro Dismissal

```javascript
function resetActivity() {
  lastActivity = Date.now();
  activityCount++;
  if (activityCount % 20 === 0) {
    console.log(
      "AI Inactivity Monitor: Activity detected, count:",
      activityCount
    );
  }
  // REMOVE THIS:
  // if (isPoliceIntroActive) {
  //   hidePoliceIntro();
  // }
}
```

### Fix #2: Add Separate Police Intro Timer (Like Kiosk)

```javascript
function showPoliceIntro() {
  if (isPoliceIntroActive) return;
  console.log("AI Inactivity Monitor: Showing police intro");
  isPoliceIntroActive = true;
  policeIntroElement.style.display = "block";
  lastActivity = Date.now();

  // Add dedicated timer for Stage 2
  const policeIntroTimer = setInterval(() => {
    if (!isPoliceIntroActive) {
      clearInterval(policeIntroTimer);
      return;
    }

    const now = Date.now();
    const idle = now - lastActivity;

    if (idle >= SCREENSAVER_TIMEOUT) {
      console.log("AI Inactivity Monitor: Police intro timeout after 15s");
      clearInterval(policeIntroTimer);
      hidePoliceIntro();
      showScreensaver();
    }
  }, 5000);
}
```

### Fix #3: Unify Check Interval (Optional)

Consider changing AI page check interval to 5 seconds to match kiosk app:

```javascript
checkTimer = setInterval(() => {
  // ... check logic
}, 5000); // Changed from 2000
```

---

## Testing Checklist

### Kiosk App (Already Working)

- [ ] Idle 10s on any page → Police intro appears
- [ ] Idle 15s on police intro → Screensaver appears
- [ ] Idle 10s on screensaver → Returns to home
- [ ] Hover during police intro → Does NOT dismiss
- [ ] Tap police intro → Goes to home
- [ ] Hover screensaver → Shows police intro
- [ ] Activity resets timer at any stage

### AI Page (Needs Testing After Fix)

- [ ] Idle 10s on AI chat → Police intro appears
- [ ] Idle 15s on police intro → Screensaver appears
- [ ] Idle 10s on screensaver → Returns to kiosk home
- [ ] Hover during police intro → Does NOT dismiss
- [ ] Tap police intro → Goes to kiosk home
- [ ] Hover screensaver → Shows police intro
- [ ] Activity resets timer at any stage

---

## Summary

**The bug in the AI page is most likely caused by**:

1. **Police intro auto-dismissing on any activity** (hover, mouse movement) instead of tap-only
2. Missing dedicated police intro timer, relying only on main check loop

**Recommended action**: Remove the `if (isPoliceIntroActive) { hidePoliceIntro(); }` logic from `resetActivity()` in the AI page. This will make it behave like the kiosk app - police intro only dismisses on tap or timeout, not on hover.

**Optional improvement**: Add a separate `policeIntroTimer` like the kiosk app for more robust Stage 2 handling.
