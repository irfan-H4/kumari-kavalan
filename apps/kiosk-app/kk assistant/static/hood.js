const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const typingIndicator = document.getElementById("typingIndicator");
const quickRepliesContainer = document.getElementById("quickReplies");
const videoPlayer = document.getElementById("videoPlayer");

// Global state
let appConfig = null;
let videos = {
  "DevATmp4": "../assets/DevATmp4.mp4"
};
let quickReplyTemplates = {};
let conversationHistory = [];
let userName = null; // Store user's name

// ✅ SECURE: API keys loaded from main process via IPC (not hardcoded)
let GOOGLE_API_KEYS = [];
let currentKeyIndex = 0;
let GEMINI_URL = null;

// Load API configuration securely
async function loadAPIConfig() {
  try {
    if (window.electronAPI && window.electronAPI.getGeminiConfig) {
      const config = await window.electronAPI.getGeminiConfig();
      GOOGLE_API_KEYS = config.apiKeys || [];
      currentKeyIndex = 0;
      
      if (GOOGLE_API_KEYS.length > 0) {
        GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GOOGLE_API_KEYS[currentKeyIndex]}`;
        console.log(`✅ Loaded ${GOOGLE_API_KEYS.length} Gemini API key(s) securely from main process`);
        return true;
      } else {
        console.error("❌ No API keys available");
        return false;
      }
    } else {
      console.error("❌ electronAPI not available - running outside Electron?");
      return false;
    }
  } catch (error) {
    console.error("Failed to load API config:", error);
    return false;
  }
}

// Load configuration
async function loadConfig() {
  try {
    console.log("Loading config.json...");
    const response = await fetch("config.json");
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    appConfig = await response.json();
    videos = appConfig.videoMapping;
    quickReplyTemplates = appConfig.quickReplies;
    
    console.log("Configuration loaded successfully");
    return true;
  } catch (error) {
    console.error("Error loading config:", error);
    alert("Failed to load configuration: " + error.message);
    return false;
  }
}

// Extract user's name from message
function extractUserName(message) {
  const patterns = [
    /(?:i'm|i am|my name is|this is|call me)\s+([a-z]+)/i,
    /^([a-z]+)\s+(?:here|speaking)/i,
    /(?:hey|hi|hello),?\s+(?:i'm|i am)\s+([a-z]+)/i
  ];
  
  for (const pattern of patterns) {
    const match = message.match(pattern);
    if (match && match[1] && match[1].length > 2) {
      return match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase();
    }
  }
  return null;
}

// Enhanced video trigger system
function playContextVideo(message) {
  if (!appConfig) return;
  
  const lowerMessage = message.toLowerCase();
  const triggers = appConfig.videoTriggers;
  
  for (const [videoType, config] of Object.entries(triggers).sort(
    (a, b) => a[1].priority - b[1].priority
  )) {
    if (config.excludeKeywords) {
      const hasExclude = config.excludeKeywords.some(kw => 
        lowerMessage.includes(kw.toLowerCase())
      );
      if (hasExclude) continue;
    }
    
    const hasKeyword = config.keywords.some(kw => 
      lowerMessage.includes(kw.toLowerCase())
    );
    
    if (hasKeyword) {
      const videoMap = {
        greeting: "hi",
        police: "emergency",
        mobile: "mobile",
        thanks: "thanks",
        machine: "machine",
        emergency: "emergency",
        navigation: "navigation"
      };
      playVideo(videoMap[videoType] || videoType);
      return;
    }
  }
}

function playVideo(type) {
  if (!videos[type]) {
    console.error(`Video type "${type}" not found`);
    return;
  }
  
  videoPlayer.muted = true;
  videoPlayer.src = videos[type];
  videoPlayer.loop = false;
  videoPlayer.load();
  
  const playPromise = videoPlayer.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        console.log(`Playing video: ${type}`);
        videoPlayer.muted = false;
      })
      .catch(err => {
        console.error(`Video play failed:`, err);
        videoPlayer.muted = true;
        videoPlayer.play().catch(e => console.error("Muted play failed:", e));
      });
  }
  
  videoPlayer.onended = () => {
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
  };
}

function updateQuickReplies(context = "default") {
  if (!quickReplyTemplates || Object.keys(quickReplyTemplates).length === 0) {
    console.warn("Quick reply templates not loaded");
    return;
  }
  
  quickRepliesContainer.innerHTML = "";
  const replies = quickReplyTemplates[context] || quickReplyTemplates.default;
  
  if (!replies) return;
  
  replies.forEach(reply => {
    const btn = document.createElement("button");
    btn.className = "quick-reply-btn";
    btn.textContent = reply.text;
    btn.onclick = () => {
      if (reply.text.includes("Back")) {
        updateQuickReplies("default");
      } else {
        sendQuickReply(reply.query, context);
      }
    };
    quickRepliesContainer.appendChild(btn);
  });
}

function sendQuickReply(text, context = null) {
  playContextVideo(text);
  messageInput.value = text;
  sendMessage(context);
}

// Enhanced AI system prompt
const knowledgeBase = `
EMERGENCY: Police 100, Ambulance 108, Fire 101, Control Room 04652-220417, Women 181, Child 1098, Tourist Police 9498197605, Station Police 9498104809.

ABOUT: Southernmost India, 3 seas meet (Bay of Bengal, Arabian Sea, Indian Ocean), sunrise & sunset same spot, Vivekananda Rock Memorial, Thiruvalluvar Statue 133ft.

MONUMENTS: Thiruvalluvar Statue, Vivekananda Rock (ferry 8AM-4PM), Gandhi Memorial, Tsunami Memorial.

HOTELS: Luxury-Sparsa Resort/Gopinivas Grand, Mid-Hotel Sangam/Seaview, Budget-Hotel Tamil Nadu.

TRANSPORT: Airport Thiruvananthapuram 76km, Train/Bus to major cities, Ferry every 30min.

BEACHES/TEMPLES: Kanyakumari/Sanguthurai/Muttom beaches, Kumari Amman Temple 3000yrs, Churches-Our Lady of Ransom.

BEST TIME: Sunrise 6-6:30AM, Sunset 6-6:30PM, Visit Oct-March.`;

async function sendMessage(context = null) {
  const message = messageInput.value.trim();
  if (!message) return;
  
  // Extract name if mentioned
  const detectedName = extractUserName(message);
  if (detectedName && !userName) {
    userName = detectedName;
  }
  
  // Play video
  playContextVideo(message);
  
  // Special developer triggers
  const lowerMsg = message.toLowerCase();
  if (lowerMsg === 'devat') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('DevATmp4');
    addMessage("bot", "Jobin (Aikido_Teddy) — Full-Stack Developer & Co-Leader.<br>Driven by curiosity, not titles.<br>The knight who defends an empty throne.");
    return;
  }
  if (lowerMsg === 'devirfan') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devirfan');
    addMessage("bot", "Mohamed Irfan is the system Architect and security engineer,<br><br>     With great power comes great responsibility.");
    return;
  }
   if (lowerMsg === 'hacked25') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devirfan');
    addMessage("bot", "You can’t hack it — Irfan has secured this system,<br>Hackers break systems. I build systems that break hackers.");
    return;
  }
  if (lowerMsg === 'devjp') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devpeter');
    addMessage("bot", userName ? 
      `Hey ${userName}! Joshua Peter is the mastermind behind this project. Cool, right?` : 
      "Joshua Peter is the Leader of this Kiosk project. He's the mastermind behind this!");
    return;
  }
  
  if (lowerMsg === 'devss') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devsharik');
    addMessage("bot", userName ? 
      `${userName}, meet Sharik - the creative genius who designed and tested everything you see here!` : 
      "Mohammed Sharik is the Designer and Software tester who made this kiosk beautiful and bug-free!");
    return;
  }
  
  if (lowerMsg === 'devmm') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devmm');
    addMessage("bot", "Mohamed Mahshoq is a Frontend Developer of this kiosk project. He brings design to Vision!");
    return;
  }
  
  addMessage("user", message);
  messageInput.value = "";
  typingIndicator.style.display = "block";
  chatBox.scrollTop = chatBox.scrollHeight;
  
  try {
    conversationHistory.push({
      role: "user",
      parts: [{ text: message }]
    });
    
    if (conversationHistory.length > 6) {
      conversationHistory = conversationHistory.slice(-6);
    }
    
    const systemPrompt = `You're Kumari Kavalan, friendly Kanyakumari guide. ${userName ? `User: ${userName}. ` : ''}Be brief, warm, helpful (2 lines max). ${knowledgeBase} Lost items→Missing Complaint. Emergency→SOS. Features: Map, Calls, Good Citizen Report.`;

    const conversationWithSystem = [
      { role: "user", parts: [{ text: systemPrompt }] },
      ...conversationHistory
    ];
    
    // Calculate and log token usage
    const estimatedTokens = JSON.stringify(conversationWithSystem).length / 4;
    console.log(`[Token Usage] Request tokens (estimated): ${Math.round(estimatedTokens)}`);
    console.log(`[Token Usage] System prompt tokens: ~${Math.round(systemPrompt.length / 4)}`);
    console.log(`[Token Usage] Conversation history entries: ${conversationHistory.length}`);
    
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: conversationWithSystem,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 150
        }
      })
    });
    
    const data = await response.json();
    typingIndicator.style.display = "none";
    
    // Log response token usage if available
    if (data.usageMetadata) {
      console.log(`[Token Usage] Prompt tokens: ${data.usageMetadata.promptTokenCount || 'N/A'}`);
      console.log(`[Token Usage] Response tokens: ${data.usageMetadata.candidatesTokenCount || 'N/A'}`);
      console.log(`[Token Usage] Total tokens: ${data.usageMetadata.totalTokenCount || 'N/A'}`);
    }
    
    if (data.candidates?.[0]?.content?.parts) {
      const botResponse = data.candidates[0].content.parts[0].text;
      
      conversationHistory.push({
        role: "model",
        parts: [{ text: botResponse }]
      });
      
      addMessage("bot", botResponse);
      
      try {
        if (context) {
          updateQuickReplies(context);
        } else {
          const combinedText = message.toLowerCase() + " " + botResponse.toLowerCase();
          detectContextAndUpdateReplies(combinedText);
        }
      } catch (replyError) {
        console.error("Error updating quick replies:", replyError);
      }
    } else if (data.error) {
      console.error("API Error:", data.error);
      console.error("Full error details:", JSON.stringify(data.error, null, 2));
      console.error("Response status:", response.status);
      
      // Check if quota exceeded (429) or resource exhausted
      const errorMessage = data.error.message || '';
      const errorCode = data.error.code || response.status;
      
      if (errorCode === 429 || errorMessage.toLowerCase().includes('quota') || 
          errorMessage.toLowerCase().includes('resource_exhausted') ||
          errorMessage.toLowerCase().includes('rate limit')) {
        addMessage("bot", "Whew! My brain needs a quick coffee break ☕ I've been chatting a lot today! Mind trying again in a few minutes? Meanwhile, feel free to explore the kiosk features!");
      } else {
        // Other API errors
        addMessage("bot", "Hmm, something's not quite right on my end. Give me a moment and try again?");
      }
    } else {
      addMessage("bot", "Hmm, I didn't quite catch that. Mind rephrasing?");
    }
  } catch (error) {
    typingIndicator.style.display = "none";
    console.error("Connection Error:", error);
    
    if (conversationHistory.length > 0 && 
        conversationHistory[conversationHistory.length - 1].role === "user") {
      conversationHistory.pop();
    }
    
    addMessage("bot", "Oops! Internet trouble on my end. Check your connection and let's try again!");
  }
}

