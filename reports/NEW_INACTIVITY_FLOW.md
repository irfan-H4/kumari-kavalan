# New Inactivity Flow Implementation

## Updated: November 24, 2025

---

## Flow Diagram

### For Kiosk App (All Pages)

```
User on ANY page (except intro)
    ↓
⏱️ 10 seconds of inactivity
    ↓
📱 Returns to HOME page (view-home)
    ↓
User stays on home without interaction
    ↓
⏱️ 5 seconds of inactivity
    ↓
👮 Shows police_intro.png overlay
    ↓
User stays on police intro without interaction
    ↓
⏱️ 5 seconds of inactivity
    ↓
📺 SCREENSAVER appears (WhatsApp Video 2025-11-02 at 2.12.31 PM.mp4)
    • Loops continuously until user interaction
    ↓
User hovers/touches screensaver
    ↓
👮 Shows police_intro.png overlay again
    ↓
User TAPS police_intro.png (tap only - ghost touch prevention active)
    ↓
📱 Goes to HOME page (view-home)
```

### For AI Assistant Page

```
User on AI Page
    ↓
⏱️ 10 seconds of inactivity
    ↓
📱 Returns to HOME page (view-home)
    ↓
User stays on home without interaction
    ↓
⏱️ 5 seconds of inactivity
    ↓
👮 Shows police_intro.png overlay
    ↓
User stays on police intro without interaction
    ↓
⏱️ 5 seconds of inactivity
    ↓
📺 SCREENSAVER appears (WhatsApp Video 2025-11-02 at 2.12.31 PM.mp4)
    • Loops continuously until user interaction
    ↓
User hovers/touches screensaver
    ↓
👮 Shows police_intro.png overlay again
    ↓
User TAPS police_intro.png (tap only - ghost touch prevention active)
    ↓
📱 Goes to HOME page (view-home)
```

---

## Technical Implementation

### Kiosk App (script.js)

**Location**: `d:\kumari-kavalan\apps\kiosk-app\public\script.js`

**Timeouts**:

- `anyPageTimeout: 10 * 1000` (10 seconds: any page → home)
- `homeTimeout: 5 * 1000` (5 seconds: home → police intro)
- `policeIntroTimeout: 5 * 1000` (5 seconds: police intro → screensaver)

**Check Interval**: 5 seconds
**Police Intro Timer**: Checks every 2 seconds

**Key Features**:

- ✅ Excludes startup intro page (`view-intro`)
- ✅ Stage 1: Any page (10s) → Home
- ✅ Stage 2: Home (5s) → Police intro
- ✅ Stage 3: Police intro (5s) → Screensaver
- ✅ Screensaver loops until interaction (no timeout)
- ✅ Screensaver hover/touch → Police intro
- ✅ Police intro tap-only with ghost touch prevention (10px/300ms thresholds)

### AI Page (index.html)

**Location**: `d:\kumari-kavalan\apps\kiosk-app\kk assistant\static\index.html`

**Timeouts**:

- `AI_TO_HOME_TIMEOUT: 10 * 1000` (10 seconds: AI → home)
- `HOME_TO_POLICE_TIMEOUT: 5 * 1000` (5 seconds: home → police intro)
- `POLICE_TO_SCREENSAVER_TIMEOUT: 5 * 1000` (5 seconds: police intro → screensaver)

**Check Interval**: 2 seconds
**Police Intro Timer**: Checks every 2 seconds

**Key Features**:

- ✅ Detects if on kiosk home page vs AI page
- ✅ Stage 1: AI page (10s) → Kiosk home
- ✅ Stage 2: Home (5s) → Police intro
- ✅ Stage 3: Police intro (5s) → Screensaver
- ✅ Screensaver loops until interaction (no timeout)
- ✅ Screensaver hover/touch → Police intro
- ✅ Police intro tap-only with ghost touch prevention (10px/300ms thresholds)

---

## File Paths

### Media Files

- **Police Intro Image**: `d:\kumari-kavalan\apps\kiosk-app\public\police_intro.png`
- **Screensaver Video**: `d:\kumari-kavalan\apps\kiosk-app\public\WhatsApp Video 2025-11-02 at 2.12.31 PM.mp4`

### Implementation Files

- **Kiosk App**: `d:\kumari-kavalan\apps\kiosk-app\public\script.js` (Lines 4300-4750)
- **AI Page**: `d:\kumari-kavalan\apps\kiosk-app\kk assistant\static\index.html` (Lines 1410-1700)

---

## Ghost Touch Prevention

Both implementations use identical ghost touch prevention:

```javascript
const TOUCH_THRESHOLD = 10; // pixels
const TAP_THRESHOLD = 300; // milliseconds

// Validates:
1. Duration < 300ms (fast tap)
2. Movement < 10px in both X and Y directions
3. Prevents: Ghost touches, accidental swipes, double taps
```

**Valid Tap Requirements**:

- Touch duration < 300ms
- Touch movement < 10px horizontal and vertical
- Single tap only (no double taps)

**Rejected Actions**:

- Long presses
- Swipes/drags
- Hover (mousemove without tap)
- Accidental touches

