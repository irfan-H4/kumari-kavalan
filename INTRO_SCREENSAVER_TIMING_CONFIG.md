# Intro Overlay & Screensaver Timing Configuration Guide

## Overview

This document explains when and how the intro page and screensaver appear, and how to modify their behavior.

---

## Current Behavior

### 1. **Home Page (view-home)**

- **When it appears:**

  - After user taps intro page
  - After 30 seconds of inactivity on ANY other page (except intro and home)

- **How it works:**
  - Default landing page after intro dismissal
  - Main dashboard with all features

### 2. **Intro Page (view-intro)**

- **When it appears:**

  - On first app load
  - After 15 seconds of inactivity on HOME page
  - After screensaver is dismissed (hover/tap on screensaver)
  - User must tap/click/press key to dismiss and go to home

- **How it works:**
  - File: `apps/kiosk-app/public/intro.js`
  - Displays until user interaction (click, tap, Enter, Space, or Tab)
  - Tapping intro takes you to home page

### 3. **Screensaver Video**

- **When it appears:**

  - After 10 seconds of inactivity WHILE ON intro page
  - Only shows if user is already on intro page and not interacting

- **How it works:**
  - File: `apps/kiosk-app/public/script.js` (lines 4294-4505)
  - Video file: `WhatsApp Video 2025-11-02 at 2.12.31 PM.mp4`
  - Plays in loop until user interacts
  - Any interaction (hover, touch, keyboard) dismisses screensaver and returns to intro

---

## Timing Flow Chart

```
User on ANY page (except intro and home)
    ↓
30 seconds of inactivity
    ↓
Returns to HOME page
    ↓
User stays on home without interaction
    ↓
15 seconds of inactivity
    ↓
Returns to INTRO page
    ↓
User stays on intro without interaction
    ↓
10 seconds of inactivity
    ↓
SCREENSAVER appears
    ↓
User hovers/interacts with screensaver
    ↓
Returns to INTRO page
    ↓
User taps on intro
    ↓
Goes to HOME page
```

---

## Configuration Values

### Current Settings (in `script.js` line 4296-4298)

```javascript
App.inactivityMonitor = {
  homeTimeout: 30 * 1000, // 30 seconds to return to home from any page
  introTimeout: 15 * 1000, // 15 seconds to return to intro from home
  screensaverTimeout: 10 * 1000, // 10 seconds on intro to show screensaver
  // ...
};
```

### How to Modify Timings

#### Change time before returning to home page:

**Location:** `apps/kiosk-app/public/script.js` - Line 4296

```javascript
// Current: 30 seconds
homeTimeout: 30 * 1000,

// Examples:
homeTimeout: 60 * 1000,    // 1 minute
homeTimeout: 120 * 1000,   // 2 minutes
homeTimeout: 45 * 1000,    // 45 seconds
homeTimeout: 5 * 60 * 1000, // 5 minutes
```

#### Change time before returning to intro page (from home):

**Location:** `apps/kiosk-app/public/script.js` - Line 4297

```javascript
// Current: 15 seconds
introTimeout: 15 * 1000,

// Examples:
introTimeout: 30 * 1000,    // 30 seconds
introTimeout: 60 * 1000,    // 1 minute
introTimeout: 10 * 1000,    // 10 seconds
introTimeout: 2 * 60 * 1000, // 2 minutes
```

#### Change time before showing screensaver:

**Location:** `apps/kiosk-app/public/script.js` - Line 4298

```javascript
// Current: 10 seconds
screensaverTimeout: 10 * 1000,

// Examples:
screensaverTimeout: 5 * 1000,     // 5 seconds
screensaverTimeout: 30 * 1000,    // 30 seconds
screensaverTimeout: 60 * 1000,    // 1 minute
screensaverTimeout: 3 * 60 * 1000, // 3 minutes
```

---

## Complete Code Location Reference

### 1. Inactivity Monitor (Main Logic)

**File:** `apps/kiosk-app/public/script.js`
**Lines:** 4294-4505

Key functions:

- `init()` - Initializes the monitor (line 4305)
- `check()` - Checks inactivity every 5 seconds (line 4360)
- `returnToHome()` - Returns to home page (line 4388)
- `returnToIntro()` - Returns to intro page (line 4463)
- `showScreensaver()` - Shows screensaver video (line 4543)
- `hideScreensaver()` - Hides screensaver (line 4572)

### 2. Intro Page Handler

**File:** `apps/kiosk-app/public/intro.js`
**Lines:** 1-191

Key functions:

- `dismissIntro()` - Handles user interaction to go to home (line 83)
- Event listeners for click, touch, keyboard (lines 147-179)

### 3. Screensaver HTML Element

