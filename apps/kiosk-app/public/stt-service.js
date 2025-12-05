/**
 * Reverie Speech-to-Text Service for Kiosk App
 * Integrates with all 6 languages: English, Tamil, Malayalam, Kannada, Telugu, Hindi
 * Uses window.stt_stream API from reverie-stt.js bundle
 */

class STTService {
  constructor() {
    // ✅ SECURE: API Credentials loaded from main process
    this.apiKey = null; // Will be loaded securely
    this.appId = "com.kumarikavalan_kkpolice";
    
    // State
    this.isListening = false;
    this.activeButton = null;
    this.activeInput = null;
    this.currentLanguage = null;
    
    // Language mapping: App.lang -> Reverie language code
    this.langMap = {
      english: "en",
      tamil: "ta",
      malayalam: "ml",
      kannada: "kn",
      telugu: "te",
      hindi: "hi"
    };
  }

  /**
   * Load API key securely from main process
   */
  async loadAPIKey() {
    try {
      if (window.electronAPI && window.electronAPI.getReverieConfig) {
        const config = await window.electronAPI.getReverieConfig();
        this.apiKey = config.apiKey;
        console.log("✅ Reverie STT API key loaded securely from main process");
        return true;
      } else {
        console.error("❌ electronAPI not available - running outside Electron?");
        return false;
      }
    } catch (error) {
      console.error("Failed to load Reverie API key:", error);
      return false;
    }
  }

  /**
   * Initialize the service and attach listeners to voice buttons
   */
  async init() {
    console.log("STT Service: Initializing...");
    
    // ✅ SECURE: Load API key first
    if (!this.apiKey) {
      const keyLoaded = await this.loadAPIKey();
      if (!keyLoaded) {
        console.error("STT Service: Failed to load API key");
        return;
      }
    }
    
    // Wait for window.stt_stream to be available (max 20 retries = 10 seconds for CDN)
    if (typeof window.stt_stream === 'undefined') {
      if (!this.initRetries) this.initRetries = 0;
      this.initRetries++;
      
      if (this.initRetries > 20) {
        console.error("STT Service: window.stt_stream not available after 10 seconds. CDN may be blocked or slow.");
        return;
      }
      
      console.log(`STT Service: Waiting for CDN to load... (attempt ${this.initRetries}/20)`);
      setTimeout(() => this.init(), 500);
      return;
    }
    
    this.attachListeners();
    console.log("STT Service: Ready - window.stt_stream loaded from CDN");
  }

  /**
   * Attach click listeners to all .voice-btn elements
   */
  attachListeners() {
    const buttons = document.querySelectorAll(".voice-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => this.handleButtonClick(e));
    });
    console.log(`STT Service: Attached listeners to ${buttons.length} voice buttons`);
  }

  /**
   * Handle voice button click
   */
  async handleButtonClick(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const btn = event.currentTarget;
    const inputContainer = btn.closest(".input-container");
    const input = inputContainer ? inputContainer.querySelector("input, textarea") : null;

    if (!input) {
      console.error("STT Service: No input field found");
      return;
    }

    if (this.isListening) {
      // If clicking the same button, stop listening
      if (this.activeButton === btn) {
        await this.stop();
      } else {
        // If clicking a different button, stop current and start new
        await this.stop();
        await this.start(btn, input);
      }
    } else {
      await this.start(btn, input);
    }
  }

  /**
   * Start the STT session
   */
  async start(btn, input) {
    try {
      this.activeButton = btn;
      this.activeInput = input;

      // Visual feedback - add active class
      this.activeButton.classList.add("active");
      
      // Get current language from App
      const currentLang = typeof App !== 'undefined' ? App.lang : 'english';
      const reverieLanguage = this.langMap[currentLang] || "en";
      this.currentLanguage = reverieLanguage;

      console.log(`STT Service: Starting for language ${reverieLanguage} (${currentLang})...`);

      // Initialize STT using window.stt_stream API
      await window.stt_stream.initSTT({
        apikey: this.apiKey,
        appId: this.appId,
        language: reverieLanguage,
        domain: 'generic',
        silence: 1,              // 1 second silence detection
        continuous: 0,           // Stop after silence (0 = false, better for forms)
        logging: true,           // Enable logging
        timeout: 180,            // 3 minutes max
        eventHandler: (event) => this.handleSTTResult(event),
        errorHandler: (error) => this.handleSTTError(error)
      });

      // Start listening
      await window.stt_stream.startSTT();
      this.isListening = true;
      console.log("STT Service: Listening started");

    } catch (error) {
      console.error("STT Service: Error starting session:", error);
      this.cleanup();
    }
  }

  /**
   * Stop the STT session
   */
  async stop() {
    if (!this.isListening) return;

    console.log("STT Service: Stopping...");
    try {
      await window.stt_stream.stopSTT();
    } catch (error) {
      console.error("STT Service: Error stopping session:", error);
    } finally {
      this.cleanup();
    }
  }

  /**
   * Handle STT result events
   */
  handleSTTResult(event) {
    if (!event || !event.data) {
      console.error("STT Service: Invalid event received:", event);
      return;
    }

    console.log("STT Service: Event received:", event.event, event.data);

    if (event.event === "FINAL_RESULT") {
      // User finished speaking - fill input with final result
      if (this.activeInput && event.data) {
        this.activeInput.value = event.data;
        
        // Trigger input event for any validation/listeners
        this.activeInput.dispatchEvent(new Event('input', { bubbles: true }));
        this.activeInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      
      // Auto-stop after final result
      this.stop();
    } 
    else if (event.event === "PARTIAL_RESULTS") {
      // Show real-time transcription
      if (this.activeInput && event.data) {
        this.activeInput.value = event.data;
      }
    }
  }

  /**
   * Handle STT errors
   */
  handleSTTError(error) {
    console.error("STT Service: Error:", error);
    this.cleanup();
  }

  /**
   * Cleanup state after stopping
   */
  cleanup() {
    if (this.activeButton) {
      this.activeButton.classList.remove("active");
    }
    this.isListening = false;
    this.activeButton = null;
    this.activeInput = null;
    this.currentLanguage = null;
    console.log("STT Service: Cleaned up");
  }
}

// Initialize the service when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.sttService = new STTService();
    window.sttService.init();
  });
} else {
  // DOM already loaded
  window.sttService = new STTService();
  window.sttService.init();
}
