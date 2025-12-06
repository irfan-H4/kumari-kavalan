/**
 * Emergency Caller Module - MSG91 Voice API Integration
 * Handles emergency call requests via backend server
 * 
 * Features:
 * - Initiates calls through kiosk backend
 * - Real-time call status updates
 * - Rate limiting and error handling
 * - UI status indicators (Dialing, Connected, Failed)
 */

(function(window) {
  'use strict';

  // Backend API configuration
  const BACKEND_URL = 'https://kiosk-backend-production-6b2e.up.railway.app';
  
  // Call status constants
  const CALL_STATUS = {
    IDLE: 'idle',
    DIALING: 'dialing',
    CONNECTED: 'connected',
    FAILED: 'failed',
    RATE_LIMITED: 'rate_limited'
  };

  /**
   * EmergencyCaller class
   * Manages emergency call lifecycle
   */
  class EmergencyCaller {
    constructor() {
      this.currentStatus = CALL_STATUS.IDLE;
      this.lastCallTimestamp = null;
      this.callId = null;
      this.statusUpdateInterval = null;
      this.callMode = 'backend'; // 'backend' or 'android_device'
    }

    /**
     * Check if backend server is available
     * @returns {Promise<boolean>}
     */
    async checkBackendHealth() {
      try {
        const response = await fetch(`${BACKEND_URL}/health`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        if (!response.ok) {
          throw new Error('Backend health check failed');
        }

        const data = await response.json();
        console.log('[EmergencyCaller] Backend health:', data);
        
        if (!data.msg91Configured) {
          console.warn('[EmergencyCaller] MSG91 not configured on backend');
          return false;
        }

        return true;
      } catch (error) {
        console.error('[EmergencyCaller] Backend unreachable:', error);
        return false;
      }
    }

    /**
     * Validate phone number (Indian format)
     * @param {string} phoneNumber
     * @returns {boolean}
     */
    validatePhoneNumber(phoneNumber) {
      const cleaned = phoneNumber.toString().replace(/\D/g, '');
      const regex = /^[6-9]\d{9}$/;
      return regex.test(cleaned);
    }

    /**
     * Check if rate limit allows new call
     * @returns {boolean}
     */
    isRateLimited() {
      if (!this.lastCallTimestamp) {
        return false;
      }

      const timeSinceLastCall = Date.now() - this.lastCallTimestamp;
      const rateLimitWindow = 60 * 1000; // 1 minute

      return timeSinceLastCall < rateLimitWindow;
    }

    /**
     * Get remaining rate limit time
     * @returns {number} Seconds remaining
     */
    getRateLimitRemaining() {
      if (!this.lastCallTimestamp) {
        return 0;
      }

      const timeSinceLastCall = Date.now() - this.lastCallTimestamp;
      const rateLimitWindow = 60 * 1000; // 1 minute
      const remaining = Math.max(0, rateLimitWindow - timeSinceLastCall);

      return Math.ceil(remaining / 1000);
    }

    /**
     * Update UI status display
     * @param {string} status - One of CALL_STATUS constants
     * @param {string} message - Status message
     */
    updateStatusUI(status, message) {
      this.currentStatus = status;

      // Find status display element
      const statusDisplay = document.getElementById('emergency-call-status');
      if (!statusDisplay) {
        console.warn('[EmergencyCaller] Status display element not found');
        return;
      }

      // Update status text
      statusDisplay.textContent = message;

      // Remove all status classes
      statusDisplay.classList.remove('status-idle', 'status-dialing', 'status-connected', 'status-failed', 'status-rate-limited');

      // Add current status class
      statusDisplay.classList.add(`status-${status}`);

      console.log(`[EmergencyCaller] Status: ${status} - ${message}`);
    }

    /**
     * Initiate emergency call
     * @param {Object} callData - Call request data
     * @returns {Promise<Object>}
     */
    async makeCall(callData) {
      const {
        phoneNumber,
        callerName,
        kioskId,
        emergencyType
      } = callData;

      // Validate phone number
      if (!this.validatePhoneNumber(phoneNumber)) {
        throw new Error('Invalid phone number. Must be a 10-digit Indian mobile number starting with 6-9.');
      }

      // Check rate limit
      if (this.isRateLimited()) {
        const remaining = this.getRateLimitRemaining();
        this.updateStatusUI(
          CALL_STATUS.RATE_LIMITED,
          `Please wait ${remaining} seconds before making another call`
        );
        throw new Error(`Rate limit: Please wait ${remaining} seconds`);
      }

      // If using Android device mode, place call via ADB through Electron
      if (this.callMode === 'android_device' && window.electronAPI && typeof window.electronAPI.makeDeviceCall === 'function') {
        try {
          this.updateStatusUI(CALL_STATUS.DIALING, 'Dialing via connected Android device...');
          const result = await window.electronAPI.makeDeviceCall(phoneNumber);
          if (!result || !result.success) {
            throw new Error(result && result.error ? result.error : 'Failed to dial via device');
          }
          this.lastCallTimestamp = Date.now();
          this.updateStatusUI(CALL_STATUS.CONNECTED, 'Call initiated on device. Use system mic/speakers.');
          return { mode: 'android_device', phoneNumber };
        } catch (error) {
          this.updateStatusUI(CALL_STATUS.FAILED, `Device call failed: ${error.message}`);
          throw error;
        }
      }

      // Otherwise, use backend MSG91 flow
      const backendAvailable = await this.checkBackendHealth();
      if (!backendAvailable) {
        this.updateStatusUI(
          CALL_STATUS.FAILED,
          'Emergency call service is currently unavailable'
        );
        throw new Error('Backend server unavailable');
      }

      try {
        // Update UI to dialing
        this.updateStatusUI(CALL_STATUS.DIALING, 'Dialing... Please wait');

        // Make API request
        const response = await fetch(`${BACKEND_URL}/call-parent`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            phone: phoneNumber,
            callerName: callerName || 'Kiosk User',
            kioskId: kioskId || 'KIOSK_UNKNOWN',
            emergencyType: emergencyType || 'General'
          })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Failed to initiate call');
        }

        // Success - update status
        this.callId = result.data.callId;
        this.lastCallTimestamp = Date.now();

        this.updateStatusUI(
          CALL_STATUS.CONNECTED,
          'Call initiated successfully! The recipient will receive the call shortly.'
        );

        console.log('[EmergencyCaller] Call initiated:', result.data);

        return result.data;

      } catch (error) {
        console.error('[EmergencyCaller] Call failed:', error);
        
        this.updateStatusUI(
          CALL_STATUS.FAILED,
          `Call failed: ${error.message}`
        );

        throw error;
      }
    }

    /**
     * Reset call state
     */
    reset() {
      this.currentStatus = CALL_STATUS.IDLE;
      this.callId = null;
      
      if (this.statusUpdateInterval) {
        clearInterval(this.statusUpdateInterval);
        this.statusUpdateInterval = null;
      }

      // Reset UI
      const statusDisplay = document.getElementById('emergency-call-status');
      if (statusDisplay) {
        statusDisplay.textContent = '';
        statusDisplay.className = 'call-status';
      }
    }

    /**
     * Set call mode
     * @param {'backend'|'android_device'} mode
     */
    setMode(mode) {
      if (mode !== 'backend' && mode !== 'android_device') return;
      this.callMode = mode;
    }
  }

  // Create global instance
  window.EmergencyCaller = new EmergencyCaller();

  console.log('[EmergencyCaller] Module loaded successfully');

})(window);
