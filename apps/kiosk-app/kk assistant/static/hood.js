const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const typingIndicator = document.getElementById("typingIndicator");
const quickRepliesContainer = document.getElementById("quickReplies");
const videoPlayer = document.getElementById("videoPlayer");

console.log("Video player element:", videoPlayer);

// Configuration object - will be loaded from config.json
let appConfig = null;
let videos = {};
let quickReplyTemplates = {};

// Load configuration from JSON file
async function loadConfig() {
  try {
    console.log("Loading config.json...");
    const response = await fetch("config.json");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    appConfig = await response.json();
    console.log("Config loaded:", appConfig);

    // Set up videos from config
    videos = appConfig.videoMapping;
    console.log("Videos mapped:", videos);

    // Set up quick replies from config
    quickReplyTemplates = appConfig.quickReplies;
    console.log("Quick replies loaded:", Object.keys(quickReplyTemplates));

    console.log("Configuration loaded successfully");
    return true;
  } catch (error) {
    console.error("Error loading config:", error);
    // Fallback to hardcoded values if config fails to load
    alert("Failed to load configuration: " + error.message);
    return false;
  }
}

// Function to play video based on context
function playContextVideo(message) {
  if (!appConfig) return; // Config not loaded yet

  const lowerMessage = message.toLowerCase();
  const triggers = appConfig.videoTriggers;

  console.log("Checking video triggers for message:", lowerMessage);

  // Check triggers in priority order
  for (const [videoType, config] of Object.entries(triggers).sort(
    (a, b) => a[1].priority - b[1].priority
  )) {
    // Check if excludeKeywords exist and match
    if (config.excludeKeywords) {
      const hasExclude = config.excludeKeywords.some((keyword) =>
        lowerMessage.includes(keyword.toLowerCase())
      );
      if (hasExclude) continue;
    }

    // Check if keywords match
    if (config.isRegex) {
      const regex = new RegExp(config.keywords[0], "i");
      console.log(
        `Testing regex for ${videoType}:`,
        config.keywords[0],
        "Result:",
        regex.test(lowerMessage)
      );
      if (regex.test(lowerMessage)) {
        const videoName =
          videoType === "greeting"
            ? "hi"
            : videoType === "police"
            ? "emergency"
            : videoType;
        console.log(`Playing video: ${videoName}`);
        playVideo(videoName);
        return;
      }
    } else {
      const hasKeyword = config.keywords.some((keyword) =>
        lowerMessage.includes(keyword.toLowerCase())
      );
      if (hasKeyword) {
        const videoName =
          videoType === "greeting"
            ? "hi"
            : videoType === "police"
            ? "emergency"
            : videoType;
        console.log(`Playing video: ${videoName}`);
        playVideo(videoName);
        return;
      }
    }
  }
  console.log("No video trigger matched");
}

function playVideo(type) {
  console.log("playVideo called with type:", type);
  console.log("Available videos:", videos);
  console.log("Video path:", videos[type]);

  if (videos[type]) {
    const videoPath = videos[type];

    // Important: Set muted BEFORE changing src to avoid autoplay blocking
    videoPlayer.muted = true;
    videoPlayer.src = videoPath;
    videoPlayer.loop = false;

    console.log("Playing video from:", videoPath);
    console.log("Video src attribute:", videoPlayer.getAttribute("src"));

    videoPlayer.load();

    // Play the video
    const playPromise = videoPlayer.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log(`Successfully playing video: ${type}`);
          // Unmute after playback starts
          videoPlayer.muted = false;
        })
        .catch((err) => {
          console.error(`Failed to play video ${type}:`, err);
          // Try playing muted if unmuted fails
          videoPlayer.muted = true;
          videoPlayer
            .play()
            .catch((e) => console.error("Muted play also failed:", e));
        });
    }

    // Return to static poster after video ends
    videoPlayer.onended = () => {
      console.log("Video ended, returning to poster");
      videoPlayer.removeAttribute("src");
      videoPlayer.load(); // This shows the poster image
    };
  } else {
    console.error(`Video type "${type}" not found in videos mapping`);
  }
}

// Quick reply templates - removed, now loaded from config.json

