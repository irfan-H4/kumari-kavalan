// OSK for AI Assistant (English Only, No Special Characters)
(function () {
  // US physical keyboard reference
  const US_BK = [
    "`",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "-",
    "=",
    "",
    "",
    "",
    "q",
    "w",
    "e",
    "r",
    "t",
    "y",
    "u",
    "i",
    "o",
    "p",
    "[",
    "]",
    "\\",
    "",
    "",
    "",
    "a",
    "s",
    "d",
    "f",
    "g",
    "h",
    "j",
    "k",
    "l",
    ";",
    "'",
    "",
    "",
    "",
    "",
    "",
    "",
    "\\",
    "z",
    "x",
    "c",
    "v",
    "b",
    "n",
    "m",
    ",",
    ".",
    "/",
    "",
    "",
    "",
    "",
    "",
    " ",
    "~",
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    ")",
    "_",
    "+",
    "",
    "",
    "",
    "Q",
    "W",
    "E",
    "R",
    "T",
    "Y",
    "U",
    "I",
    "O",
    "P",
    "{",
    "}",
    "|",
    "",
    "",
    "",
    "A",
    "S",
    "D",
    "F",
    "G",
    "H",
    "J",
    "K",
    "L",
    ":",
    '"',
    "",
    "",
    "",
    "",
    "",
    "",
    "|",
    "Z",
    "X",
    "C",
    "V",
    "B",
    "N",
    "M",
    "<",
    ">",
    "?",
    "",
    "",
    "",
    "",
    "",
    " ",
  ];
  const US_BLOCK_LEN = US_BK.indexOf("~");

  function indicesForKeys(keys) {
    const def = US_BK.slice(0, US_BLOCK_LEN);
    return keys.map((k) => def.indexOf(k));
  }

  const NUM_KEYS = [
    "`",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "-",
    "=",
  ];
  const ROW1_KEYS = [
    "q",
    "w",
    "e",
    "r",
    "t",
    "y",
    "u",
    "i",
    "o",
    "p",
    "[",
    "]",
    "\\",
  ];
  const ROW2_KEYS = ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"];
  const ROW3_KEYS = ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"];
  const NUM_IDX = indicesForKeys(NUM_KEYS);
  const ROW1_IDX = indicesForKeys(ROW1_KEYS);
  const ROW2_IDX = indicesForKeys(ROW2_KEYS);
  const ROW3_IDX = indicesForKeys(ROW3_KEYS);

  const US_KLS_DEFAULT = [
    "`",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "-",
    "=",
    "",
    "",
    "",
    "q",
    "w",
    "e",
    "r",
    "t",
    "y",
    "u",
    "i",
    "o",
    "p",
    "[",
    "]",
    "\\",
    "",
    "",
    "",
    "a",
    "s",
    "d",
    "f",
    "g",
    "h",
    "j",
    "k",
    "l",
    ";",
    "'",
    "",
    "",
    "",
    "",
    "",
    "",
    "\\",
    "z",
    "x",
    "c",
    "v",
    "b",
    "n",
    "m",
    ",",
    ".",
    "/",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const US_KLS_SHIFT = [
    "~",
    "!",
    "@",
    "#",
    "$",
    "%",
    "^",
    "&",
    "*",
    "(",
    ")",
    "_",
    "+",
    "",
    "",
    "",
    "Q",
    "W",
    "E",
    "R",
    "T",
    "Y",
    "U",
    "I",
    "O",
    "P",
    "{",
    "}",
    "|",
    "",
    "",
    "",
    "A",
    "S",
    "D",
    "F",
    "G",
    "H",
    "J",
    "K",
    "L",
    ":",
    '"',
    "",
    "",
    "",
    "",
    "",
    "",
    "|",
    "Z",
    "X",
    "C",
    "V",
    "B",
    "N",
    "M",
    "<",
    ">",
    "?",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  function buildRowsFromKLS(d, s) {
    const num = NUM_IDX.map((i) => d[i] || "");
    const row1 = ROW1_IDX.map((i) => d[i] || "");
    const row2 = ROW2_IDX.map((i) => d[i] || "");
    const row3 = ROW3_IDX.map((i) => d[i] || "");
    const sNum = NUM_IDX.map((i) => s[i] || "");
    const s1 = ROW1_IDX.map((i) => s[i] || "");
    const s2 = ROW2_IDX.map((i) => s[i] || "");
    const s3 = ROW3_IDX.map((i) => s[i] || "");
    return {
      rows: [
        [...num, "⌫"],
        [...row1],
        [...row2, "⏎"],
        ["⇧", ...row3, "⇧"],
        ["123", " ", "Hide"],
      ],
      shift: [
        [...sNum, "⌫"],
        [...s1],
        [...s2, "⏎"],
        ["⇧", ...s3, "⇧"],
        ["123", " ", "Hide"],
      ],
    };
  }

  const layout = buildRowsFromKLS(US_KLS_DEFAULT, US_KLS_SHIFT);

  // Numeric layout (simplified)
  const numericLayout = {
    rows: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "⌫"],
      ["@", "#", "$", "%", "&", "*", "(", ")", "_", "+", "=", "⏎"],
      ["⇧", "~", "`", "|", "/", "\\", ":", ";", '"', "'", ".", "⇧"],
      ["ABC", " ", "Hide"],
    ],
  };

  // Build DOM
  const osk = document.createElement("div");
  osk.id = "osk";
  osk.className = "osk osk-hidden";
  osk.innerHTML = `
    <div class="osk-header">
      <div id="osk-title">English Keyboard</div>
      <button id="osk-hide" type="button" aria-label="Close">✕</button>
    </div>
    <div class="osk-body"></div>
  `;
  document.body.appendChild(osk);

  const body = osk.querySelector(".osk-body");
  const hideBtn = osk.querySelector("#osk-hide");

  let shiftOn = false;
  let shiftLocked = false;
  let symbolLayer = false;
  let activeInput = null;
  let backspaceTimer = null;
  let backspaceInterval = null;
  let backspaceHeld = false;

  // Validation: Allow only English letters, numbers, spaces, and basic punctuation.
  // Disallow "special characters" as requested (interpreting as complex symbols).
  // We will allow basic punctuation for chat (.,?!).
  const ALLOWED_PATTERN = /^[a-zA-Z0-9\s.,?!'"-]+$/;

  function getRows() {
    if (symbolLayer) return numericLayout.rows;
    return shiftOn ? layout.shift : layout.rows;
  }

  function render() {
    body.innerHTML = "";
    getRows().forEach((row) => {
      const r = document.createElement("div");
      r.className = "osk-row";
      row.forEach((key) => {
        const k = document.createElement("button");
        k.type = "button";
        k.className = "osk-key";
        k.textContent = key === "⇧" && shiftLocked ? "Caps" : key;
        if (key === " ") k.classList.add("space");
        if (key === "⌫") k.classList.add("backspace");
        if (key === "⇧") {
          k.classList.add("shift");
          if (shiftOn) k.classList.add("active");
        }
        if (key === "⏎") k.classList.add("enter");
        attachKeyHandlers(k, key);
        r.appendChild(k);
      });
      body.appendChild(r);
    });
  }

  function insertAtCursor(el, text) {
    if (!el) return;

    // Validation check
    if (!ALLOWED_PATTERN.test(text) && text !== "\n") {
      // Block special characters
      return;
    }

    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const current = el.value || "";
    const nextVal = current.slice(0, start) + text + current.slice(end);
    el.value = nextVal;
    const pos = start + text.length;
    el.selectionStart = el.selectionEnd = pos;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function handleKey(key) {
    if (!activeInput) return;
    switch (key) {
      case "⌫": {
        const start = activeInput.selectionStart ?? activeInput.value.length;
        const end = activeInput.selectionEnd ?? activeInput.value.length;
        if (start === end && start > 0) {
          activeInput.value =
            activeInput.value.slice(0, start - 1) +
            activeInput.value.slice(end);
          activeInput.selectionStart = activeInput.selectionEnd = start - 1;
        } else {
          activeInput.value =
            activeInput.value.slice(0, start) + activeInput.value.slice(end);
          activeInput.selectionStart = activeInput.selectionEnd = start;
        }
        activeInput.dispatchEvent(new Event("input", { bubbles: true }));
        break;
      }
      case "⏎": {
        // For chat input, Enter usually sends.
        // We can trigger the send button click.
        const sendBtn = activeInput.parentElement.querySelector("button");
        if (sendBtn) sendBtn.click();
        hide();
        break;
      }
      case "⇧":
        shiftOn = !shiftOn;
        if (!shiftOn) shiftLocked = false;
        render();
        break;
      case "123":
        symbolLayer = true;
        shiftOn = false;
        render();
        break;
      case "ABC":
        symbolLayer = false;
        shiftOn = false;
        render();
        break;
      case "Hide":
        hide();
        break;
      default:
        insertAtCursor(activeInput, key);
        if (shiftOn && !shiftLocked && !symbolLayer) {
          shiftOn = false;
          render();
        }
    }
    activeInput.focus();
  }

  function show() {
    osk.classList.remove("osk-hidden");
    document.documentElement.classList.add("osk-open");

    // Scroll page to bring input above keyboard
    setTimeout(() => {
      if (activeInput) {
        // Scroll the entire page to position input above keyboard
        const inputRect = activeInput.getBoundingClientRect();
        const oskHeight = 340; // Approximate keyboard height
        const viewportHeight = window.innerHeight;
        const targetScroll =
          window.scrollY +
          inputRect.bottom -
          (viewportHeight - oskHeight) +
          100;

        window.scrollTo({
          top: Math.max(0, targetScroll),
          behavior: "smooth",
        });
      }

      // Also scroll chat to bottom
      const chatBox = document.getElementById("chatBox");
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    }, 100);
  }

  function hide() {
    osk.classList.add("osk-hidden");
    document.documentElement.classList.remove("osk-open");
  }

  hideBtn.addEventListener("click", hide);

  function startBackspaceRepeat() {
    backspaceHeld = false;
    clearTimeout(backspaceTimer);
    clearInterval(backspaceInterval);
    backspaceTimer = setTimeout(() => {
      backspaceHeld = true;
      backspaceInterval = setInterval(() => handleKey("⌫"), 40);
    }, 380);
  }

  function finishBackspace() {
    if (!backspaceHeld) handleKey("⌫");
    clearTimeout(backspaceTimer);
    clearInterval(backspaceInterval);
    backspaceTimer = null;
    backspaceInterval = null;
    backspaceHeld = false;
  }

  function attachKeyHandlers(el, key) {
    if (key !== "⌫") {
      el.addEventListener("click", () => handleKey(key));
    }
    if (key === "⌫") {
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        startBackspaceRepeat();
      });
      el.addEventListener("pointerup", finishBackspace);
      el.addEventListener("pointerleave", finishBackspace);
    }
    if (key === "⇧") {
      el.addEventListener("dblclick", (e) => {
        e.preventDefault();
        shiftOn = true;
        shiftLocked = true;
        render();
      });
    }
  }

  // Attach to input
  const input = document.getElementById("messageInput");
  if (input) {
    input.addEventListener("focus", () => {
      activeInput = input;
      show();
    });

    // Prevent physical keyboard special chars if needed, or just rely on OSK
    input.addEventListener("input", (e) => {
      const val = e.target.value;
      // Remove any chars that don't match allowed pattern
      const clean = val
        .split("")
        .filter((c) => ALLOWED_PATTERN.test(c))
        .join("");
      if (val !== clean) {
        e.target.value = clean;
      }
    });
  }

  render();
})();