function detectContextAndUpdateReplies(text) {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes("lost") || lowerText.includes("missing") || 
      lowerText.includes("found") || lowerText.includes("theft")) {
    updateQuickReplies("lost");
  } else if (lowerText.includes("sunrise")) {
    updateQuickReplies("sunrise");
  } else if (lowerText.includes("sunset")) {
    updateQuickReplies("sunset");
  } else if (lowerText.includes("hotel") || lowerText.includes("stay")) {
    updateQuickReplies("hotels");
  } else if (lowerText.includes("emergency") || lowerText.includes("police") || 
             lowerText.includes("ambulance")) {
    updateQuickReplies("emergency");
  } else if (lowerText.includes("monument") || lowerText.includes("statue") || 
             lowerText.includes("memorial")) {
    updateQuickReplies("monuments");
  } else if (lowerText.includes("transport") || lowerText.includes("bus") || 
             lowerText.includes("train")) {
    updateQuickReplies("transport");
  } else if (lowerText.includes("beach") || lowerText.includes("temple") || 
             lowerText.includes("church")) {
    updateQuickReplies("kanyakumari");
  }
}

function addMessage(sender, text) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;
  
  const avatar = document.createElement("div");
  avatar.className = `message-avatar ${sender}-avatar`;
  avatar.textContent = sender === "user" ? "👤" : "";
  
  const content = document.createElement("div");
  content.className = "message-content";
  content.innerHTML = formatMessage(text);
  
  if (sender === "bot") {
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
  } else {
    messageDiv.appendChild(content);
    messageDiv.appendChild(avatar);
  }
  
  chatBox.insertBefore(messageDiv, typingIndicator);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function formatMessage(text) {
  text = text.replace(
    /(https?:\/\/[^\s]+)/g,
    '<a href="$1" target="_blank" style="color: #A0522D; text-decoration: underline;">$1</a>'
  );
  text = text.replace(/\n/g, "<br>");
  return text;
}

messageInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});

window.addEventListener("DOMContentLoaded", async () => {
  console.log("Initializing kiosk...");
  
  function attachSendButtonListener() {
    const sendButton = document.getElementById("sendButton");
    if (sendButton && !sendButton._listenerAttached) {
      sendButton.addEventListener("click", () => sendMessage());
      sendButton._listenerAttached = true;
    }
  }
  
  attachSendButtonListener();
  const observer = new MutationObserver(() => attachSendButtonListener());
  observer.observe(document.body, { childList: true, subtree: true });
  
  // ✅ SECURE: Load API keys first
  const apiLoaded = await loadAPIConfig();
  if (!apiLoaded) {
    console.error("❌ Failed to load API configuration");
    addMessage("bot", "System configuration error. Please contact support.");
    return;
  }
  
  const configLoaded = await loadConfig();
  if (!configLoaded) {
    console.error("Config failed to load");
    return;
  }
  
  if (!videoPlayer.src || videoPlayer.src === "") {
    videoPlayer.src = "../assets/start.mp4";
  }
  
  videoPlayer.muted = true;
  videoPlayer.load();
  
  const startPlayPromise = videoPlayer.play();
  if (startPlayPromise !== undefined) {
    startPlayPromise
      .then(() => {
        console.log("Start video playing");
        videoPlayer.muted = false;
      })
      .catch(err => {
        console.error("Autoplay prevented:", err);
        videoPlayer.muted = true;
        videoPlayer.play().catch(e => console.error("Muted play failed:", e));
      });
  }
  
  videoPlayer.onended = () => {
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
  };
  
  addMessage("bot", "Hey there! Welcome to Kanyakumari! 😊 I'm Kumari Kavalan, your friendly AI guide. How can I make your visit amazing today?");
  updateQuickReplies("default");
});