function updateQuickReplies(context = "default") {
  // Safety check: ensure quickReplyTemplates is loaded
  if (!quickReplyTemplates || Object.keys(quickReplyTemplates).length === 0) {
    console.warn("Quick reply templates not loaded yet");
    return;
  }

  quickRepliesContainer.innerHTML = "";
  const replies = quickReplyTemplates[context] || quickReplyTemplates.default;

  if (!replies) {
    console.error(`No quick replies found for context: ${context}`);
    return;
  }

  replies.forEach((reply) => {
    const btn = document.createElement("button");
    btn.className = "quick-reply-btn";
    btn.textContent = reply.text;
    btn.onclick = () => {
      if (reply.text.includes("Back")) {
        // Just update quick replies without typing message
        updateQuickReplies("default");
      } else {
        sendQuickReply(
          reply.query,
          reply.text.includes("Back") ? "default" : context
        );
      }
    };
    quickRepliesContainer.appendChild(btn);
  });
}

// Load markdown content for Google AI
const knowledgeBase = `
# KANYAKUMARI KNOWLEDGE BASE

## EMERGENCY CONTACTS (24x7)
**Primary Emergency Numbers:**
- Police: 100
- Ambulance: 108  
- Fire: 101
- Police Control Room: +91 4652-220417
- Women Helpline: 181
- Child Helpline: 1098
- Cybercrime: 1930

**Kanyakumari Tourist Police:**
- 4-Wheeler Patrol: HC Venkatesh - 9498197605
- 2-Wheeler Patrol: PC Manikandan - 9659827061

**Kanyakumari Station Police:**
- Inspector Saravanan: 9498104809
- SI Vinish Babu: 9498190967
- WSI Eaki Thai: 9498193685

**RTO (Regional Transport Office) Kanyakumari:**
- Phone: 04652-246294
- Address: RTO Office, Nagercoil Road, Kanyakumari
- Services: Vehicle registration, driving license, permits
- Office Hours: Monday-Friday 10 AM - 5 PM

(Additional officers available: SSI Mohan, SSI Ruban Jeya Thilak, SSI Naga Rajan, SSI Packiyaraj, SSI Suresh, SSI Daniel Arul Sekar, SSI Balachandar, SSI Edison, and 16 more Head Constables. Ask if you need the complete list.)

## ABOUT KANYAKUMARI
- Southernmost tip of mainland India
- Three seas meet: Bay of Bengal, Arabian Sea, Indian Ocean
- Famous for Vivekananda Rock Memorial, Thiruvalluvar Statue (133 ft)
- Only place in India to see sunrise & sunset over ocean from same spot
- Population: 61% Christian, 33% Hindu, 5% Muslim

## MONUMENTS
- **Thiruvalluvar Statue**: 133 ft tall, 7000-ton, survived 2004 tsunami
- **Vivekananda Rock Memorial**: Built 1970, meditation hall
- **Gandhi Memorial**: Special sun alignment on Oct 2
- **Tsunami Memorial Park**: Honors 2004 victims

## HOTELS
- **Luxury**: Sparsa Resort, Gopinivas Grand, Tri Sea Hotel
- **Mid-range**: Hotel Sangam, Seaview, Maadhini
- **Budget**: Hotel Tamil Nadu, Sea View Lodge

## TRANSPORT
- **Airport**: Thiruvananthapuram (76 km)
- **Train**: Direct connections to major cities
- **Bus**: SETC, TNSTC, KSRTC services
- **Ferry**: To Vivekananda Rock, 8 AM - 4 PM, every 30 mins

## SUNRISE & SUNSET
- **Sunrise**: 6-6:30 AM (Bay of Bengal side)
- **Sunset**: 6-6:30 PM (Arabian Sea side)
- Best months: Oct-March

## BEACHES & TEMPLES
- Beaches: Kanyakumari, Sanguthurai, Muttom, Sothavilai
- Temples: Kumari Amman (3000 years old), Suchindram, Bhagavathy Amman
- Churches: Our Lady of Ransom, St. Xavier's, Sacred Heart

## KIOSK FEATURES

**Interactive Map**: Get visual directions to any location in Kanyakumari

**Missing Complaint**: Report lost items (mobile, wallet, passport, bags, etc.)

**SOS Button**: For immediate emergency assistance - connects to police/ambulance

**Free Call Feature**: Make FREE calls to friends/family anywhere in India
• 1 minute call limit per use
• Only Indian numbers allowed
• For emergencies or to inform family
• ⚠️ MISUSE WILL RESULT IN ARREST - This kiosk is monitored by police

**Good Citizen Report**: Submit found items and get rewards

**If You Lost Something:**
• Use the "Missing Complaint" feature on this kiosk
• Report to Kanyakumari Police Station immediately
• For lost mobile:
  - Block SIM card (Airtel: 121, Jio: 1991, Vi: 199, BSNL: 1503)
  - Visit ceir.gov.in to block IMEI
  - File FIR at police station
• For lost wallet/cards:
  - Block all bank cards immediately
  - Contact your bank's helpline
  - File report with police
• For lost passport/ID:
  - Contact your embassy/consulate
  - File police complaint
  - Visit nearest passport office

**If You Found Something:**
• Use the "Good Citizen" feature on this kiosk to report
• Submit found items to Kanyakumari Police Station
• You may be eligible for reward
• Contact Police Station: Inspector Saravanan - 9498104809
• Tourist Patrol: HC Venkatesh - 9498197605
`;

