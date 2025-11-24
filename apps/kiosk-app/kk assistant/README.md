# Kumari Kavalan - Kanyakumari Tourist Kiosk Assistant
## Powered by Google Gemini 2.5 Flash

---

## 🚀 Overview

Kumari Kavalan is an AI-powered tourist information kiosk assistant for Kanyakumari district. It provides comprehensive information about tourist attractions, emergency services, hotels, transport, and more through a conversational interface with context-aware video responses.

---

## 🎯 Key Features

### 🤖 AI Integration
- **Model**: Google Gemini 2.5 Flash (v1beta)
- **Implementation**: Pure JavaScript - no backend required
- **Response Time**: 1-3 seconds average
- **Knowledge Base**: Embedded comprehensive Kanyakumari information

### 🎬 Context-Aware Video System
Automatically plays relevant videos based on user interaction:
- **start.mp4**: Welcome video on page load
- **hi.mp4**: Greeting responses
- **emergency.mp4**: Emergency situations
- **navigation.mp4**: Directions/location queries
- **thanks.mp4**: Gratitude expressions

### 📚 Information Categories
1. **Emergency Services**: Police, Ambulance, Fire, Women Helpline, RTO
2. **Hotels**: Luxury, Mid-range, Budget accommodations
3. **Monuments**: Thiruvalluvar Statue, Vivekananda Rock, Gandhi Memorial
4. **Beaches**: Kanyakumari, Sothavilai, Muttom, Sanguthurai
5. **Temples**: Bhagavathy Amman, Suchindram, Nagaraja
6. **Transport**: Airport, Railway, Bus, Ferry services
7. **Lost & Found**: Reporting procedures

### 🎨 User Interface
- **Design**: Modern glassmorphism with light brown theme
- **Layout**: Side-by-side video player and chat interface
- **Responsive**: 850px chat width, 90vh height
- **Accessibility**: Clean, professional design with clear typography

### ⚡ Quick Replies
Predefined buttons for common queries:
- About Kanyakumari
- Monuments
- Sunrise & Sunset
- Emergency
- Hotels

Each category provides context-specific sub-options with a Back button.

---

## 📁 Project Structure

```
kk assistant/
├── static/
│   ├── index.html          # Main UI interface
│   └── hood.js             # JavaScript logic and API integration
├── assets/
│   ├── police.jpg          # Static poster image
│   ├── start.mp4           # Welcome video
│   ├── hi.mp4              # Greeting video
│   ├── emergency.mp4       # Emergency response video
│   ├── navigation.mp4      # Navigation/directions video
│   └── thanks.mp4          # Thank you video
├── KANYAKUMARI_DATA_GUIDE.md  # Comprehensive data reference
└── EMERGENCY_CONTACTS.md      # Emergency contact database
```

---

## 🛠️ Technical Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **AI Model**: Google Gemini 2.5 Flash (REST API)
- **Video**: HTML5 Video API
- **Styling**: Custom CSS with modern gradients and animations
- **Deployment**: Static files - can run on any web server

---

## 🚦 How It Works

### 1. User Interaction Flow
```
User opens kiosk
    ↓
start.mp4 plays (muted, auto)
    ↓
Shows static police.jpg poster
    ↓
User types/clicks query
    ↓
Video plays based on context (with sound)
    ↓
AI generates response via Gemini API
    ↓
Returns to static poster
```

### 2. Emergency Response Flow
```
User: "Emergency"
    ↓
emergency.mp4 plays
    ↓
Bot: "This kiosk has an SOS button..."
    ↓
Bot: "What type of emergency?"
    ↓
User describes emergency
    ↓
Bot: Provides relevant emergency numbers
```

### 3. Video Trigger Logic
```javascript
// Greetings
hi|hello|hey|namaste|vanakkam → hi.mp4

// Emergency
emergency|police|ambulance|help|danger → emergency.mp4

// Navigation
direction|map|monument|hotel|temple → navigation.mp4

// Thanks
thank|grateful|found|perfect|great → thanks.mp4
```

---

## ⚙️ Configuration

### API Setup
Edit `static/hood.js`:
```javascript
const GOOGLE_API_KEY = 'YOUR_GOOGLE_AI_STUDIO_API_KEY';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GOOGLE_API_KEY}`;
```

### Knowledge Base
The knowledge base is embedded in `hood.js` as markdown:
```javascript
const knowledgeBase = `
## Emergency Contacts
...

## Hotels
...
`;
```

To update information, edit the `knowledgeBase` constant.

### System Prompt
Customize bot behavior in the `sendMessage()` function:
```javascript
const systemPrompt = `You are Kumari Kavalan - friendly, helpful AI tour guide...`;
```

---

## 🚀 Deployment

### Local Testing
1. Open `static/index.html` in a web browser
2. Ensure `assets/` folder is accessible
3. Video autoplay requires user interaction or muted state

### Web Server Deployment
1. Upload `static/` and `assets/` folders to web server
2. Ensure correct relative paths for assets
3. Configure CORS if API calls are blocked
4. Test video playback on target browsers

### Kiosk Deployment
1. Use fullscreen kiosk mode browser
2. Disable browser controls and navigation
3. Set homepage to `index.html`
4. Enable auto-restart on crash
5. Configure touch screen calibration

---

## 🔒 Security Considerations

1. **API Key Protection**: Current implementation has exposed API key - consider:
   - Backend proxy for API calls
   - Environment variables
   - API key rotation policy

2. **Content Filtering**: Gemini API includes built-in safety filters

3. **Rate Limiting**: Implement request throttling for public kiosks

---

## 📊 Performance Optimization

### Current Metrics
- **Page Load**: < 2 seconds
- **Video Load**: < 1 second (local assets)
- **API Response**: 1-3 seconds average
- **Token Usage**: ~2500-3000 tokens per request

### Optimization Tips
1. Compress video files for faster loading
2. Lazy load videos on demand
3. Cache common responses
4. Minimize system prompt length
5. Use CDN for static assets

---

## 🐛 Known Limitations

1. **No Conversation History**: Each query is independent (stateless)
2. **Internet Required**: API calls need active connection
3. **Video Autoplay**: May be blocked by browser policies
4. **Token Limits**: Very long conversations may hit limits

---

## 🔄 Future Enhancements

1. **Multi-turn Conversations**: Add conversation history
2. **Voice Input**: Speech-to-text integration
3. **Multi-language**: Tamil, Hindi translation
4. **Offline Mode**: Cached responses for common queries
5. **Analytics**: Track popular queries and user patterns
6. **Interactive Map**: Visual navigation with embedded map
7. **QR Codes**: Generate directions/contact cards

---

## 📝 License

This project is for educational/demonstration purposes.

---

## 👥 Support

For questions or issues, refer to:
- `KANYAKUMARI_DATA_GUIDE.md` - Complete data reference
- `EMERGENCY_CONTACTS.md` - Emergency contact database

---

**Last Updated**: November 2025  
**Version**: 2.0 (Google Gemini Integration)