---

## Activity Tracking

**Events Monitored**:

- `mousedown`
- `mousemove`
- `keydown`
- `touchstart`
- `scroll`
- `click`

**Behavior**:

- Resets inactivity timer
- Does NOT dismiss police intro (tap-only)
- DOES dismiss screensaver (shows police intro)

---

## Page Exclusions

### Kiosk App

- **Excluded**: Startup intro page (`view-intro`)
- **Always monitored**: All other pages including home

### AI Page

- **No exclusions**: All pages monitored
- **Smart detection**: Checks if on kiosk home vs AI page

---

## Testing Checklist

### Kiosk App

- [ ] Idle 10s on any page (e.g., blog, SOS, missing) → Goes to home
- [ ] Idle 5s on home → Police intro appears
- [ ] Idle 5s on police intro → Screensaver appears
- [ ] Screensaver loops continuously
- [ ] Hover screensaver → Shows police intro
- [ ] Touch screensaver → Shows police intro
- [ ] Tap police intro → Goes to home
- [ ] Swipe on police intro → Rejected (ghost prevention)
- [ ] Long press police intro → Rejected (ghost prevention)
- [ ] Activity during police intro → Does NOT dismiss

### AI Page

- [ ] Idle 10s on AI chat → Goes to kiosk home
- [ ] Idle 5s on kiosk home → Police intro appears
- [ ] Idle 5s on police intro → Screensaver appears
- [ ] Screensaver loops continuously
- [ ] Hover screensaver → Shows police intro
- [ ] Touch screensaver → Shows police intro
- [ ] Tap police intro → Goes to kiosk home
- [ ] Swipe on police intro → Rejected (ghost prevention)
- [ ] Long press police intro → Rejected (ghost prevention)
- [ ] Activity during police intro → Does NOT dismiss

---

## Key Changes from Previous Implementation

| Feature                  | Old Flow                         | New Flow                                       |
| ------------------------ | -------------------------------- | ---------------------------------------------- |
| **Stage 1**              | Any page (10s) → Police intro    | Any page (10s) → Home                          |
| **Stage 2**              | Police intro (15s) → Screensaver | Home (5s) → Police intro                       |
| **Stage 3**              | Screensaver (10s) → Home         | Police intro (5s) → Screensaver                |
| **Stage 4**              | N/A                              | Screensaver (no timeout) → Police intro → Home |
| **Total Idle Time**      | 35 seconds                       | Infinite (requires interaction)                |
| **Police Intro Timeout** | 15 seconds                       | 5 seconds                                      |
| **Home Timeout**         | 10 seconds (after screensaver)   | 5 seconds (before police intro)                |
| **Screensaver Behavior** | Auto-returns to home             | Loops until interaction                        |

---

## Benefits of New Flow

1. **User Engagement**: Home page shown first (5s) before police intro
2. **Faster Transitions**: 5s intervals instead of 10-15s
3. **Persistent Screensaver**: No auto-dismiss, waits for user
4. **Consistent Experience**: Same flow on all pages and AI page
5. **Ghost Touch Prevention**: Robust tap validation prevents accidental triggers
6. **Better UX**: User must interact with screensaver to continue

---

## Console Logging

### Kiosk App

```
Inactivity Monitor: Started. Any page (10s) → Home (5s) → Police intro (5s) → Screensaver (hover/tap) → Police intro (tap) → Home
Inactivity Monitor: Idle for 10s on [page-name], returning to home
Inactivity Monitor: Idle for 5s on home, showing police intro
Inactivity Monitor: Police intro timeout after 5s, showing screensaver
Inactivity Monitor: Screensaver interaction, showing police intro
Inactivity Monitor: Police intro tapped (valid), going to home
Inactivity Monitor: Invalid tap detected - ignoring (ghost/double tap prevention)
```

### AI Page

```
AI Inactivity Monitor: AI page (10s) → Home (5s) → Police intro (5s) → Screensaver (hover/tap) → Police intro (tap) → Home
AI Inactivity Monitor: Idle for 10s on AI page, going to kiosk home
AI Inactivity Monitor: Idle for 5s on home, showing police intro
AI Inactivity Monitor: Police intro timeout after 5s, showing screensaver
AI Inactivity Monitor: Screensaver interaction, showing police intro
AI Inactivity Monitor: Police intro tapped (valid), going to kiosk home
AI Inactivity Monitor: Invalid tap detected - ignoring (ghost/double tap prevention)
```

---

## Summary

The new inactivity flow provides a more engaging user experience by:

- Showing the home page first after 10 seconds of inactivity
- Using shorter intervals (5s) for faster state transitions
- Keeping the screensaver active until user interaction
- Requiring deliberate tap (not hover) to dismiss police intro
- Preventing ghost touches and accidental interactions
- Providing consistent behavior across kiosk app and AI page

✅ **Implementation Complete**: Both kiosk app and AI page updated
✅ **Files Verified**: police_intro.png and screensaver video exist
✅ **Ghost Touch Prevention**: Active on police intro overlay
✅ **Ready for Testing**: All stages implemented and logged