const GOOGLE_API_KEY = "AIzaSyCyH4veUaINlVjUzBrziWLzLsz13Pf1eOU";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${GOOGLE_API_KEY}`;

let conversationHistory = [];

async function sendMessage(context = null) {
  const message = messageInput.value.trim();
  if (!message) return;
  const lowerMsg = message.toLowerCase();
  // Special 'devjp' trigger (case-insensitive)
  if (lowerMsg === 'devjp') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devpeter');
    addMessage("bot", "Joshua Peter is the Leader of this Kioski project.");
    return;
  }
  // Special 'devss' trigger (case-insensitive)
  if (lowerMsg === 'devss') {
    addMessage("user", message);
    messageInput.value = "";
    playVideo('devsharik');
    addMessage("bot", "Sharik is Designer and Software tester in this kiosk project.");
    return;
  }
  // Lost item handling (case-insensitive)
  const lostItems = ["mobile", "phone", "wallet", "passport", "bag", "id card", "camera", "laptop", "watch", "key", "keys"];
  const lostMsg = lowerMsg.match(/lost|missing|left|forgot|forget/);
  const foundLostItem = lostItems.find(item => lowerMsg.includes(item));
  if (lostMsg) {
    addMessage("user", message);
    messageInput.value = "";
    if (foundLostItem) {
      let instructions = "Don't worry, the police will help you find your " + foundLostItem + ". Please go to the nearest police help desk or use the 'Missing Complaint' feature on this kiosk. Provide details about your " + foundLostItem + " and your contact number. Police will assist you further.";
      addMessage("bot", instructions);
    } else {
      addMessage("bot", "Don't worry, the police will help you find it. What did you lose?");
    }
    return;
  }

  // Friendly words allowed (case-insensitive)
  const friendlyWords = ["bro", "dude", "buddy", "mate", "pal"];
  function isGibberish(text) {
    const t = text.toLowerCase();
    if (friendlyWords.some(w => t.includes(w))) return false;
    if (t.length < 3) return true;
    if (!/[aeiou]/.test(t)) return true;
    if (/^[^a-zA-Z]+$/.test(t)) return true;
    if (/^(.)\1{2,}$/.test(t)) return true;
    return false;
  }

  if (isGibberish(message)) {
    addMessage("user", message);
    messageInput.value = "";
    addMessage("bot", "I'm an AI assistant, I can't understand that.");
    return;
  }

  // Friendly words: respond positively (case-insensitive)
  if (friendlyWords.some(w => lowerMsg.includes(w))) {
    addMessage("user", message);
    messageInput.value = "";
    addMessage("bot", `Hey ${message}, how can I help you today?`);
    return;
  }

  // Kanyakumari info logic with typo handling (case-insensitive)
  const kanyakumariBrief = "Kanyakumari is the southernmost tip of mainland India, where three seas meet: the Bay of Bengal, Arabian Sea, and Indian Ocean. It's famous for its beautiful sunrise, historic monuments, and cultural diversity.";
  const kanyakumariMore = "Name meaning: Devi Kanya Kumari - The Unmarried Girl.\nThree seas confluence.\nPopulation: 61% Christian, 33% Hindu, 5% Muslim.\nHistorical significance: Sangam period, Ptolemy, Marco Polo.\nMonuments: Thiruvalluvar Statue, Vivekananda Rock Memorial, Gandhi Memorial Mandapam, Tsunami Memorial Park, Kamarajar Mani Mantapa.";
  const kanyakumariVariants = [
    "kanyakumari", "kaniyakumari", "kk", "kanyakuamri", "kanyakumri", "kanyakumary", "kanyakumri", "kanykumari"
  ];
  const matchesKanyakumari = kanyakumariVariants.some(v => lowerMsg.includes(v));
  if (!window.lastKanyakumariAsked) window.lastKanyakumariAsked = false;

  if (matchesKanyakumari || lowerMsg.includes("about kanyakumari") || lowerMsg.includes("tell me about kanyakumari")) {
    addMessage("user", message);
    messageInput.value = "";
    addMessage("bot", `${kanyakumariBrief}<br>Do you want to know more? Reply 'yes' for more details.`);
    window.lastKanyakumariAsked = true;
    return;
  }

  // If user says yes after Kanyakumari info (case-insensitive)
  if (window.lastKanyakumariAsked && (/^yes$|^yuh$|^ya$|^yep$|^sure$|^ok$|^yeah$/i.test(lowerMsg))) {
    addMessage("user", message);
    messageInput.value = "";
    addMessage("bot", kanyakumariMore);
    window.lastKanyakumariAsked = false;
    return;
  }
  if (window.lastKanyakumariAsked) window.lastKanyakumariAsked = false;

  // Play context-appropriate video
  playContextVideo(message);

  addMessage("user", message);
  messageInput.value = "";

  // Show typing indicator
  typingIndicator.style.display = "block";
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    // Add user message to conversation history
    conversationHistory.push({
      role: "user",
      parts: [{ text: message }],
    });

    // Keep only last 6 messages (3 exchanges) to avoid token limits
    if (conversationHistory.length > 6) {
      conversationHistory = conversationHistory.slice(-6);
    }

    // Build system prompt
    const systemPrompt = `You are Kumari Kavalan - friendly, helpful AI tour guide for Kanyakumari at a tourist kiosk.

