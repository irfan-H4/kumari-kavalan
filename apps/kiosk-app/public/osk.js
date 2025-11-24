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
    "%",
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
    "ொ",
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
    "ச",
    "ர",
    "@",
    "<",
    ">",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "ெ",
    "ௌ",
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

  function getNumericsLayout(lang, ascii) {
    // ascii=true => force ASCII digits (1..9,0) regardless of language
    const digs = ascii
      ? nativeDigits.en
      : nativeDigits[lang] || nativeDigits.en;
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
  // When true, numeric/symbol layer will use ASCII digits (0-9)
  // instead of language-native digits. This is enabled when the
  // focused input prefers numeric entry (type=tel/number or inputmode).
  let numericAsciiMode = false;
  let altMenuEl = null;
  let previewEl = null;
  let backspaceTimer = null;
  let backspaceInterval = null;
  let backspaceHeld = false;

  // ===== Input validation rules =====
  const VALIDATION_PATTERNS = {
    // \p{L} = all letters, \p{M} = combining marks (for Indic scripts like Tamil, Hindi, etc.)
    alpha: /[\p{L}\p{M}\s.'-]/u,
    digits: /[0-9]/,
    email: /[A-Za-z0-9@._-]/,
    // Address allows letters, numbers, combining marks, and common punctuation
    address: /[\p{L}\p{M}\p{N}\s.,'\-/#]/u,
  };

  function resolveValidationKey(el) {
    if (!el) return null;

    // Check explicit data attribute first
    const explicit = el.getAttribute("data-allow");
    if (explicit && VALIDATION_PATTERNS[explicit]) return explicit;

    // Get all attributes to check
    const id = (el.id || "").toLowerCase();
    const name = (el.getAttribute("name") || "").toLowerCase();
    const autocomplete = (el.getAttribute("autocomplete") || "").toLowerCase();
    const placeholder = (el.getAttribute("placeholder") || "").toLowerCase();
    const type = (el.getAttribute("type") || "").toLowerCase();

    // Check for name/username fields (only letters, spaces, dots, apostrophes, hyphens)
    if (
      id.includes("username") ||
      id.includes("name") ||
      name.includes("name") ||
      name.includes("person") ||
      autocomplete === "name" ||
      autocomplete.includes("name") ||
      placeholder.includes("name")
    ) {
      return "alpha";
    }

    // Check for phone/mobile fields (digits only)
    if (
      type === "tel" ||
      type === "number" ||
      id.includes("mobile") ||
      id.includes("phone") ||
      id.includes("tel") ||
      name.includes("mobile") ||
      name.includes("phone") ||
      name.includes("tel") ||
      autocomplete === "tel" ||
      autocomplete.includes("tel") ||
      placeholder.includes("mobile") ||
      placeholder.includes("phone")
    ) {
      return "digits";
    }

    // Check for email fields
    if (
      type === "email" ||
      id.includes("email") ||
      name.includes("email") ||
      autocomplete === "email" ||
      placeholder.includes("email")
    ) {
      return "email";
    }

    // Check for address fields (allow alphanumeric and common punctuation)
    if (
      id.includes("address") ||
      name.includes("address") ||
      autocomplete.includes("address") ||
      placeholder.includes("address")
    ) {
      return "address";
    }

    return null;
  }

  function filterValueByRule(ruleKey, value) {
    if (!ruleKey || !value) return value;
    const pattern = VALIDATION_PATTERNS[ruleKey];
    if (!pattern) return value;
    return value
      .split("")
      .filter((char) => pattern.test(char))
      .join("");
  }

  function updateHeaderTitle() {
    const meta = layouts[currentLang];
    titleEl.textContent = meta ? meta.name : "Virtual Keyboard";
  }

  function getRows() {
    if (symbolLayer)
      return getNumericsLayout(currentLang, numericAsciiMode).rows;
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
    const v = el.value || "";
    let insertText = String(text ?? "");

    // Apply validation rule FIRST
    const ruleKey = resolveValidationKey(el);
    if (ruleKey) {
      insertText = filterValueByRule(ruleKey, insertText);
      if (!insertText) {
        // Character not allowed, do nothing
        return;
      }
    }

    // For numeric-preferred fields (tel/number or inputmode), keep only ASCII digits
    try {
      const t = (el.getAttribute("type") || "").toLowerCase();
      const im = (el.getAttribute("inputmode") || "").toLowerCase();
      const numericPreferred =
        t === "tel" ||
        t === "number" ||
        im.includes("numeric") ||
        im.includes("tel");
      if (numericPreferred) {
        insertText = insertText.replace(/\D+/g, "");
      }
    } catch (_) {}
    // Respect maxlength like a physical keyboard
    const current = el.value || "";
    const selectedCount = Math.max(0, end - start);
    let max = -1;
    try {
      max = typeof el.maxLength === "number" ? el.maxLength : -1;
      if (max < 0) {
        const attr = el.getAttribute("maxlength");
        if (attr) {
          const n = parseInt(attr, 10);
          if (!isNaN(n) && n >= 0) max = n;
        }
      }
    } catch (_) {}
    if (max >= 0) {
      const allowed = Math.max(0, max - (current.length - selectedCount));
      if (insertText.length > allowed)
        insertText = insertText.slice(0, allowed);
    }
    if (!insertText) {
      // Nothing to insert (likely due to maxlength or filtering)
      return;
    }
    const nextVal = current.slice(0, start) + insertText + current.slice(end);
    el.value = nextVal;
    const pos = start + insertText.length;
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
        // Enter: newline for textarea; submit for single-line inputs
        const tag = (activeInput.tagName || "").toUpperCase();
        if (tag === "TEXTAREA") {
          insertAtCursor(activeInput, "\n");
          ensureVisible(activeInput);
        } else {
          const form = activeInput.closest("form");
          if (form) {
            // Trigger submit respecting onsubmit handler
            if (typeof form.requestSubmit === "function") {
              form.requestSubmit();
            } else {
              const btn = document.createElement("button");
              btn.type = "submit";
              btn.style.display = "none";
              form.appendChild(btn);
              btn.click();
              form.removeChild(btn);
            }
          }
          // Hide keyboard after submit attempt
          hide();
        }
        break;
      }
      case "⇧":
        shiftOn = !shiftOn;
        if (!shiftOn) shiftLocked = false;
        // Exiting shift should also exit any numeric-ascii mode
        symbolLayer = false;
        numericAsciiMode = false;
        render();
        break;
      case "123":
        // Manual symbol toggle: show symbol/numeric layer but prefer
        // language-native digits (not forcing ASCII).
        symbolLayer = true;
        numericAsciiMode = false;
        shiftOn = false;
        render();
        break;
      case "ABC":
        symbolLayer = false;
        numericAsciiMode = false;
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
        numericAsciiMode = false;
        userLangLocked = true;
        render();
        break;
      }
      default:
        insertAtCursor(activeInput, key);
        ensureVisible(activeInput);
        if (shiftOn && !shiftLocked && !symbolLayer) {
          shiftOn = false;
          render();
        }
    }
    activeInput.focus();
  }

  function show() {
    osk.classList.remove("osk-hidden");
    // Mark OSK open and expose height as CSS var for padding
    const root = document.documentElement;
    const h = osk.getBoundingClientRect().height || 280;
    root.style.setProperty("--osk-h", h + "px");
    root.classList.add("osk-open");
    // Add bottom padding to all potential scroll containers so content isn't hidden
    const pads = Array.from(document.querySelectorAll(".main-content"));
    pads.forEach((c) => {
      try {
        c.style.paddingBottom = h + 24 + "px";
      } catch (_) {}
    });
    // Ensure current input is visible above keyboard
    if (activeInput) {
      // Run now
      ensureVisible(activeInput);
      // And after the open transition completes
      const onEnd = () => {
        osk.removeEventListener("transitionend", onEnd);
        ensureVisible(activeInput);
      };
      osk.addEventListener("transitionend", onEnd);
      // Also recheck shortly after
      setTimeout(() => ensureVisible(activeInput), 150);
    }
  }
  function hide() {
    osk.classList.add("osk-hidden");
    document.documentElement.classList.remove("osk-open");
    // Remove inline paddings added on show
    const pads = Array.from(document.querySelectorAll(".main-content"));
    pads.forEach((c) => {
      try {
        c.style.paddingBottom = "";
      } catch (_) {}
    });
  }

  langSelect.addEventListener("change", (e) => {
    currentLang = e.target.value;
    shiftOn = false;
    shiftLocked = false;
    symbolLayer = false;
    numericAsciiMode = false;
    userLangLocked = true;
    render();
  });
  hideBtn.addEventListener("click", hide);

  // Helpers to decide which elements get the OSK
  function isAttachable(el) {
    if (!el || el.nodeType !== 1) return false;
    const tag = (el.tagName || "").toUpperCase();
    if (tag === "TEXTAREA") return true;
    if (tag !== "INPUT") return false;
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (["text", "tel", "number", "email", "search", "password"].includes(type))
      return true;
    return false;
  }
  function prefersNumeric(el) {
    if (!el) return false;
    const type = (el.getAttribute("type") || "").toLowerCase();
    const inputmode = (el.getAttribute("inputmode") || "").toLowerCase();
    return (
      type === "tel" || type === "number" || /numeric|tel|digit/.test(inputmode)
    );
  }

  // Centralized focus handling (covers dynamically created inputs too)
  document.addEventListener(
    "focusin",
    (e) => {
      const el = e.target;
      if (!isAttachable(el)) return;
      if (lastFocusedEl !== el) userLangLocked = false;
      activeInput = el;
      lastFocusedEl = el;
      try {
        document
          .querySelectorAll(".osk-input-focused")
          .forEach((a) => a.classList.remove("osk-input-focused"));
      } catch (_) {}
      el.classList.add("osk-input-focused");

      // Adopt element's preferred language if provided
      const code = el.getAttribute("data-lang");
      if (!userLangLocked && code && layouts[code] && currentLang !== code) {
        currentLang = code;
        try {
          langSelect.value = currentLang;
        } catch (_) {}
      }
      // Choose symbol layer for numeric-oriented fields
      shiftOn = false;
      shiftLocked = false;
      const wantsNumeric = prefersNumeric(el);
      symbolLayer = wantsNumeric;
      numericAsciiMode = wantsNumeric;
      render();
      show();
      setTimeout(() => ensureVisible(el), 60);
    },
    true
  );

  // Hide keyboard if focus leaves inputs and the OSK itself
  document.addEventListener(
    "focusout",
    () => {
      setTimeout(() => {
        const ae = document.activeElement;
        if (!isAttachable(ae) && !osk.contains(ae)) {
          hide();
        }
      }, 120);
    },
    true
  );

  // Hide on form submit
  document.addEventListener(
    "submit",
    () => {
      hide();
    },
    true
  );

  // Global input listener: enforce validation on user edits (paste, etc.)
  document.addEventListener(
    "input",
    (e) => {
      const el = e.target;
      if (!isAttachable(el)) return;
      const ruleKey = resolveValidationKey(el);
      if (!ruleKey) return;
      const cleaned = filterValueByRule(ruleKey, el.value);
      if (cleaned !== el.value) {
        const selStart = el.selectionStart || 0;
        el.value = cleaned;
        el.selectionStart = el.selectionEnd = Math.min(
          selStart,
          cleaned.length
        );
      }
    },
    true
  );

  langSelect.value = currentLang;
  render();

  // ==== Sync OSK language with app's selected language (Home view) ====
  // Map App.lang (ui language) -> OSK layout code
  const APP_TO_OSK_LANG = {
    english: "en",
    hindi: "hi",
    kannada: "kn",
    telugu: "te",
    malayalam: "ml",
    tamil: "ta",
  };

  function mapAppLangToOsk(code) {
    const k = (code || "").toString().toLowerCase();
    return APP_TO_OSK_LANG[k] || "en";
  }

  // Apply new language to OSK (override any prior manual choice on app change)
  function adoptAppLang(newAppLang) {
    const oskCode = mapAppLangToOsk(newAppLang);
    if (!oskCode || oskCode === currentLang) return;
    currentLang = oskCode;
    try {
      langSelect.value = currentLang;
    } catch (_) {}
    // Reset transient layers when language changes from app
    shiftOn = false;
    shiftLocked = false;
    symbolLayer = false;
    numericAsciiMode = false;
    userLangLocked = false; // let app drive default; user can still change after
    render();
    if (activeInput) ensureVisible(activeInput);
  }

  // Hook into App.lang so whenever the app language changes, OSK follows
  (function hookAppLangSync() {
    const w = typeof window !== "undefined" ? window : null;
    if (!w) return;
    function getAppRef() {
      try {
        if (typeof App !== "undefined") return App;
      } catch (_) {}
      return w.App;
    }
    function defineLangHook(A) {
      if (!A || A.__oskLangHooked) return !!A;
      let _lang = A.lang;
      try {
        Object.defineProperty(A, "lang", {
          configurable: true,
          enumerable: true,
          get() {
            return _lang;
          },
          set(v) {
            _lang = v;
            try {
              adoptAppLang(v);
            } catch (_) {}
          },
        });
        A.__oskLangHooked = true;
        adoptAppLang(_lang);
        return true;
      } catch (_) {
        return false;
      }
    }
    // Attempt immediately, else poll until App exists
    if (!defineLangHook(getAppRef())) {
      let lastSeen;
      const iv = setInterval(() => {
        const A = getAppRef();
        if (A) {
          if (defineLangHook(A)) {
            clearInterval(iv);
            return;
          }
          if (A.lang !== lastSeen) {
            lastSeen = A.lang;
            adoptAppLang(lastSeen);
          }
        }
      }, 250);
      setTimeout(() => clearInterval(iv), 20000);
    }
  })();

  // ==== Ensure OSK is hidden on Home view ====
  (function hookHomeViewHide() {
    const w = typeof window !== "undefined" ? window : null;
    if (!w) return;
    function getAppRef() {
      try {
        if (typeof App !== "undefined") return App;
      } catch (_) {}
      return w.App;
    }
    function tryPatch(A) {
      if (!A || A.__oskShowHooked) return !!A;
      const orig = A.show;
      if (typeof orig !== "function") return false;
      A.show = function (viewId, opts) {
        const r = orig.apply(this, arguments);
        if (viewId === "view-home") {
          try {
            if (activeInput) activeInput.blur();
          } catch (_) {}
          hide();
        }
        return r;
      };
      A.__oskShowHooked = true;
      return true;
    }
    if (!tryPatch(getAppRef())) {
      const iv = setInterval(() => {
        const A = getAppRef();
        if (A && tryPatch(A)) clearInterval(iv);
      }, 250);
      setTimeout(() => clearInterval(iv), 20000);
    }
    // Safety: also hide on direct hash navigation to home
    window.addEventListener("hashchange", () => {
      const id = location.hash ? location.hash.slice(1) : "view-home";
      if (id === "view-home") {
        try {
          if (activeInput) activeInput.blur();
        } catch (_) {}
        hide();
      }
    });
  })();

  // Find closest scrollable container
  function getScrollContainer(node) {
    let el = node;
    while (el && el !== document.documentElement) {
      const style = getComputedStyle(el);
      const canScrollY = /(auto|scroll)/.test(style.overflowY);
      if (canScrollY && el.scrollHeight > el.clientHeight + 2) return el;
      el = el.parentElement;
    }
    return null;
  }

  // Ensure the focused element stays visible inside scrollable area
  function ensureVisible(el) {
    if (!el) return;
    const container = getScrollContainer(el) || el.closest(".main-content");
    const oskVisible = !osk.classList.contains("osk-hidden");
    const oskH = oskVisible
      ? parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--osk-h")
        ) ||
        osk.getBoundingClientRect().height ||
        320
      : 0;
    const margin = 16;

    if (container) {
      const contRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      // Visible bottom is the minimum of container bottom and viewport bottom minus OSK
      const visTop = contRect.top + 8;
      const visBottom =
        Math.min(contRect.bottom, window.innerHeight - oskH) - margin;

      if (elRect.bottom > visBottom) {
        const delta = elRect.bottom - visBottom;
        container.scrollBy({ top: Math.ceil(delta), behavior: "smooth" });
      } else if (elRect.top < visTop) {
        const delta = elRect.top - visTop;
        container.scrollBy({ top: Math.floor(delta), behavior: "smooth" });
      }
    } else {
      // Fallback: scroll page
      try {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
      } catch (_) {
        el.scrollIntoView(true);
      }
    }
  }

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
        ensureVisible(activeInput);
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
    // For backspace we rely on pointer events (tap = single delete, hold = repeat)
    if (key !== "⌫") {
      el.addEventListener("click", () => {
        if (altMenuEl && altMenuEl.dataset.baseKey === key) return;
        handleKey(key);
      });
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
