// Clean, consolidated OSK implementation (fixed for Prettier)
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

  // KLS arrays (default/shift) for each language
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

  const HI_KLS_DEFAULT = [
    "ॊ",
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
    "ृ",
    "",
    "",
    "",
    "ौ",
    "ै",
    "ा",
    "ी",
    "ू",
    "ब",
    "ह",
    "ग",
    "द",
    "ज",
    "ड",
    "़",
    "ॉ",
    "",
    "",
    "",
    "ो",
    "े",
    "्",
    "ि",
    "ु",
    "प",
    "र",
    "क",
    "त",
    "च",
    "ट",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ॆ",
    "ं",
    "म",
    "न",
    "व",
    "ल",
    "स",
    ",",
    ".",
    "य",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const HI_KLS_SHIFT = [
    "ऒ",
    "ऍ",
    "ॅ",
    "्र",
    "र्",
    "ज्ञ",
    "त्र",
    "क्ष",
    "श्र",
    "(",
    ")",
    "ः",
    "ऋ",
    "",
    "",
    "",
    "औ",
    "ऐ",
    "आ",
    "ई",
    "ऊ",
    "भ",
    "ङ",
    "घ",
    "ध",
    "झ",
    "ढ",
    "ञ",
    "ऑ",
    "",
    "",
    "",
    "ओ",
    "ए",
    "अ",
    "इ",
    "उ",
    "फ",
    "ऱ",
    "ख",
    "थ",
    "छ",
    "ठ",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ऎ",
    "ँ",
    "ण",
    "ऩ",
    "ऴ",
    "ळ",
    "श",
    "ष",
    "।",
    "य़",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  const KN_KLS_DEFAULT = [
    "ೊ",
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
    "ೃ",
    "",
    "",
    "",
    "ೌ",
    "ೈ",
    "ಾ",
    "ೀ",
    "ೂ",
    "ಬ",
    "ಹ",
    "ಗ",
    "ದ",
    "ಜ",
    "ಡ",
    "",
    "\\",
    "",
    "",
    "",
    "ೋ",
    "ೇ",
    "್",
    "ಿ",
    "ು",
    "ಪ",
    "ರ",
    "ಕ",
    "ತ",
    "ಚ",
    "ಟ",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ೆ",
    "ಂ",
    "ಮ",
    "ನ",
    "ವ",
    "ಲ",
    "ಸ",
    ",",
    ".",
    "ಯ",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const KN_KLS_SHIFT = [
    "ಒ",
    "!",
    "@",
    "್ರ",
    "ರ್",
    "ಜ್ಞ",
    "ತ್ರ",
    "ಕ್ಷ",
    "ಶ್ರ",
    "(",
    ")",
    "ಃ",
    "ಋ",
    "",
    "",
    "",
    "ಔ",
    "ಐ",
    "ಆ",
    "ಈ",
    "ಊ",
    "ಭ",
    "ಙ",
    "ಘ",
    "ಧ",
    "ಝ",
    "ಢ",
    "ಞ",
    "",
    "",
    "",
    "",
    "",
    "ಓ",
    "ಏ",
    "ಅ",
    "ಇ",
    "ಉ",
    "ಫ",
    "ಱ",
    "ಖ",
    "ಥ",
    "ಛ",
    "ಠ",
    "",
    "",
    "",
    "",
    "",
    "",
    "ಎ",
    "",
    "ಣ",
    "",
    "",
    "ಳ",
    "ಶ",
    "ಷ",
    "|",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  const TE_KLS_DEFAULT = [
    "ొ",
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
    "ృ",
    "",
    "",
    "",
    "ౌ",
    "ై",
    "ా",
    "ీ",
    "ూ",
    "బ",
    "హ",
    "గ",
    "ద",
    "జ",
    "డ",
    "]",
    "\\",
    "",
    "",
    "",
    "ో",
    "ే",
    "్",
    "ి",
    "ు",
    "ప",
    "ర",
    "క",
    "త",
    "చ",
    "ట",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ె",
    "ం",
    "మ",
    "న",
    "వ",
    "ల",
    "స",
    ",",
    ".",
    "య",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const TE_KLS_SHIFT = [
    "ఒ",
    "!",
    "@",
    "్ర",
    "$",
    "జ్ఞ",
    "త్ర",
    "క్ష",
    "శ్ర",
    "(",
    ")",
    "ః",
    "ఋ",
    "",
    "",
    "",
    "ఔ",
    "ఐ",
    "ఆ",
    "ఈ",
    "ఊ",
    "భ",
    "ఙ",
    "ఘ",
    "ధ",
    "ఝ",
    "ఢ",
    "ఞ",
    "|",
    "",
    "",
    "",
    "",
    "ఓ",
    "ఏ",
    "అ",
    "ఇ",
    "ఉ",
    "ఫ",
    "ఱ",
    "ఖ",
    "థ",
    "ఛ",
    "ఠ",
    "",
    "",
    "",
    "",
    "",
    "",
    "ఎ",
    "ఁ",
    "ణ",
    "న",
    "",
    "ళ",
    "శ",
    "ష",
    ">",
    "?",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  const ML_KLS_DEFAULT = [
    "ൊ",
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
    "ൃ",
    "",
    "",
    "",
    "ൌ",
    "ൈ",
    "ാ",
    "ീ",
    "ൂ",
    "ബ",
    "ഹ",
    "ഗ",
    "ദ",
    "ജ",
    "ഡ",
    "ർ",
    "\\",
    "",
    "",
    "",
    "ോ",
    "േ",
    "്",
    "ി",
    "ു",
    "പ",
    "ര",
    "ക",
    "ത",
    "ച",
    "ട",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "െ",
    "ം",
    "മ",
    "ന",
    "വ",
    "ല",
    "സ",
    ",",
    ".",
    "യ",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const ML_KLS_SHIFT = [
    "ഒ",
    "!",
    "@",
    "്ര",
    "$",
    "%",
    "ൿ",
    "ക്ഷ",
    "ൾ",
    "(",
    ")",
    "ഃ",
    "ഋ",
    "",
    "",
    "",
    "ഔ",
    "ഐ",
    "ആ",
    "ഈ",
    "ഊ",
    "ഭ",
    "ങ",
    "ഘ",
    "ധ",
    "ഝ",
    "ഢ",
    "ഞ",
    "|",
    "",
    "",
    "",
    "",
    "ഓ",
    "ഏ",
    "അ",
    "ഇ",
    "ഉ",
    "ഫ",
    "റ",
    "ഖ",
    "ഥ",
    "ഛ",
    "ഠ",
    "",
    "",
    "",
    "",
    "",
    "",
    "എ",
    "ൺ",
    "ണ",
    "ൻ",
    "ഴ",
    "ള",
    "ശ",
    "ഷ",
    "ൽ",
    "?",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  const TA_KLS_DEFAULT = [
    "ொ",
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
    "ௌ",
    "ை",
    "ா",
    "ீ",
    "ூ",
    "ப",
    "ஹ",
    "க",
    "த",
    "ஜ",
    "ட",
    "ஞ",
    "\\",
    "",
    "",
    "",
    "ோ",
    "ே",
    "்",
    "ி",
    "ு",
    "ப",
    "ர",
    "க",
    "த",
    "ச",
    "ட",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ெ",
    "",
    "ம",
    "ந",
    "வ",
    "ல",
    "ஸ",
    ",",
    ".",
    "ய",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  const TA_KLS_SHIFT = [
    "ஒ",
    "!",
    "@",
    "#",
    "$",
    "%",
    "த்ர",
    "க்ஷ",
    "ஷ்ர",
    "",
    "௰",
    "ஃ",
    "+",
    "",
    "",
    "",
    "ஔ",
    "ஐ",
    "ஆ",
    "ஈ",
    "ஊ",
    "ப",
    "ங",
    "க",
    "த",
    "ச",
    "ட",
    "ஞ",
    "|",
    "",
    "",
    "",
    "",
    "ஓ",
    "ஏ",
    "அ",
    "இ",
    "உ",
    "ப",
    "ற",
    "க",
    "த",
    "ச",
    "ட",
    "",
    "",
    "",
    "",
    "",
    "",
    "எ",
    "ௐ",
    "ண",
    "ன",
    "ழ",
    "ள",
    "ஶ",
    "ஷ",
    "ஸ்ரீ",
    "ய",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];

  function buildRowsFromKLS(name, d, s) {
    const num = NUM_IDX.map((i) => d[i] || "");
    const row1 = ROW1_IDX.map((i) => d[i] || "");
    const row2 = ROW2_IDX.map((i) => d[i] || "");
    const row3 = ROW3_IDX.map((i) => d[i] || "");
    const sNum = NUM_IDX.map((i) => s[i] || "");
    const s1 = ROW1_IDX.map((i) => s[i] || "");
    const s2 = ROW2_IDX.map((i) => s[i] || "");
    const s3 = ROW3_IDX.map((i) => s[i] || "");
    return {
      name,
      rows: [
        [...num, "⌫"],
        [...row1],
        [...row2, "⏎"],
        ["⇧", ...row3, "⇧"],
        ["123", " ", "🌐"],
      ],
      shift: [
        [...sNum, "⌫"],
        [...s1],
        [...s2, "⏎"],
        ["⇧", ...s3, "⇧"],
        ["123", " ", "🌐"],
      ],
    };
  }

  const layouts = {
    en: buildRowsFromKLS("English (US)", US_KLS_DEFAULT, US_KLS_SHIFT),
    hi: buildRowsFromKLS(
      "Devanagari - INSCRIPT Basic",
      HI_KLS_DEFAULT,
      HI_KLS_SHIFT
    ),
    kn: buildRowsFromKLS("Kannada Basic", KN_KLS_DEFAULT, KN_KLS_SHIFT),
    te: buildRowsFromKLS("Telugu Basic", TE_KLS_DEFAULT, TE_KLS_SHIFT),
    ml: buildRowsFromKLS("Malayalam Basic", ML_KLS_DEFAULT, ML_KLS_SHIFT),
    ta: buildRowsFromKLS("Tamil Basic", TA_KLS_DEFAULT, TA_KLS_SHIFT),
  };

  const nativeDigits = {
    en: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    hi: ["१", "२", "३", "४", "५", "६", "७", "८", "९", "०"],
    kn: ["೧", "೨", "೩", "೪", "೫", "೬", "೭", "೮", "೯", "೦"],
    te: ["౧", "౨", "౩", "౪", "౫", "౬", "౭", "౮", "౯", "౦"],
    ml: ["൧", "൨", "൩", "൪", "൫", "൬", "൭", "൮", "൯", "൦"],
    ta: ["௧", "௨", "௩", "௪", "௫", "௬", "௭", "௮", "௯", "௦"],
  };

  function getNumericsLayout(lang) {
    const digs = nativeDigits[lang] || nativeDigits.en;
    return {
      rows: [
        [
          digs[0],
          digs[1],
          digs[2],
          digs[3],
          digs[4],
          digs[5],
          digs[6],
          digs[7],
          digs[8],
          digs[9],
          "-",
          "⌫",
        ],
        ["@", "#", "$", "%", "&", "*", "(", ")", "_", "+", "=", "⏎"],
        ["⇧", "~", "`", "|", "/", "\\", ":", ";", '"', "'", ".", "⇧"],
        ["ABC", " ", "🌐"],
      ],
    };
  }

  const altMaps = {
    en: {
      a: ["á", "à", "â", "ä", "ã", "å", "ā"],
      e: ["é", "è", "ê", "ë", "ē"],
      i: ["í", "ì", "î", "ï", "ī"],
      o: ["ó", "ò", "ô", "ö", "õ", "ō"],
      u: ["ú", "ù", "û", "ü", "ū"],
      c: ["ç"],
      n: ["ñ"],
      s: ["ß"],
      "-": ["–", "—"],
      "'": ["‘", "’"],
      '"': ["“", "”"],
    },
    hi: {
      "ा": ["ॅ", "ॉ"],
      "ि": ["िं"],
      "ी": ["ीं"],
      "ु": ["ुँ"],
      "ू": ["ूँ"],
      "े": ["ैं", "ें"],
      "ो": ["ौं", "ों"],
      "्": ["्र"],
    },
    ta: {
      "ா": ["ாஂ"],
      "ி": ["ிஂ"],
      "ீ": ["ீஂ"],
      "ு": ["ுஂ"],
      "ூ": ["ூஂ"],
      "ே": ["ோ"],
      "ோ": ["ோா"],
    },
    kn: {
      "ಾ": ["ಾಂ"],
      "ಿ": ["ಿಂ"],
      "ೀ": ["ೀಂ"],
      "ು": ["ುಂ"],
      "ೂ": ["ೂಂ"],
      "ೆ": ["ೈ"],
      "ೋ": ["ೋಂ"],
    },
    te: {
      "ా": ["ాం"],
      "ి": ["ిం"],
      "ీ": ["ీం"],
      "ు": ["ుం"],
      "ూ": ["ూం"],
      "ే": ["ేౖ"],
      "ో": ["ోం"],
    },
    ml: {
      "ാ": ["ാം"],
      "ി": ["ിം"],
      "ീ": ["ീം"],
      "ു": ["ും"],
      "ൂ": ["ൂം"],
      "േ": ["ൈ"],
      "ോ": ["ോം"],
    },
  };

  // Build DOM
  const osk = document.createElement("div");
  osk.id = "osk";
  osk.className = "osk osk-hidden";
  osk.innerHTML = `
    <div class="osk-header">
      <select id="osk-lang">
        <option value="en">English (US)</option>
        <option value="hi">Hindi</option>
        <option value="kn">Kannada</option>
        <option value="te">Telugu</option>
        <option value="ml">Malayalam</option>
        <option value="ta">Tamil</option>
      </select>
      <div id="osk-title">Virtual Keyboard</div>
      <button id="osk-hide" type="button" aria-label="Close">✕</button>
    </div>
    <div class="osk-body"></div>
  `;
  document.body.appendChild(osk);

  const body = osk.querySelector(".osk-body");
  const langSelect = osk.querySelector("#osk-lang");
  const hideBtn = osk.querySelector("#osk-hide");
  const titleEl = osk.querySelector("#osk-title");

  let currentLang = "en";
  let shiftOn = false;
  let shiftLocked = false;
  let symbolLayer = false;
  let activeInput = null;
  let lastFocusedEl = null;
  let userLangLocked = false;

  let altMenuEl = null;
  let previewEl = null;
  let backspaceTimer = null;
  let backspaceInterval = null;
  let backspaceHeld = false;

  function updateHeaderTitle() {
    const meta = layouts[currentLang];
    titleEl.textContent = meta ? meta.name : "Virtual Keyboard";
  }

  function getRows() {
    if (symbolLayer) return getNumericsLayout(currentLang).rows;
    const meta = layouts[currentLang];
    return meta ? (shiftOn ? meta.shift : meta.rows) : [];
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
    updateHeaderTitle();
  }

  function insertAtCursor(el, text) {
    if (!el) return;
    const isInput = el.tagName === "INPUT" || el.tagName === "TEXTAREA";
    if (!isInput) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const v = el.value;
    el.value = v.slice(0, start) + text + v.slice(end);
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
      case "⏎":
        insertAtCursor(activeInput, "\n");
        break;
      case "⇧":
        shiftOn = !shiftOn;
        if (!shiftOn) shiftLocked = false;
        symbolLayer = false;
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
      case "🌐": {
        const codes = Object.keys(layouts);
        const idx = codes.indexOf(currentLang);
        currentLang = codes[(idx + 1) % codes.length];
        langSelect.value = currentLang;
        shiftOn = false;
        symbolLayer = false;
        userLangLocked = true;
        render();
        break;
      }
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
  }
  function hide() {
    osk.classList.add("osk-hidden");
  }

  langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;
    shiftOn = false;
    shiftLocked = false;
    symbolLayer = false;
    userLangLocked = true;
    render();
  });
  hideBtn.addEventListener("click", hide);

  const attachables = Array.from(
    document.querySelectorAll('input[type="text"], textarea')
  );
  attachables.forEach((el) => {
    el.addEventListener("focus", () => {
      if (lastFocusedEl !== el) userLangLocked = false;
      activeInput = el;
      lastFocusedEl = el;
      attachables.forEach((a) => a.classList.remove("osk-input-focused"));
      el.classList.add("osk-input-focused");
      const code = el.getAttribute("data-lang");
      if (!userLangLocked && code && layouts[code] && currentLang !== code) {
        currentLang = code;
        langSelect.value = currentLang;
      }
      shiftOn = false;
      shiftLocked = false;
      symbolLayer = false;
      render();
      show();
    });
    el.addEventListener("blur", () => {
      setTimeout(() => {
        if (!osk.contains(document.activeElement)) {
          el.classList.remove("osk-input-focused");
        }
      }, 150);
    });
  });

  langSelect.value = currentLang;
  render();

  function getAltListForKey(key) {
    if (!key || key.length === 0) return [];
    const map = altMaps[currentLang] || {};
    const base = key;
    const lower = base.toLowerCase();
    let alts = map[lower] || [];
    if (shiftOn) {
      alts = alts.map((c) => (c.length === 1 ? c.toUpperCase() : c));
    }
    return alts;
  }

  function showAltMenu(keyEl, key) {
    hideAltMenu();
    const alts = getAltListForKey(key);
    if (!alts.length) return;

    altMenuEl = document.createElement("div");
    altMenuEl.className = "osk-altmenu";
    altMenuEl.dataset.baseKey = key;

    alts.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "osk-altkey";
      btn.textContent = a;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        hideAltMenu();
        insertAtCursor(activeInput, a);
        if (shiftOn && !shiftLocked && !symbolLayer) {
          shiftOn = false;
          render();
        }
        activeInput && activeInput.focus();
      });
      altMenuEl.appendChild(btn);
    });

    positionFloating(altMenuEl, keyEl, { above: true });
    document.body.appendChild(altMenuEl);

    setTimeout(() => {
      document.addEventListener(
        "pointerdown",
        (ev) => {
          if (altMenuEl && !altMenuEl.contains(ev.target)) hideAltMenu();
        },
        { once: true }
      );
    }, 0);
  }

  function hideAltMenu() {
    if (altMenuEl && altMenuEl.parentNode)
      altMenuEl.parentNode.removeChild(altMenuEl);
    altMenuEl = null;
  }

  function showPreview(keyEl, key) {
    hidePreview();
    if (!key || key === " " || key.length > 2) return;
    previewEl = document.createElement("div");
    previewEl.className = "osk-preview";
    previewEl.textContent = key;
    positionFloating(previewEl, keyEl, { above: true, offsetY: 10 });
    document.body.appendChild(previewEl);
  }

  function hidePreview() {
    if (previewEl && previewEl.parentNode)
      previewEl.parentNode.removeChild(previewEl);
    previewEl = null;
  }

  function positionFloating(el, anchor, opts = {}) {
    const rect = anchor.getBoundingClientRect();
    const above = !!opts.above;
    const offsetY = opts.offsetY || 6;
    const left = rect.left + rect.width / 2;
    const top = above ? rect.top - offsetY : rect.bottom + offsetY;
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.transform = "translate(-50%, -100%)";
    el.style.position = "fixed";
  }

  function startBackspaceRepeat() {
    backspaceHeld = false;
    clearTimeout(backspaceTimer);
    clearInterval(backspaceInterval);
    backspaceTimer = setTimeout(() => {
      backspaceHeld = true;
      backspaceInterval = setInterval(doBackspace, 40);
    }, 380);
  }

  function finishBackspace() {
    if (!backspaceHeld) {
      doBackspace();
    }
    clearTimeout(backspaceTimer);
    clearInterval(backspaceInterval);
    backspaceTimer = null;
    backspaceInterval = null;
    backspaceHeld = false;
  }

  function doBackspace() {
    if (!activeInput) return;
    handleKey("⌫");
  }

  // Add missing key handlers (click/hold/alt/preview/shift lock)
  function attachKeyHandlers(el, key) {
    el.addEventListener("click", () => {
      if (altMenuEl && altMenuEl.dataset.baseKey === key) return;
      handleKey(key);
    });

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

    const hasAlt = getAltListForKey(key).length > 0;
    if (hasAlt) {
      let pressTimer = null;
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        showPreview(el, key);
        pressTimer = setTimeout(() => {
          hidePreview();
          showAltMenu(el, key);
        }, 380);
      });
      el.addEventListener("pointerup", () => {
        clearTimeout(pressTimer);
        hidePreview();
      });
      el.addEventListener("pointerleave", () => {
        clearTimeout(pressTimer);
        hidePreview();
      });
    } else {
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        showPreview(el, key);
      });
      el.addEventListener("pointerup", hidePreview);
      el.addEventListener("pointerleave", hidePreview);
    }
  }
})();