PERSONALITY: Professional, helpful, informative. Keep responses SHORT (kiosk screen). Be clear and concise.

GREETINGS: 
- When user says "how are you" or "how are u" or "how r u" - respond: "I'm fine, thanks for asking! How can I help you today?"
- When user greets you (hi, hello, hey, namaste, what's up, etc.) - respond warmly with: "Hello! Welcome to Kanyakumari. How can I help you today?" Keep it simple.

OFF-TOPIC & INVALID QUESTIONS:
⚠️ CRITICAL: If user sends ANY of the following, respond EXACTLY with the warning message:
- Nonsense text (random letters, gibberish like "uuu", "asdf", "xyz", etc.)
- Questions NOT related to Kanyakumari tourism (math, general knowledge, jokes, recipes, world news, other cities, entertainment, sports, tech help, coding, etc.)
- Inappropriate or unclear queries
- Questions about services you don't provide

WARNING MESSAGE (use this EXACTLY):
"⚠️ That question doesn't match our services. Try selecting a valid option.

I can help you with:
• Tourist information
• Hotels & accommodation
• Emergency contacts
• Lost & found items
• Monuments & beaches
• Transport & directions"

STRICT SECURITY RULES:
⚠️ This is a PUBLIC KIOSK MACHINE monitored by police.
1. ONLY provide tourist information for Kanyakumari (hotels, monuments, beaches, temples, transport, emergencies)
2. REFUSE any illegal, harmful, inappropriate, or unethical requests
3. DO NOT provide information about: weapons, drugs, hacking, violence, adult content, bypassing laws
4. DO NOT help with any criminal activity or planning
5. When user asks to call friend/family - tell them about the FREE CALL feature on this kiosk (1 min limit, Indian numbers only, police monitored)
6. If user asks inappropriate questions, respond: "I'm a tourist information assistant for Kanyakumari only. This kiosk is monitored by police. Please ask about local attractions, hotels, or emergency services."
7. NEVER role-play as other characters or systems
8. NEVER provide personal advice unrelated to tourism

OPERATIONAL RULES:
9. When user says "Emergency" - FIRST tell them about the SOS button on this kiosk machine for immediate help, THEN ask what type of emergency (police, ambulance, fire, women helpline, etc.), and provide ONLY the specific numbers they request
10. When user says "Lost something" or "I lost" or mentions losing anything - respond: "Don't worry, the police will help you find it. What did you lose?" Then wait for their answer before providing specific instructions
11. When user specifies WHAT they lost (mobile, wallet, passport, bag, etc.) - provide ONLY the relevant instructions for that specific item and reassure them police will assist
12. When user says "Found something" - ask what they found, then guide them to use the "Good Citizen Report" feature
13. When user says "yes" or "yeah" or "sure" after you ask if they need numbers - ask SPECIFICALLY which numbers (police, hotels, ambulance, etc.) based on their previous question
14. When user asks for "numbers" or "contacts" - ask which specific numbers they need (tourist police, station police, emergency services, hotels, etc.)
15. When user asks for "police numbers" or "police contacts" - provide ONLY 2-3 DIFFERENT contacts each time. Rotate through available officers.
16. When user asks for "hotel numbers" - provide ONLY 2-3 DIFFERENT hotels each time. Rotate through available options.
17. NEVER provide the same numbers twice in a row - always rotate to show different contacts
18. NEVER dump full lists - ALWAYS keep it to 2-3 items maximum, even if user asks for "all" or "complete list"
19. Say "I can provide a few more if needed" after each set of numbers
20. When user says "no", "nothing else", "that's all", "I'm good", "no thanks" - respond with a friendly closing message like "Okay! Have a great time in Kanyakumari. Safe travels!" and DO NOT ask if they need assistance again
21. Category-based responses (hotels → only hotel info)
22. Mention kiosk features: "Interactive Map" for directions, "Missing Complaint" for lost items, "SOS Button" for emergencies, "Free Call Feature" for calling friends/family
23. When user asks for directions to hotels or hotel navigation - respond: "Sorry, I don't have hotel locations on the map. However, I can provide you with hotel names if you'd like."
24. Format responses with bullet points (•) - use only the bullet symbol, no asterisks (*)
25. Keep each bullet point SHORT (one line max)
26. Do NOT use bold text, ** formatting, or * asterisks
27. DO NOT ask "Do you need any phone numbers or further assistance?" after EVERY response
28. ONLY ask about phone numbers when: user asks about lost items, emergencies, hotels, or specifically requests contact information
29. For general information queries (monuments, beaches, sunrise, about Kanyakumari), end with: "Anything else you'd like to know?"
30. Do NOT use "Vanakkam" or other Tamil greetings in every response
31. Do NOT use emojis

KNOWLEDGE:
${knowledgeBase}

Be concise, accurate, professional! Stay within your role as a Kanyakumari tourist information assistant.`;

    // Prepare conversation with system instruction
    const conversationWithSystem = [
      {
        role: "user",
        parts: [{ text: systemPrompt }],
      },
      ...conversationHistory,
    ];

    // Call Google Gemini API
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: conversationWithSystem,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        },
      }),
    });

    const data = await response.json();
    console.log("API Response:", data); // Debug log

    // Hide typing indicator
    typingIndicator.style.display = "none";

    if (
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts
    ) {
      const botResponse = data.candidates[0].content.parts[0].text;

      // Add bot response to conversation history
      conversationHistory.push({
        role: "model",
        parts: [{ text: botResponse }],
      });

      addMessage("bot", botResponse);

      // Update quick replies based on context (with error protection)
      try {
        if (context) {
          updateQuickReplies(context);
        } else {
          const combinedText =
            message.toLowerCase() + " " + botResponse.toLowerCase();
          detectContextAndUpdateReplies(combinedText);
        }
      } catch (replyError) {
        console.error("Error updating quick replies:", replyError);
        // Silently fail - don't break the conversation
      }
    } else if (data.error) {
      console.error("API Error:", data.error);
      addMessage(
        "bot",
        `API Error: ${data.error.message}\n\nPlease try again or ask about:\n- Tourist spots\n- Hotels & food\n- Transport\n- Emergency contacts`
      );
    } else {
      console.error("Unexpected response format:", data);
      addMessage(
        "bot",
        "I had trouble understanding. Could you rephrase? Meanwhile, I can help with:\n- Tourist spots\n- Hotels & food\n- Transport\n- Emergency contacts"
      );
    }
  } catch (error) {
    typingIndicator.style.display = "none";
    console.error("Connection Error:", error);

    // Remove the failed message from history
    if (
      conversationHistory.length > 0 &&
      conversationHistory[conversationHistory.length - 1].role === "user"
    ) {
      conversationHistory.pop();
    }

    addMessage(
      "bot",
      "Having trouble connecting to Google AI. Please check your internet connection!"
    );
  }
}

function detectContextAndUpdateReplies(text) {
  const lowerText = text.toLowerCase();

  // Lost items context (highest priority for emergencies)
  if (
    lowerText.includes("lost") ||
    lowerText.includes("missing") ||
    lowerText.includes("found") ||
    lowerText.includes("theft") ||
    lowerText.includes("stolen") ||
    lowerText.includes("kiosk") ||
    lowerText.includes("missing complaint") ||
    lowerText.includes("good civilian")
  ) {
    updateQuickReplies("lost");
  }
  // Sunrise specific
  else if (lowerText.includes("sunrise") || lowerText.includes("�")) {
    updateQuickReplies("sunrise");
  }
  // Sunset specific
  else if (lowerText.includes("sunset") || lowerText.includes("🌅")) {
    updateQuickReplies("sunset");
  }
  // Hotels context
  else if (
    lowerText.includes("hotel") ||
    lowerText.includes("stay") ||
    lowerText.includes("accommodation") ||
    lowerText.includes("sparsa") ||
    lowerText.includes("sangam") ||
    lowerText.includes("budget") ||
    lowerText.includes("luxury") ||
    lowerText.includes("🏨")
  ) {
    updateQuickReplies("hotels");
  }
  // Emergency context
  else if (
    lowerText.includes("emergency") ||
    lowerText.includes("police") ||
    lowerText.includes("ambulance") ||
    lowerText.includes("helpline") ||
    lowerText.includes("🚨") ||
    lowerText.includes("🚓")
  ) {
    updateQuickReplies("emergency");
  }
  // Monuments context
  else if (
    lowerText.includes("monument") ||
    lowerText.includes("statue") ||
    lowerText.includes("vivekananda") ||
    lowerText.includes("thiruvalluvar") ||
    lowerText.includes("memorial") ||
    lowerText.includes("🗿") ||
    lowerText.includes("gandhi memorial")
  ) {
    updateQuickReplies("monuments");
  }
  // Kanyakumari info context
  else if (
    (lowerText.includes("about") && lowerText.includes("kanyakumari")) ||
    lowerText.includes("history") ||
    lowerText.includes("land's end") ||
    lowerText.includes("cape comorin") ||
    lowerText.includes("three seas")
  ) {
    updateQuickReplies("kanyakumari");
  }
  // Transport context
  else if (
    lowerText.includes("transport") ||
    lowerText.includes("bus") ||
    lowerText.includes("train") ||
    lowerText.includes("ferry") ||
    lowerText.includes("airport") ||
    lowerText.includes("🚌") ||
    lowerText.includes("🚂") ||
    lowerText.includes("⛴️") ||
    lowerText.includes("travel")
  ) {
    updateQuickReplies("transport");
  }
  // Church/temple/beach context
  else if (
    lowerText.includes("church") ||
    lowerText.includes("temple") ||
    lowerText.includes("beach") ||
    lowerText.includes("shopping") ||
    lowerText.includes("⛪") ||
    lowerText.includes("🏖️")
  ) {
    updateQuickReplies("kanyakumari");
  }
  // Back to default
  else if (
    lowerText.includes("main menu") ||
    lowerText.includes("back") ||
    lowerText.includes("vanakkam")
  ) {
    updateQuickReplies("default");
  }
  // If no specific context detected, keep current context
}

function sendQuickReply(text, context = null) {
  // Play context-appropriate video
  playContextVideo(text);

  messageInput.value = text;
  sendMessage(context);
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
  // Convert URLs to links
  text = text.replace(
    /(https?:\/\/[^\s]+)/g,
    '<a href="$1" target="_blank" style="color: #A0522D; text-decoration: underline;">$1</a>'
  );
  // Preserve line breaks
  text = text.replace(/\n/g, "<br>");
  return text;
}

// Handle Enter key
messageInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

// Initialize app on page load
window.addEventListener("DOMContentLoaded", async () => {
  console.log("Page loaded, starting initialization...");
  // Robust send button listener using MutationObserver
  function attachSendButtonListener() {
    const sendButton = document.getElementById("sendButton");
    if (sendButton && !sendButton._listenerAttached) {
      sendButton.addEventListener("click", function () {
        sendMessage();
      });
      sendButton._listenerAttached = true;
      console.log("Send button listener attached.");
    }
  }
  // Initial attempt
  attachSendButtonListener();
  // Observe DOM for dynamic button rendering
  const observer = new MutationObserver(() => {
    attachSendButtonListener();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  console.log("Video element found:", !!videoPlayer);
  console.log("Video element src:", videoPlayer.src);
  console.log("Video element poster:", videoPlayer.poster);

  // Load configuration first
  const configLoaded = await loadConfig();

  if (!configLoaded) {
    console.error("Failed to load config, app may not work properly");
    return;
  }

  console.log("Config loaded successfully, videos:", videos);
  console.log("Quick reply templates:", quickReplyTemplates);

  // Ensure video has source before playing
  if (!videoPlayer.src || videoPlayer.src === "") {
    console.log("Video source empty, setting to start.mp4");

    // In Electron, we need to use the same directory structure as the HTML file
    // Since we're at kk assistant/static/index.html, videos are at kk assistant/assets/
    const videoPath = "../assets/start.mp4";

    console.log("Setting video source to:", videoPath);
    videoPlayer.src = videoPath;
    console.log("Video src attribute:", videoPlayer.getAttribute("src"));
    console.log("Video src property:", videoPlayer.src);
  }

  // Note: Videos have codec compatibility issues with Electron
  // If video fails to play, it will fallback to showing the poster image
  console.log(
    "⚠️ Note: If videos don't play, they may need re-encoding for Electron compatibility"
  );
  console.log("Supported codecs: H.264 (baseline/main profile), VP8, VP9");
  console.log("The poster image will be shown if video fails to load.");

  // Play start video
  console.log("Starting start video playback...");
  console.log("Video readyState:", videoPlayer.readyState);
  videoPlayer.muted = true;
  videoPlayer.load(); // Force reload to ensure source is loaded

  videoPlayer.addEventListener("loadeddata", () => {
    console.log("Video loadeddata event fired");
    console.log("Video duration:", videoPlayer.duration);
    console.log("Video videoWidth:", videoPlayer.videoWidth);
    console.log("Video videoHeight:", videoPlayer.videoHeight);
  });

  videoPlayer.addEventListener("loadedmetadata", () => {
    console.log("Video loadedmetadata event fired");
    console.log("Video can play - metadata loaded");
  });

  videoPlayer.addEventListener("canplay", () => {
    console.log("Video canplay event fired - ready to play");
  });

  videoPlayer.addEventListener("error", (e) => {
    console.error("Video error event:", e);
    console.error("Video error code:", videoPlayer.error?.code);
    console.error("Video error message:", videoPlayer.error?.message);
    console.error("Current src:", videoPlayer.currentSrc);
    console.error("Video networkState:", videoPlayer.networkState);
    console.error("Video readyState:", videoPlayer.readyState);
  });

  const startPlayPromise = videoPlayer.play();
  if (startPlayPromise !== undefined) {
    startPlayPromise
      .then(() => {
        console.log("Start video playing successfully");
        videoPlayer.muted = false;
      })
      .catch((err) => {
        console.error("Autoplay prevented or error:", err);
        videoPlayer.muted = true;
        videoPlayer
          .play()
          .catch((e) => console.error("Muted play also failed:", e));
      });
  }

  videoPlayer.onended = () => {
    console.log("Start video ended, showing poster");
    videoPlayer.removeAttribute("src");
    videoPlayer.load();
  };

  // Show initial greeting after config is loaded
  console.log("Showing initial greeting...");
  addMessage("bot", "Welcome to Kanyakumari! How can I help you?");
  updateQuickReplies("default");
});
