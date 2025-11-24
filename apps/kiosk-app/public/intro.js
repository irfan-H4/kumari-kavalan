/**
 * Intro Splash Page - Dismissal Handler
 * Handles click/tap/keyboard to transition from intro to home
 */

(function () {
  "use strict";

  // Wait for DOM to be ready
  function onReady(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  onReady(function () {
    const introView = document.getElementById("view-intro");
    const homeView = document.getElementById("view-home");

    if (!introView || !homeView) {
      console.error("Intro: Missing required elements", {
        introView,
        homeView,
      });
      return;
    }

    console.log("Intro: Initialized successfully");

    let isDismissed = false; // Tracks first dismissal but will no longer block subsequent taps

    // Check if URL has a hash pointing to a specific view (e.g., #view-home)
    // If so, skip intro and go directly to that view
    const hash = window.location.hash;
    if (hash && hash.startsWith("#view-") && hash !== "#view-intro") {
      const targetView = document.getElementById(hash.substring(1));
      if (targetView) {
        console.log("Intro: Navigating directly to", hash);
        isDismissed = true;

        // Hide intro
        introView.classList.remove("active");
        introView.setAttribute("aria-hidden", "true");
        introView.style.display = "none";

        // Show target view
        targetView.classList.add("active");
        targetView.setAttribute("aria-hidden", "false");

        // Update App.current if it exists
        if (window.App && typeof window.App.current !== "undefined") {
          window.App.current = hash.substring(1);
        }

        // Reset inactivity monitor
        if (window.App && window.App.inactivityMonitor) {
          window.App.inactivityMonitor.lastActivity = Date.now();
        }

        return; // Exit early, don't set up intro dismissal handlers
      }
    }

    // Ensure intro is visible on first load
    console.log("Intro: Ensuring intro page is visible");
    introView.classList.add("active");
    introView.setAttribute("aria-hidden", "false");
    introView.style.display = "";

    // Ensure home is hidden
    homeView.classList.remove("active");
    homeView.setAttribute("aria-hidden", "true");

    // Track if we're currently processing a dismissal to prevent double-triggering
    let isDismissing = false;

    // Dismiss intro and show home
    function dismissIntro() {
      // Prevent double-triggering from touchstart + click events
      if (isDismissing) {
        console.log("Intro: Already dismissing, ignoring duplicate event");
        return;
      }

      isDismissing = true;
      console.log("Intro: Navigating to home");
      isDismissed = true;

      // Force hide intro immediately to prevent "dead tap" feel
      introView.classList.remove("active");
      introView.setAttribute("aria-hidden", "true");
      introView.style.display = "none";

      // Use existing App.show if available for consistency; fallback to manual toggle
      if (window.App && typeof window.App.show === "function") {
        try {
          window.App.show("view-home");
        } catch (e) {
          console.warn("Intro: App.show failed, falling back", e);
          homeView.classList.add("active");
          homeView.setAttribute("aria-hidden", "false");
        }
      } else {
        homeView.classList.add("active");
        homeView.setAttribute("aria-hidden", "false");
      }

      // Ensure App.current reflects home view
      if (window.App && typeof window.App.current !== "undefined") {
        window.App.current = "view-home";
      }

      // Reset inactivity monitor timestamp so immediate re-idle timing starts fresh
      if (window.App && window.App.inactivityMonitor) {
        window.App.inactivityMonitor.lastActivity = Date.now();
      }

      console.log("Intro: Tap -> Home complete", {
        appCurrent: window.App && window.App.current,
      });

      // Reset the dismissing flag after a short delay to allow for re-activation
      setTimeout(() => {
        isDismissing = false;
      }, 500);
    }

    // Allow intro to be re-shown when App.show() is called
    // This resets the isDismissed flag when intro becomes active again
    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.attributeName === "class") {
          if (introView.classList.contains("active")) {
            // Always clear the flags when intro reappears
            if (isDismissed) {
              console.log(
                "Intro: Re-activated, clearing dismissed flag for repeat tap navigation"
              );
              isDismissed = false;
              isDismissing = false;
            }
          }
        }
      });
    });
    observer.observe(introView, { attributes: true });

    // Handle touch events (for touch screens)
    introView.addEventListener(
      "touchstart",
      (e) => {
        // Prevent default to stop ghost click from firing
        e.preventDefault();
        dismissIntro();
      },
      { passive: false } // Changed to false so we can preventDefault
    );

    // Handle click events (for mouse)
    introView.addEventListener(
      "click",
      (e) => {
        dismissIntro();
      },
      false
    );

    // Keyboard support (Enter, Space, Tab)
    document.addEventListener(
      "keydown",
      function (event) {
        if (!isDismissed && introView.classList.contains("active")) {
          if (
            event.key === "Enter" ||
            event.key === " " ||
            event.key === "Tab"
          ) {
            event.preventDefault();
            dismissIntro();
          }
        }
      },
      false
    );

    // Removed auto-dismiss: only user interaction (tap/click/swipe/Enter/Space/Tab) will dismiss.
  });
})();