**File:** `apps/kiosk-app/public/index.html`
**Lines:** 3007-3021

```html
<div id="screensaver" aria-hidden="true">
  <video id="screensaver-video" ...>
    <source
      src="WhatsApp Video 2025-11-02 at 2.12.31 PM.mp4"
      type="video/mp4"
    />
  </video>
</div>
```

### 4. Intro Page HTML Element

**File:** `apps/kiosk-app/public/index.html`
**Line:** 28

```html
<section id="view-intro" class="view intro-view active" ...></section>
```

---

## Activity Tracking

### Events that reset inactivity timer:

- `mousedown` - Mouse button press
- `mousemove` - Mouse movement
- `keydown` - Keyboard press
- `touchstart` - Touch screen tap
- `scroll` - Page scroll
- `click` - Click event

**Location:** `apps/kiosk-app/public/script.js` - Lines 4327-4338

---

## Additional Features

### Form Auto-Clear on Inactivity

**Location:** `apps/kiosk-app/public/script.js` - Lines 4133-4287

- Forms auto-clear after 2 minutes of inactivity
- Shows countdown warning before clearing
- Separate from intro/screensaver logic

### Monitoring Frequency

The inactivity check runs every **5 seconds**

**Location:** `apps/kiosk-app/public/script.js` - Line 4355

```javascript
this.timer = setInterval(() => this.check(), 5000); // Check every 5 seconds
```

To change monitoring frequency:

```javascript
// Current: 5000ms (5 seconds)
this.timer = setInterval(() => this.check(), 5000);

// Examples:
this.timer = setInterval(() => this.check(), 1000); // 1 second (more responsive)
this.timer = setInterval(() => this.check(), 10000); // 10 seconds (less CPU)
```

---

## Quick Modification Examples

### Example 1: Faster Screensaver (Show after 5s on intro)

```javascript
// Line 4298 in script.js
screensaverTimeout: 5 * 1000, // Changed from 10 to 5 seconds
```

### Example 2: Longer Wait Before Returning to Home (1 minute)

```javascript
// Line 4296 in script.js
homeTimeout: 60 * 1000, // Changed from 30 to 60 seconds
```

### Example 3: Very Quick Demo Mode (10s home, 5s intro, 3s screensaver)

```javascript
// Lines 4296-4298 in script.js
homeTimeout: 10 * 1000,        // 10 seconds to home
introTimeout: 5 * 1000,        // 5 seconds to intro
screensaverTimeout: 3 * 1000,  // 3 seconds to screensaver
```

### Example 4: Long Idle Mode (5min home, 3min intro, 1min screensaver)

```javascript
// Lines 4296-4298 in script.js
homeTimeout: 5 * 60 * 1000,     // 5 minutes to home
introTimeout: 3 * 60 * 1000,    // 3 minutes to intro
screensaverTimeout: 1 * 60 * 1000, // 1 minute to screensaver
```

### Example 5: Current Production Settings (30s home, 15s intro, 10s screensaver)

```javascript
// Lines 4296-4298 in script.js
homeTimeout: 30 * 1000,       // 30 seconds to home
introTimeout: 15 * 1000,      // 15 seconds to intro
screensaverTimeout: 10 * 1000, // 10 seconds to screensaver
```

---

## Changing the Screensaver Video

**File:** `apps/kiosk-app/public/index.html` - Line 3018

```html
<source src="YOUR_VIDEO_FILE_NAME.mp4" type="video/mp4" />
```

Place your video file in: `apps/kiosk-app/public/`

---

## Console Logs for Debugging

When testing your changes, check browser console for these messages:

- `"Inactivity Monitor: Initializing..."`
- `"Inactivity Monitor: Started. Home timeout: 30s, Intro timeout: 15s, Screensaver timeout: 10s"`
- `"Inactivity Monitor: Idle for 30s on [page], returning to home"`
- `"Inactivity Monitor: Idle for 15s on home, returning to intro"`
- `"Inactivity Monitor: On intro for 10s, showing screensaver"`
- `"Inactivity Monitor: Activating screensaver"`
- `"Inactivity Monitor: Hiding screensaver"`

---

## Testing Your Changes

1. Edit the timing values in `script.js`
2. Save the file
3. Reload the kiosk app
4. Wait for the specified durations without interacting
5. Verify behavior in console logs

---

## Notes

- All times are in milliseconds (1000ms = 1 second)
- Home timeout applies to ALL pages except intro and home
- Intro timeout applies ONLY when on home page
- Screensaver timeout only applies when ON the intro page
- Any user interaction resets all timers
- Screensaver video loops continuously until dismissed
- Hovering or interacting with screensaver returns to intro page
- Tapping intro page takes you to home page
