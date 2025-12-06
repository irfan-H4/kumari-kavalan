// SPA Router + Controllers
const App = {
  current: "view-intro",
  audioContext: null, // Single AudioContext for the app
  sosBuffer: null, // To hold the decoded SOS audio data
  clickBuffer: null, // To hold the decoded click sound data
  audioReady: false, // Flag to check if essential sounds are loaded
  audioUnlocked: false,
  initialized: new Set(),
  lang: "english",
  // Legacy i18n object will be retained only for non-English fallbacks.
  // For English, we will derive values from the JSON pack below.
  i18n: {
    // Add new translations for the video call screen
    // ... (inside english, tamil, etc. sections)
    english: {
      homeTitle: "PLEASE SELECT THE LANGUAGE",
      back: "← Back",
      dashboard: "Dashboard",
      statusWelcome: "Welcome! Please select a service",
      svcMissing: "Complaint Registration",
      svcTalk: "Emergency call",
      svcCivilian: "Found Item Registration form",
      svcTourism: "Tourism Guide",
      svcKumari: "Kumari Police Blog Page",
      missingTitle: "Complaint Form",
      username: "Name:",
      mobile: "Mobile no:",
      // New video call translations
      videoCallTitle: "Connecting to Officer...",
      videoCallDesc:
        "Please wait, an officer has accepted your request and will be connected shortly.",
      videoStatusWaiting: "Waiting for video stream...",
      videoStatusConnected: "Officer connected",
      videoStatusMicHint: "Your microphone is active",
      address: "Address:",
      missingObject: "Missing object:",
      foundObject: "Found object:",
      details: "Details:",
      send: "Send",
      talkTitle: "Emergency Call",
      uploadPicture: "Upload picture:",
      outgoing: "Outgoing number:",
      requestCall: "request call",
      civilianTitle: "Found Item Registration form",
      endCall: "End Call",
      crimeName: "Crime name:",
      crimeExplain: "Explain the crime committed by person:",
      submit: "submit",
      tourismTitle: "Tourism Guide",
      tourismInfo:
        "Welcome to Kanyakumari Tourist Guide - Explore the beautiful attractions",
      kumariTitle: "About Kumari Police Blog Page",
      speak: "Speak",
      speakStop: "Stop",
      trPlaceholder: "transcribing audio into text...",
      trReady: "Ready to listen",
      trListening: "Listening... Speak now",
      errMissingObject: "Please select a missing object",
      errFoundObject: "Please select a found object",
      phName: "enter your name",
      phMobile: "enter your 10-digit mobile number",
      phAddress: "enter your residential address",
      phOutgoing: "enter the 10-digit outgoing number",
      phMissingDetails:
        "Please provide detailed information about the missing item...",
      // Tourism and Places
      home: "Home",
      scanQr: "Scan this QR",
      openInMaps: "Open in Google Maps",
      from: "From",
      to: "To",
      distance: "Distance",
      speciality: "Speciality",
      openTime: "Open Time",
      closeTime: "Close Time",
      place1Title: "Vivekananda Rock Memorial",
      place2Title: "Thiruvalluvar Statue",
      place3Title: "Kanyakumari Beach",
      place4Title: "Kanyakumari Temple",
      place5Title: "Gandhi Memorial",
      place6Title: "Sunset Point",
      // Services (dashboard) + page titles
      svcHelpline: "Helpline",
      svcAbout: "About",
      svcGuide: "User Guide",
      svcSos: "emergency SOS",
      helplineTitle: "Helpline",
      aboutTitle: "About",
      guideTitle: "Guide",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "This User Guide explains each dashboard button with clear steps and what happens after you submit.",
      guideMissing: "Complaint Registration",
      guideEmergency: "Emergency Call",
      guideCivilian: "Found Item Registration form",
      guideTourism: "Tourism Guide",
      guideKumari: "Kumari Police Blog Page",
      guideHelpline: "Helpline",
      guideAbout: "About",
      guideSOS: "emergency SOS",
      chipReportLost: "Report Lost Items",
      chipReportFound: "Report Found Items",
      chipUrgentOnly: "Urgent Calls Only",
      chipLivePosts: "Live posts",
      chipEmergency: "Emergency",
      whatNext: "What happens next",
      guideTip:
        "Tip: Use Back to return to the Dashboard. Home returns to language selection.",
      // Guide detailed steps (with some allowing inline HTML)
      gMissing1: "Enter your Name and 10-digit Mobile number.",
      gMissing2: "Type your Address.",
      gMissing3: "Select the missing object (Bag, Wallet, Phone, Others).",
      gMissing4: "Describe details clearly, then tap <strong>Send</strong>.",
      gMissingNext:
        "Your complaint has been sent to the police dashboard. They will review it and respond shortly ",
      gEmergency1: "Enter your Name, Mobile number and Address.",
      gEmergency2: "Optionally, upload a picture related to your request.",
      gEmergency3:
        "Enter the 10-digit <strong>Outgoing number</strong> you wish to call.",
      gEmergency4: "Tap <strong>request call</strong> to submit.",
      gEmergencyNext:
        "Your request is recorded on this kiosk and a confirmation appears. Staff will place the call to the number you provided. For privacy, the form clears automatically after a short time.",
      gCivilian1: "Enter your Name, Mobile number and Address.",
      gCivilian2: "Select the found object.",
      gCivilian3: "Add where and when you found it.",
      gCivilian4: "Describe unique marks/condition; optionally upload a photo.",
      gCivilian5: "Choose handover preference and tap <strong>submit</strong>.",
      gCivilianNext:
        "A confirmation is shown on-screen. Staff will guide you to hand over the item safely as per your preference.",
      gTourism1: "Browse the gallery and tap any place to view details.",
      gTourism2: "See distance, timings and speciality information.",
      gTourism3: "Scan the QR code or tap the link to open in Google Maps.",
      gKumari1: "Read updates and posts from the Kumari Police Blog Page.",
      gKumari2: "New posts appear automatically when available.",
      gHelpline1: "Opens a dedicated helpline page.",
      gHelpline2: "Contact and support content will be added here.",
      gAbout1: "Learn more about this kiosk application.",
      gSos1: "Use this only in emergencies to quickly access help information.",
      // Form chips and labels
      itemsLost: "Items lost",
      chooseAll: "Choose all that apply",
      quickDetails: "Quick details",
      itemsFound: "Items found",
      specifyOther: "Specify other item",
      typeItemName: "Type the item name",
      condition: "Condition",
      condExcellent: "✨ Excellent",
      condGood: "👍 Good",
      condDamaged: "🛠️ Damaged",
      whereFound: "Where did you find it?",
      whenFound: "When did you find it?",
      handoverPref: "Handover preference:",
      handoverNow: "Hand over now",
      handoverLater: "Will bring later",
      uploadPhotoOptional: "Upload photo (optional):",
      clickToUpload: "click here to upload",
      // Items
      itemBag: "Bag",
      itemWallet: "Wallet/Purse",
      itemPhone: "Phone",
      itemKeys: "Keys",
      itemIdCard: "ID Card",
      itemDocuments: "Documents",
      itemCash: "Cash",
      itemJewellery: "Jewellery",
      itemLaptop: "Laptop",
      itemTablet: "Tablet",
      itemUsb: "USB Drive",
      itemCard: " Credit/Debit Card",
      itemOther: " Other",
    },
    tamil: {
      homeTitle: "மொழியைத் தேர்ந்தெடுக்கவும்",
      back: "← பின் செல்ல",
      dashboard: "டாஷ்போர்டு",
      statusWelcome: "வரவேற்பு! சேவையைத் தேர்ந்தெடுக்கவும்",
      svcMissing: "காணாமல் போன புகார்",
      svcTalk: "ஒருமுறை பேச்சு",
      svcCivilian: "நல்ல குடிமகன்",
      svcTourism: "சுற்றுலா வழிகாட்டி",
      svcKumari: "குமரி போலீஸ்",
      missingTitle: "படிவம்",
      username: "பயனர் பெயர்:",
      mobile: "மொபைல் எண்:",
      videoCallTitle: "அதிகாரியுடன் இணைக்கப்படுகிறது...",
      videoCallDesc:
        "தயவுசெய்து காத்திருக்கவும், உங்கள் கோரிக்கையை ஒரு அதிகாரி ஏற்றுக்கொண்டார், விரைவில் இணைக்கப்படுவார்.",
      videoStatusWaiting: "வீடியோ ஸ்ட்ரீமிற்காக காத்திருக்கிறது...",
      videoStatusConnected: "அதிகாரி இணைக்கப்பட்டார்",
      videoStatusMicHint: "உங்கள் மைக்ரோஃபோன் செயல்பாட்டில் உள்ளது",
      address: "முகவரி:",
      missingObject: "காணாமல் போன பொருள்:",
      foundObject: "கண்டெடுத்த பொருள்:",
      details: "விவரங்கள்:",
      send: "அனுப்பு",
      talkTitle: "ஒருமுறை பேச்சு",
      uploadPicture: "படத்தை பதிவேற்றவும்:",
      outgoing: "அழைப்பு எண்:",
      requestCall: "அழைப்பு கோரிக்கை",
      civilianTitle: "நல்ல குடிமகன்",
      endCall: "அழைப்பை முடிக்க",
      crimeName: "குற்றத்தின் பெயர்:",
      crimeExplain: "நபர் செய்த குற்றத்தை விளக்கவும்:",
      submit: "சமர்ப்பிக்க",
      tourismTitle: "சுற்றுலா வழிகாட்டி",
      tourismInfo:
        "கன்னியாகுமரி சுற்றுலா வழிகாட்டிக்கு வரவேற்கிறோம் - அழகான இடங்களை ஆராயுங்கள்",
      kumariTitle: "குமரி போலீசு பற்றி",
      speak: "பேசவும்",
      speakStop: "நிறுத்து",
      trPlaceholder: "ஒலியை உரையாக மாற்றுகிறது...",
      trReady: "கேட்கத் தயாராக உள்ளது",
      trListening: "கேட்கிறது... இப்போது பேசுங்கள்",
      errMissingObject: "காணாமல் போன பொருளைத் தேர்ந்தெடுக்கவும்",
      errFoundObject: "கண்டெடுத்த பொருளைத் தேர்ந்தெடுக்கவும்",
      phName: "உங்கள் பெயரை உள்ளிடவும்",
      phMobile: "உங்கள் 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்",
      phAddress: "உங்கள் முகவரியை உள்ளிடவும்",
      phOutgoing: "10 இலக்க வெளியீட்டு எண்ணை உள்ளிடவும்",
      phMissingDetails: "காணாமல் போன பொருளின் விவரங்களை வழங்கவும்...",
      // Tourism and Places
      home: "முகப்பு",
      scanQr: "இந்த QR-ஐ ஸ்கேன் செய்யவும்",
      openInMaps: "கூகுள் மேப்ஸில் திறக்க",
      from: "இருந்து",
      to: "வரை",
      distance: "தூரம்",
      speciality: "சிறப்பு",
      openTime: "திறக்கும் நேரம்",
      closeTime: "மூடும் நேரம்",
      place1Title: "விவேகானந்த பாறை நினைவிடம்",
      place2Title: "திருவள்ளுவர் சிலை",
      place3Title: "கன்னியாகுமரி கடற்கரை",
      place4Title: "கன்னியாகுமரி அம்மன் கோவில்",
      place5Title: "காந்தி நினைவிடம்",
      place6Title: "சூரிய அஸ்தமனப் புள்ளி",
      // Services (dashboard) + page titles
      svcHelpline: "உதவி மையம்",
      svcAbout: "தகவல்",
      svcGuide: "வழிகாட்டி",
      svcSos: "அவசர SOS",
      helplineTitle: "உதவி மையம்",
      aboutTitle: "தகவல்",
      guideTitle: "வழிகாட்டி",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "இந்த பயனர் வழிகாட்டி டாஷ்போர்டில் உள்ள ஒவ்வொரு பொத்தானின் பயன்பாட்டை எளிய படிகளில் விளக்குகிறது.",
      guideMissing: "காணாமல் போன புகார்",
      guideEmergency: "அவசர அழைப்பு",
      guideCivilian: "நல்ல குடிமகன்",
      guideTourism: "சுற்றுலா வழிகாட்டி",
      guideKumari: "குமரி போலீஸ்",
      guideHelpline: "உதவி மையம்",
      guideAbout: "தகவல்",
      guideSOS: "அவசர SOS",
      chipReportLost: "இழந்த பொருளை தெரிவிக்க",
      chipReportFound: "கிடைத்த பொருளை தெரிவிக்க",
      chipUrgentOnly: "அவசர அழைப்புகள் மட்டும்",
      chipLivePosts: "நிகழ்நிலை பதிவுகள்",
      chipEmergency: "அவசரம்",
      whatNext: "அடுத்து என்ன நடக்கும்",
      guideTip:
        "குறிப்பு: டாஷ்போர்டுக்கு மீண்டும் செல்ல Back-ஐ பயன்படுத்தவும். Home மொழி தேர்வு திரைக்கு திரும்பும்.",
      // Guide detailed steps
      gMissing1: "உங்கள் பெயர் மற்றும் 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.",
      gMissing2: "முகவரியை உள்ளிடவும்.",
      gMissing3:
        "காணாமல் போன பொருளைத் தேர்ந்தெடுக்கவும் (பை, பணப்பை, மொபைல், மற்றவை).",
      gMissing4:
        "விவரங்களை தெளிவாக எழுதுங்கள், பின்னர் <strong>அனுப்பு</strong> பொத்தானை அழுத்தவும்.",
      gMissingNext:
        "உங்கள் புகார் போலீஸ் டாஷ்போர்டுக்கு அனுப்பப்பட்டுள்ளது. அவர்கள் பரிசீலித்து விரைவில் பதிலளிப்பார்கள்.",
      gEmergency1: "உங்கள் பெயர், மொபைல் எண் மற்றும் முகவரியை உள்ளிடவும்.",
      gEmergency2:
        "விருப்பமாக, உங்கள் கோரிக்கையைச் சார்ந்த படத்தை பதிவேற்றலாம்.",
      gEmergency3:
        "அழைக்க விரும்பும் 10 இலக்க <strong>வெளியீட்டு எண்ணை</strong> உள்ளிடவும்.",
      gEmergency4: "<strong>அழைப்பு கோரிக்கை</strong> பொத்தானை அழுத்தவும்.",
      gEmergencyNext:
        "உங்கள் கோரிக்கை இந்த கியாஸ்கில் பதிவு செய்யப்படுகிறது, உறுதிப்படுத்தல் காட்டப்படும். நீங்கள் குறிப்பிட்ட எண்ணிற்கு பணியாளர்கள் அழைப்பார்கள். தனியுரிமைக்காக, படிவம் சிறிது நேரத்தில் தானாகவே காலியாகும்.",
      gCivilian1: "உங்கள் பெயர், மொபைல் எண் மற்றும் முகவரியை உள்ளிடவும்.",
      gCivilian2: "கிடைத்த பொருள் தேர்வு செய்யவும்.",
      gCivilian3: "எங்கே, எப்போது கண்டீர்கள் என்பதைச் சேர்க்கவும்.",
      gCivilian4:
        "தனிச்சிறப்புகள்/நிலையை விவரிக்கவும்; விருப்பமாக புகைப்படம் பதிவேற்றவும்.",
      gCivilian5:
        "ஒப்படை விருப்பத்தைத் தேர்ந்தெடுத்து <strong>சமர்ப்பிக்க</strong> அழுத்தவும்.",
      gCivilianNext:
        "திரையில் உறுதிப்படுத்தல் காண்பிக்கப்படும். உங்கள் விருப்பத்திற்கு ஏற்ப பாதுகாப்பாக ஒப்படைக்க பணியாளர்கள் வழிகாட்டுவார்கள்.",
      gTourism1:
        "கேலரியைப் பார்வையிட்டு எந்த இடத்தையும் தட்டிக்கொண்டு விவரங்களை காண்க.",
      gTourism2: "தூரம், நேரங்கள் மற்றும் சிறப்புகளைப் பாருங்கள்.",
      gTourism3:
        "QR குறியீட்டை ஸ்கேன் செய்யவும் அல்லது இணைப்பை தட்டி Google Maps திறக்கவும்.",
      gKumari1: "குமரி போலீஸின் புதுப்பிப்புகள் மற்றும் பதிவுகளைப் படிக்கவும்.",
      gKumari2: "புதிய பதிவுகள் கிடைக்கும் போது தானாகவே தோன்றும்.",
      gHelpline1: "சிறப்பு உதவி மையப் பக்கம் திறக்கும்.",
      gHelpline2: "தொடர்பு/அதிகார விவரங்கள் பின்னர் சேர்க்கப்படும்.",
      gAbout1: "இந்த கியாஸ்க் பயன்பாட்டைப் பற்றி அறிக.",
      gSos1:
        "அவசர நிலைகளில் மட்டுமே இதை பயன்படுத்தி உதவித் தகவல்களைத் திறக்கவும்.",
      // Form chips and labels
      itemsLost: "இழந்த பொருட்கள்",
      chooseAll: "பொருந்துபவைகளை அனைத்தையும் தேர்வுசெய்க",
      quickDetails: "விரைவு விவரங்கள்",
      itemsFound: "கிடைத்த பொருட்கள்",
      specifyOther: "மற்ற பொருளை குறிப்பிடவும்",
      typeItemName: "பொருளின் பெயரை உள்ளிடவும்",
      condition: "நிலை",
      condExcellent: "✨ சிறந்தது",
      condGood: "👍 நன்று",
      condDamaged: "🛠️ சேதமடைந்தது",
      whereFound: "எங்கே கண்டீர்கள்?",
      whenFound: "எப்போது கண்டீர்கள்?",
      handoverPref: "ஒப்படை விருப்பம்:",
      handoverNow: "இப்போது ஒப்படைக்கிறேன்",
      handoverLater: "பிறகு கொண்டு வருகிறேன்",
      uploadPhotoOptional: "புகைப்படம் பதிவேற்றம் (விருப்பம்):",
      clickToUpload: "பதிவேற்ற கிளிக் செய்க",
      // Items
      itemBag: "பை",
      itemWallet: "பணப்பை",
      itemPhone: "தொலைபேசி",
      itemKeys: "விசைகள்",
      itemIdCard: "அடையாள அட்டை",
      itemDocuments: "ஆவணங்கள்",
      itemCash: "பணம்",
      itemJewellery: "நகைகள்",
      itemLaptop: "மடிக்கணினி",
      itemTablet: "டாப்லெட்",
      itemUsb: "USB டிரைவ்",
      itemCard: "💳 கிரெடிட்/டெபிட் அட்டை",
      itemOther: "➕ மற்றவை",
    },
    malayalam: {
      homeTitle: "ദയവായി ഭാഷ തിരഞ്ഞെടുക്കുക",
      back: "← മടങ്ങുക",
      dashboard: "ഡാഷ്ബോർഡ്",
      statusWelcome: "സ്വാഗതം! ഒരു സേവനം തിരഞ്ഞെടുക്കുക",
      svcMissing: "കാണാതായ പരാതികൾ",
      svcTalk: "ഒന്നുതവണ സംസാരിക്കുക",
      svcCivilian: "നല്ല പൗരൻ",
      svcTourism: "ടൂറിസം ഗൈഡ്",
      svcKumari: "കുമാരി പോലീസ്",
      missingTitle: "പരാതി ഫോം",
      username: "ഉപയോക്തൃനാമം:",
      mobile: "മൊബൈൽ നമ്പർ:",
      videoCallTitle: "ഓഫീസറുമായി ബന്ധപ്പെടുന്നു...",
      videoCallDesc:
        "ദയവായി കാത്തിരിക്കുക, ഒരു ഓഫീസർ നിങ്ങളുടെ അഭ്യർത്ഥന സ്വീകരിച്ചു, ഉടൻ ബന്ധിപ്പിക്കും.",
      videoStatusWaiting: "വീഡിയോ സ്ട്രീമിനായി കാത്തിരിക്കുന്നു...",
      videoStatusConnected: "ഓഫീസർ ബന്ധപ്പെട്ടിരിക്കുന്നു",
      videoStatusMicHint: "നിങ്ങളുടെ മൈക്ക് സജീവമാണ്",
      address: "വിലാസം:",
      missingObject: "കാണാതായ വസ്തു:",
      foundObject: "കണ്ടെടുത്ത വസ്തു:",
      details: "വിശദാംശങ്ങൾ:",
      send: "അയയ്ക്കുക",
      talkTitle: "ഒന്നുതവണ സംസാരിക്കുക",
      uploadPicture: "ചിത്രം അപ്ലോഡ് ചെയ്യുക:",
      outgoing: "ഔട്ട്ഗോയിംഗ് നമ്പർ:",
      requestCall: "കോൾ അഭ്യർത്ഥിക്കുക",
      civilianTitle: "നല്ല പൗരൻ",
      endCall: "വിളി അവസാനിപ്പിക്കുക",
      crimeName: "കുറ്റത്തിന്റെ പേര്:",
      crimeExplain: "വ്യക്തി ചെയ്ത കുറ്റം വിശദീകരിക്കുക:",
      submit: "സമർപ്പിക്കുക",
      tourismTitle: "ടൂറിസം ഗൈഡ്",
      tourismInfo:
        "കന്ന്യാകുമാരി ടൂറിസ്റ്റ് ഗൈഡിലേക്ക് സ്വാഗതം - മനോഹരമായ ആകർഷണങ്ങൾ അന്വേഷിക്കുക",
      kumariTitle: "കുമാരി പോലീസ് കുറിച്ച്",
      speak: "സംസാരിക്കുക",
      speakStop: "നിർത്തുക",
      trPlaceholder: "ഓഡിയോയെ ടെക്സ്റ്റാക്കി മാറ്റുന്നു...",
      trReady: "കേൾക്കാൻ തയ്യാറാണ്",
      trListening: "കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കുക",
      errMissingObject: "ദയവായി കാണാതായ വസ്തു തിരഞ്ഞെടുക്കുക",
      errFoundObject: "ദയവായി കണ്ടെത്തിയ വസ്തു തിരഞ്ഞെടുക്കുക",
      phName: "താങ്കളുടെ പേര് നൽകുക",
      phMobile: "10 അക്ക മൊബൈൽ നമ്പർ നൽകുക",
      phAddress: "നിങ്ങളുടെ വിലാസം നൽകുക",
      phOutgoing: "10 അക്ക ഔട്ട്ഗോയിംഗ് നമ്പർ നൽകുക",
      phMissingDetails: "കാണാതായ വസ്തുവിന്റെ വിശദാംശങ്ങൾ നൽകുക...",
      // Tourism and Places
      home: "ഹോം",
      scanQr: "ഈ QR സ്‌കാൻ ചെയ്യുക",
      openInMaps: "ഗൂഗിൾ മാപ്സ്‌లో തുറക്കുക",
      from: "മുതൽ",
      to: "വರೆಗೆ",
      distance: "ദൂരം",
      speciality: "വിശേഷത",
      openTime: "തുറക്കുന്ന സമയം",
      closeTime: "ಅಡയ്ക്കുന്ന ಸಮಯ",
      place1Title: "വിവേകാനന്ദ ശിലാസ്മാരകം",
      place2Title: "തിരുവള്ളുവർ പ്രതിമ",
      place3Title: "കന്യാകുമാരി ബീച്ച്",
      place4Title: "കന്യാകുമാരി അമ്മൻ ക്ഷേത്രം",
      place5Title: "ഗാന്ധി സ്മാരകം",
      place6Title: "സൂര്യാസ്തമയ പോയിന്റ്",
      // Services (dashboard) + page titles
      svcHelpline: "ഹെൽപ്ലൈൻ",
      svcAbout: "കുറിച്ച്",
      svcGuide: "ഗൈഡ്",
      svcSos: "ആപത്‌ SOS",
      helplineTitle: "ഹെൽപ്ലൈൻ",
      aboutTitle: "കുറിച്ച്",
      guideTitle: "ഗൈഡ്",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "ഈ യൂസർ ഗൈഡ് ഓരോ ബട്ടన్‌కి സമർപ്പణానికి ശേഷം ఏమి జరుగుతుందో సులభంగా వివరిస్తుంది.",
      guideMissing: "കാണാതായ പരാതികൾ",
      guideEmergency: "എമർജൻസി കോൾ",
      guideCivilian: "നല്ല പൗരൻ",
      guideTourism: "ടൂറിസം ഗൈഡ്",
      guideKumari: "കുമാരി പോലീസ്",
      guideHelpline: "ഹെൽപ്ലൈൻ",
      guideAbout: "കുറിച്ച്",
      guideSOS: "എമർജൻസി SOS",
      chipReportLost: "കಳೆದುಹೋದ വസ്തു റിപ്പോർട്ട് ചെയ്യുക",
      chipReportFound: "കനുഗൊന്നുന്ന വസ്തു റിപ്പോർട്ട് ചെയ്യുക",
      chipUrgentOnly: "തുര്ത്ത CALL മാത്രം",
      chipLivePosts: "ലൈവ് പോസ്റ്റുകൾ",
      chipEmergency: "ആപത്ത്",
      whatNext: "തുടർന്ന് ఏమౌతుంది",
      guideTip:
        "ടിപ്പ്: ഡാഷ്‌ബോർഡിലേക്ക് മടങ്ങാൻ Back വాడുക. Home ഭാഷ തിരഞ്ഞെടുപ്പుకు తిరిగి പോകండి.",
      // Guide detailed steps
      gMissing1: "നിങ്ങളുടെ പേര്, 10 ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂദಿಸಿ.",
      gMissing2: "വിലാസം ನಮೂദിക്കുക.",
      gMissing3: "ಕಳೆದುಹೋದ ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಚೀಲ, ಪರ್ಸ್, ಫೋನ್, ಇತರ).",
      gMissing4:
        "ವಿವರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ನಮೂದಿಸಿ, ನಂತರ <strong>ಕಳುಹಿಸಿ</strong> ಒತ್ತಿ.",
      gMissingNext:
        "ನಿಮ್ಮ ದೂರು ಪೊಲೀಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಅವರು ಪರಿಶೀಲಿಸಿ ಶೀಘ್ರ ಉತ್ತರಿಸುತ್ತಾರೆ.",
      gEmergency1: "ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.",
      gEmergency2:
        "ಐಚ್ಛಿಕವಾಗಿ, ನಿಮ್ಮ ವಿನಂತಿಗೆ ಸಂಬಂಧಿತ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ.",
      gEmergency3:
        "ನೀವು ಕರೆ ಮಾಡಬೇಕಾದ 10 ಅಂಕೆಯ <strong>ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆ</strong> ನಮೂದಿಸಿ.",
      gEmergency4: "<strong>ಕಾಲ್ ಅಭ್ಯರ್ಥನೆ</strong> ಒತ್ತಿ ಸಲ್ಲಿಸಿ.",
      gEmergencyNext:
        "ನಿಮ್ಮ ವಿನಂತಿ ಈ ಕಿಯೋಸ್ಕ್‌ನಲ್ಲಿ ದಾಖಲಾಗುತ್ತದೆ ಮತ್ತು ದೃಢೀಕರಣ ತೋರಿಸಲಾಗುತ್ತದೆ. ನೀವು ನೀಡಿದ ಸಂಖ್ಯೆಗೆ ಸಿಬ್ಬಂದಿ ಕರೆ ಮಾಡುತ್ತಾರೆ. ಗೌಪ್ಯತೆಗೆ, ಫಾರ್ಮ್ ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಸ್ವಯಂ ತೆರವುಗೊಳ್ಳುತ್ತದೆ.",
      gCivilian1: "ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.",
      gCivilian2: "ಕನುಗೊನ್ನುವ ವಸ್ತು ಆಯ್ಕೆಮಾಡಿ.",
      gCivilian3: "ಎಲ್ಲಿ, ಯಾವಾಗ ಪತ್ತೆಯಾಯಿತು ಎಂಬುದನ್ನು ಸೇರ್ಸಿ.",
      gCivilian4:
        "ವಿಶೇಷ ಗುರುತು/ಅವಸ್ಥೆಯನ್ನು ವಿವರಿಸಿ; ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
      gCivilian5: "ಹ್ಯಾಂಡೋವರ್ ಆಯ್ಕೆ ಮಾಡಿ <strong>ಸಮರ್ಪಿಸಿ</strong> ಒತ್ತಿ.",
      gCivilianNext:
        "ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ದೃಢೀಕರಣ ತೋರಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಆಯ್ಕೆ ಪ್ರಕಾರ ಸುರಕ್ಷಿತವಾಗಿ ಹಸ್ತಾಂತರಿಸಲು ಸಿಬ್ಬಂದಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",
      gTourism1: "ಗ್ಯಾಲರಿ ಬ್ರೌಜ್ ಮಾಡಿ ಮತ್ತು ಯಾವುದೇ ಸ್ಥಳದ ವಿವರ ತೆರೆಯಿರಿ.",
      gTourism2: "ದೂರ, ಸಮಯ ಮತ್ತು ವಿಶೇಷತೆಗಳನ್ನು ನೋಡಿ.",
      gTourism3: "QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿ ಅಥವಾ ಲಿಂಕ್ ಒತ್ತಿ Google Maps ತೆರೆಯಿರಿ.",
      gKumari1: "ಕುಮಾರಿ ಪೋಲಿಸ್‌ನ ನವೀಕರಣಗಳು/ಪೋಸ್ಟ್‌ಗಳನ್ನು ಓದಿ.",
      gKumari2: "ಹೊಸ ಪೋಸ್ಟ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತಿದ್ದಂತೆ ತಾನೇ ತೋರುತ್ತವೆ.",
      gHelpline1: "ಸ್ಪೆಷಲ್ ಹೆಲ್ಪ್‌ಲೈನ್ ಪುಟ ತೆರೆಯುತ್ತದೆ.",
      gHelpline2: "ಸಂಪರ್ಕ/ಸಹಾಯ ವಿಷಯವನ್ನು ನಂತರ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
      gAbout1: "ಈ ಕಿಯೋಸ್ಕ್ ಅಪ್ಲಿಕೇಶನ್ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.",
      gSos1: "ತುರ್ತು ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಇದನ್ನು ಬಳಸಿ ಸಹಾಯ ಮಾಹಿತಿಯನ್ನು ತೆರೆಯಿರಿ.",
      // Form chips and labels
      itemsLost: "ಕಳೆದುಹೋದ ವಸ್ತುಗಳು",
      chooseAll: "ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      quickDetails: "ವೇಗದ ವಿವರಗಳು",
      itemsFound: "ಕನುಗೊನ್ನುವ ವಸ್ತುಗಳು",
      specifyOther: "ಇತರೆ ವಸ್ತುವನ್ನು ನಮೂದಿಸಿ",
      typeItemName: "ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ",
      condition: "ಪರಿಸ್ಥಿತಿ",
      condExcellent: "✨ ಅತ್ಯುತ್ತಮ",
      condGood: "👍 ಉತ್ತಮ",
      condDamaged: "🛠️ ಹಾನಿಯಾಗಿರುವುದು",
      whereFound: "ಎಲ್ಲಿ ಕಂಡುಬಂದಿತು?",
      whenFound: "ಯಾವಾಗ ಕಂಡುಬಂದಿತು?",
      handoverPref: "ಹ್ಯಾಂಡೋವರ್ ಆಯ್ಕೆ:",
      handoverNow: "ಈಗ ಹಸ್ತಾಂತರಿಸುತ್ತೇನೆ",
      handoverLater: "ನಂತರ ತರುತ್ತೇನೆ",
      uploadPhotoOptional: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ (ಐಚ್ಛಿಕ):",
      clickToUpload: "ಅಪ್ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
      // Items
      itemBag: "ಬ್ಯಾಗ್",
      itemWallet: "ವಾಲೆಟ್/ಪರ್ಸ್",
      itemPhone: "ಫೋನ್",
      itemKeys: "ತಾಳಗಳು",
      itemIdCard: "ಐಡಿ ಕಾರ್ಡ್",
      itemDocuments: "ಪತ್ರಗಳು",
      itemCash: "ನಗದು",
      itemJewellery: "ನಗಗಳು",
      itemLaptop: "ಲ್ಯಾಪ್‌ಟಾಪ್",
      itemTablet: "ಟಾಬ್ಲೆಟ್",
      itemUsb: "USB ಡ್ರೈವ್",
      itemCard: "💳 ಕ್ರೆಡಿಟ್/ಡೆಬಿಟ್ ಕಾರ್ಡ್",
      itemOther: "➕ ಇತರೆ",
    },
    kannada: {
      homeTitle: "ದಯವಿಟ್ಟು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      back: "← ಹಿಂದುಕ್ಕೆ",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      statusWelcome: "ಸ್ವಾಗತ! ದಯವಿಟ್ಟು ಒಂದು ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      svcMissing: "ಕಾಣೆಯಾದ ದೂರುಗಳು",
      svcTalk: "ಒಮ್ಮೆ ಮಾತನಾಡಿ",
      svcCivilian: "ಉತ್ತಮ ನಾಗರಿಕ",
      svcTourism: "ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
      svcKumari: "ಕುಮಾರಿ ಪೋಲಿಸ್",
      missingTitle: "ಫೀಡ್ ಫಾರ್ಮ್",
      username: "ಬಳಕೆದಾರ ಹೆಸರು:",
      mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ:",
      videoCallTitle: "ಅಧಿಕಾರಿಯೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ...",
      videoCallDesc:
        "ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ, ಒಬ್ಬ ಅಧಿಕಾರಿ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸ್ವೀಕರಿಸಿದ್ದಾರೆ ಮತ್ತು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸಲಾಗುವುದು.",
      videoStatusWaiting: "ವೀಡಿಯೊ ಸ್ಟ್ರೀಮ್‌ಗಾಗಿ ಕಾಯಲಾಗುತ್ತಿದೆ...",
      videoStatusConnected: "ಅಧಿಕಾರಿ ಸಂಪರ್ಕಗೊಂಡಿದ್ದಾರೆ",
      videoStatusMicHint: "ನಿಮ್ಮ ಮೈಕ್ರೋಫೋನ್ ಸಕ್ರಿಯವಾಗಿದೆ",
      address: "ವಿಳಾಸ:",
      missingObject: "ಕಾಣೆಯಾದ ವಸ್ತು:",
      foundObject: "ಕನುಗೊನ್ನುವ ವಸ್ತು:",
      details: "ವಿವರಗಳು:",
      send: "ಕಳುಹಿಸಿ",
      talkTitle: "ಒಮ್ಮೆ ಮಾತನಾಡಿ",
      uploadPicture: "ചിത്രം അപ്‌ಲೋಡ್ ചെയ്യുക:",
      outgoing: "ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆ:",
      requestCall: "ಕರೆಗೆ ವಿನಂತಿ",
      civilianTitle: "ಉತ್ತಮ ನಾಗರಿಕ",
      endCall: "ಕರೆ ಮುಗಿಸು",
      crimeName: "ಅಪರಾಧದ ಹೆಸರು:",
      crimeExplain: "ವ್ಯಕ್ತಿಯು ಮಾಡಿದ ಅಪರಾಧವನ್ನು ವಿವರಿಸಿ:",
      submit: "ಸಲ್ಲಿಸು",
      tourismTitle: "ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
      tourismInfo:
        "ಕನ್ನ್ಯಾಕುಮಾರಿ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಸುಸ್ವಾಗತ - ಸುಂದರ ಆಕರ್ಷಣೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      kumariTitle: "ಕುಮಾರಿ ಪೋಲೀಸ್ ಬಗ್ಗೆ",
      speak: "ಮಾತನಾಡಿ",
      speakStop: "ನಿಲ್ಲಿಸಿ",
      trPlaceholder: "ಶಬ್ದವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗುತ್ತಿದೆ...",
      trReady: "ಕೆಳಲು ಸಿದ್ಧವಾಗಿದೆ",
      trListening: "ಕೆಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ",
      errMissingObject: "ದಯವಿಟ್ಟು ಕಾಣೆಯಾದ ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      errFoundObject: "ದಯವಿಟ್ಟು ಪತ್ತೆಯಾದ ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      phName: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      phMobile: "ನಿಮ್ಮ 10 ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      phAddress: "ನಿಮ್ಮ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
      phOutgoing: "ನಿಮ್ಮ 10 ಅಂಕೆಯ ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      phMissingDetails: "ಕಾಣೆಯಾದ ವಸ್ತುವಿನ ವಿವರಗಳನ್ನು ನೀಡಿ...",
      // Tourism and Places
      home: "ಮುಖಪುಟ",
      scanQr: "ಈ QR ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
      openInMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
      from: "ಮುದಲ್",
      to: "ವರೆಗೆ",
      distance: "ದೂರ",
      speciality: "ವಿಶೇಷತೆ",
      openTime: "ತೆರೆಯುವ ಸಮಯ",
      closeTime: "ಮುಚ್ಚುವ ಸಮಯ",
      place1Title: "ವಿವೇಕಾನಂದ ರಾಕ್ ಮೆಮೋರಿಯಲ್",
      place2Title: "ತಿರುವಳ್ಳುವರ್ ಪ್ರತಿಮೆ",
      place3Title: "ಕನ್ಯಾಕುಮಾರಿ ಬೀಚ್",
      place4Title: "ಕನ್ಯಾಕುಮಾರಿ ಅಮ್ಮನ್ ದೇವಸ್ಥಾನ",
      place5Title: "ಗಾಂಧಿ ಸ್ಮಾರಕ",
      place6Title: "ಸೂರ್ಯಾಸ್ತ ಬಿಂದು",
      // Services (dashboard) + page titles
      svcHelpline: "ಹೆಲ್ಪ್‌ಲೈನ್",
      svcAbout: "ಬಗ್ಗೆ",
      svcGuide: "ಮಾರ್ಗದರ್ಶಿ",
      svcSos: "ತುರ್ತು SOS",
      helplineTitle: "ಹೆಲ್ಪ್‌ಲೈನ್",
      aboutTitle: "ಬಗ್ಗೆ",
      guideTitle: "ಮಾರ್ಗದರ್ಶಿ",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "ಈ ಬಳಕೆದಾರ ಮಾರ್ಗದರ್ಶಿ ಪ್ರತಿಯೊಂದು ಬಟನ್‌ಗಳ ಬಳಕೆ ಮತ್ತು ಸಮರ್ಪಣ后的后果的简单说明。",
      guideMissing: "ಕಾಣೆಯಾದ ದೂರುಗಳು",
      guideEmergency: "ತುರ್ತು ಕರೆ",
      guideCivilian: "ಉತ್ತಮ ನಾಗರಿಕ",
      guideTourism: "ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
      guideKumari: "ಕುಮಾರಿ ಪೋಲಿಸ್",
      guideHelpline: "ಹೆಲ್ಪ್‌ಲೈನ್",
      guideAbout: "ಬಗ್ಗೆ",
      guideSOS: "ತುರ್ತು SOS",
      chipReportLost: "ಕಳೆದುಹೋದ ವಸ್ತು ವರದಿ",
      chipReportFound: "ಕನುಗೊನ್ನುವ ವಸ್ತು ವರದಿ",
      chipUrgentOnly: "ತುರ್ತು ಕರೆಗಳು ಮಾತ್ರ",
      chipLivePosts: "ಲೈವ್ ಪೋಸ್ಟ್‌ಗಳು",
      chipEmergency: "ತುರ್ತು",
      whatNext: "ಮುಂದೆ ಏನು",
      guideTip:
        "ಸೂಚನೆ: ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಲು Back ಬಳಸಿ. Home ಭಾಷೆ ಆಯ್ಕೆ ಪರದೆಗೆ ಹಿಂತಿರುಗುತ್ತದೆ.",
      // Guide detailed steps
      gMissing1: "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು 10 ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      gMissing2: "ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
      gMissing3: "ಕಳೆದುಹೋದ ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಚೀಲ, ಪರ್ಸ್, ಫೋನ್, ಇತರ).",
      gMissing4:
        "ವಿವರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ನಮೂದಿಸಿ, ನಂತರ <strong>ಕಳುಹಿಸಿ</strong> ಒತ್ತಿ.",
      gMissingNext:
        "ನಿಮ್ಮ ದೂರು ಪೊಲೀಸ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಅವರು ಪರಿಶೀಲಿಸಿ ಶೀಘ್ರ ಉತ್ತರಿಸುತ್ತಾರೆ.",
      gEmergency1: "ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.",
      gEmergency2:
        "ಐಚ್ಛಿಕವಾಗಿ, ನಿಮ್ಮ ವಿನಂತಿಗೆ ಸಂಬಂಧಿತ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ.",
      gEmergency3:
        "ನೀವು ಕರೆ ಮಾಡಬೇಕಾದ 10 ಅಂಕೆಯ <strong>ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆ</strong> ನಮೂದಿಸಿ.",
      gEmergency4: "<strong>ಕಾಲ್ ಅಭ್ಯರ್ಥನೆ</strong> ಒತ್ತಿ ಸಲ್ಲಿಸಿ.",
      gEmergencyNext:
        "ನಿಮ್ಮ ವಿನಂತಿ ಈ ಕಿಯೋಸ್ಕ್‌ನಲ್ಲಿ ದಾಖಲಾಗುತ್ತದೆ ಮತ್ತು ದೃಢೀಕರಣ ತೋರಿಸಲಾಗುತ್ತದೆ. ನೀವು ನೀಡಿದ ಸಂಖ್ಯೆಗೆ ಸಿಬ್ಬಂದಿ ಕರೆ ಮಾಡುತ್ತಾರೆ. ಗೌಪ್ಯತೆಗೆ, ಫಾರ್ಮ್ ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಸ್ವಯಂ ತೆರವುಗೊಳ್ಳುತ್ತದೆ.",
      gCivilian1: "ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮತ್ತು ವಿಳಾಸ ನಮೂದಿಸಿ.",
      gCivilian2: "ಕನುಗೊನ್ನುವ ವಸ್ತು ಆಯ್ಕೆಮಾಡಿ.",
      gCivilian3: "ಎಲ್ಲಿ, ಯಾವಾಗ ಪತ್ತೆಯಾಯಿತು ಎಂಬುದನ್ನು ಸೇರ್ಸಿ.",
      gCivilian4:
        "ವಿಶೇಷ ಗುರುತು/ಅವಸ್ಥೆಯನ್ನು ವಿವರಿಸಿ; ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
      gCivilian5: "ಹ್ಯಾಂಡೋವರ್ ಆಯ್ಕೆ ಮಾಡಿ <strong>ಸಮರ್ಪಿಸಿ</strong> ಒತ್ತಿ.",
      gCivilianNext:
        "ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ದೃಢೀಕರಣ ತೋರಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಆಯ್ಕೆ ಪ್ರಕಾರ ಸುರಕ್ಷಿತವಾಗಿ ಹಸ್ತಾಂತರಿಸಲು ಸಿಬ್ಬಂದಿ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",
      gTourism1: "ಗ್ಯಾಲರಿ ಬ್ರೌಜ್ ಮಾಡಿ ಮತ್ತು ಯಾವುದೇ ಸ್ಥಳದ ವಿವರ ತೆರೆಯಿರಿ.",
      gTourism2: "ದೂರ, ಸಮಯ ಮತ್ತು ವಿಶೇಷತೆಗಳನ್ನು ನೋಡಿ.",
      gTourism3: "QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿ ಅಥವಾ ಲಿಂಕ್ ಒತ್ತಿ Google Maps ತೆರೆಯಿರಿ.",
      gKumari1: "ಕುಮಾರಿ ಪೋಲಿಸ್‌ನ ನವೀಕರಣಗಳು/ಪೋಸ್ಟ್‌ಗಳನ್ನು ಓದಿ.",
      gKumari2: "ಹೊಸ ಪೋಸ್ಟ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತಿದ್ದಂತೆ ತಾನೇ ತೋರುತ್ತವೆ.",
      gHelpline1: "ಸ್ಪೆಷಲ್ ಹೆಲ್ಪ್‌ಲೈನ್ ಪುಟ ತೆರೆಯುತ್ತದೆ.",
      gHelpline2: "ಸಂಪರ್ಕ/ಸಹಾಯ ವಿಷಯವನ್ನು ನಂತರ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
      gAbout1: "ಈ ಕಿಯೋಸ್ಕ್ ಅಪ್ಲಿಕೇಶನ್ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ.",
      gSos1: "ತುರ್ತು ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಇದನ್ನು ಬಳಸಿ ಸಹಾಯ ಮಾಹಿತಿಯನ್ನು ತೆರೆಯಿರಿ.",
      // Form chips and labels
      itemsLost: "ಕಳೆದುಹೋದ ವಸ್ತುಗಳು",
      chooseAll: "ಅನ್ವಯಿಸುವ ಎಲ್ಲವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      quickDetails: "ವೇಗದ ವಿವರಗಳು",
      itemsFound: "ಕನುಗೊನ್ನುವ ವಸ್ತುಗಳು",
      specifyOther: "ಇತರೆ ವಸ್ತುವನ್ನು ನಮೂದಿಸಿ",
      typeItemName: "ವಸ್ತುವಿನ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ",
      condition: "ಪರಿಸ್ಥಿತಿ",
      condExcellent: "✨ ಅತ್ಯುತ್ತಮ",
      condGood: "👍 ಉತ್ತಮ",
      condDamaged: "🛠️ ಹಾನಿಯಾಗಿರುವುದು",
      whereFound: "ಎಲ್ಲಿ ಕಂಡುಬಂದಿತು?",
      whenFound: "ಯಾವಾಗ ಕಂಡುಬಂದಿತು?",
      handoverPref: "ಹ್ಯಾಂಡೋವರ್ ಆಯ್ಕೆ:",
      handoverNow: "ಈಗ ಹಸ್ತಾಂತರಿಸುತ್ತೇನೆ",
      handoverLater: "ನಂತರ ತರುತ್ತೇನೆ",
      uploadPhotoOptional: "ಫೋಟೋ ಅಪ್‌ಲೋಡ್ (ಐಚ್ಛಿಕ):",
      clickToUpload: "ಅಪ್ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
      // Items
      itemBag: "ಬ್ಯಾಗ್",
      itemWallet: "ವಾಲೆಟ್/ಪರ್ಸ್",
      itemPhone: "ಫೋನ್",
      itemKeys: "ತಾಳಗಳು",
      itemIdCard: "ಐಡಿ ಕಾರ್ಡ್",
      itemDocuments: "ಪತ್ರಗಳು",
      itemCash: "ನಗದು",
      itemJewellery: "ನಗಗಳು",
      itemLaptop: "ಲ್ಯಾಪ್‌ಟಾಪ್",
      itemTablet: "ಟಾಬ್ಲೆಟ್",
      itemUsb: "USB ಡ್ರೈವ್",
      itemCard: "💳 ಕ್ರೆಡಿಟ್/ಡೆಬಿಟ್ ಕಾರ್ಡ್",
      itemOther: "➕ ಇತರೆ",
    },
    telugu: {
      homeTitle: "దయచేసి భాషను ఎంచుకోండి",
      back: "← వెనుకకు",
      dashboard: "డాష్‌బోర్డ్",
      statusWelcome: "స్వాగతం! దయచేసి సేవను ఎంచుకోండి",
      svcMissing: "కోల్పోయిన ఫిర్యాదులు",
      svcTalk: "ఒక్కసారి మాట్లాడండి",
      svcCivilian: "మంచి పౌరుడు",
      svcTourism: "పర్యాటక మార్గదర్శి",
      svcKumari: "కుమారి పోలీస్",
      missingTitle: "ఫిర్యాదు పత్రం",
      username: "వాడుకరి పేరు:",
      mobile: "మొబైల్ నంబర్:",
      videoCallTitle: "అధికారితో కనెక్ట్ అవుతోంది...",
      videoCallDesc:
        "దయచేసి వేచి ఉండండి, ఒక అధికారి మీ అభ్యర్థనను అంగీకరించారు మరియు త్వరలో కనెక్ట్ చేయబడతారు.",
      videoStatusWaiting: "వీడియో స్ర్టీముకు వేచి ఉంది...",
      videoStatusConnected: "అధికారితో కనెక్ట్ అయ్యారు",
      videoStatusMicHint: "మీ మైక్రోఫోన్ పనిచేస్తోంది",
      address: "చిరునామా:",
      missingObject: "కోల్పోయిన వస్తువు:",
      foundObject: "కనుగొన్న వస్తువు:",
      details: "వివరాలు:",
      send: "పంపండి",
      talkTitle: "ఒక్కసారి మాట్లాడండి",
      uploadPicture: "చిత్రాన్ని అప్లోడ్ చేయండి:",
      outgoing: "అవుట్‌గోయింగ్ నంబర్:",
      requestCall: "కాల్ అభ్యర్థన",
      civilianTitle: "మంచి పౌరుడు",
      endCall: "కాల్ ముగించు",
      crimeName: "నేరం పేరు:",
      crimeExplain: "వ్యక్తి చేసిన నేరాన్ని వివరించండి:",
      submit: "సమర్పించండి",
      tourismTitle: "పర్యాటక మార్గదర్శి",
      tourismInfo:
        "కన్యాకుమారి పర్యాటక గైడ్‌కు స్వాగతం - అందమైన ఆకర్షణలను అన్వేషించండి",
      kumariTitle: "కుమారి పోలీస్ గురించి",
      speak: "మాట్లాడండి",
      speakStop: "ఆపండి",
      trPlaceholder: "ఆడియోను వచనంగా మారుస్తోంది...",
      trReady: "వినడానికి సిద్ధంగా ఉంది",
      trListening: "వింటోంది... ఇప్పుడు మాట్లాడండి",
      errMissingObject: "దయచేసి కోల్పోయిన వస్తువును ఎంచుకోండి",
      errFoundObject: "దయచేసి కనుగొన్న వస్తువును ఎంచుకోండి",
      phName: "మీ పేరు నమోదు చేయండి",
      phMobile: "మీ 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి",
      phAddress: "మీ నివాస చిరునామాను నమోదు చేయండి",
      phOutgoing: "10 అంకెల అవుట్‌గోయింగ్ నంబర్‌ను నమోదు చేయండి",
      phMissingDetails: "కోల్పోయిన వస్తువు గురించి వివరాలను ఇవ్వండి...",
      // Tourism and Places
      home: "హోమ్",
      scanQr: "ఈ QR‌ను స్కాన్ చేయండి",
      openInMaps: "గూగుల్ మ్యాప్స్‌లో తెరవండి",
      from: "నుండి",
      to: "వరకు",
      distance: "దూరం",
      speciality: "ప్రత్యేకత",
      openTime: "తెరవబడే సమయం",
      closeTime: "మూసే సమయం",
      place1Title: "వివేకానంద రాక్ స్మారకం",
      place2Title: "తిరువళ్లುವర్ విగ్రహం",
      place3Title: "కన్యాకుుమారి బీచ్",
      place4Title: "కన్యాకుుమారి అమ్మన్ దేవాలయం",
      place5Title: "గాంధీ స్మారకం",
      place6Title: "సూర్యాస్తమయ పాయింట్",
      // Services (dashboard) + page titles
      svcHelpline: "హెల్ప్‌లైన్",
      svcAbout: "గురించి",
      svcGuide: "మార్గదర్శకం",
      svcSos: "ఎమర్జెన్సీ SOS",
      helplineTitle: "హెల్ప్‌లైన్",
      aboutTitle: "గురించి",
      guideTitle: "మార్గదర్శకం",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "ఈ యూజర్ గైడ్‌లో ప్రతీ బటన్ గురించి మరియు సమర్పించిన తర్వాత ఏమి జరుగుతుందో సులభంగా వివరిస్తుంది.",
      guideMissing: "కోల్పోయిన ఫిర్యాదులు",
      guideEmergency: "ఎమర్జెన్సీ కాల్",
      guideCivilian: "మంచి పౌరుడు",
      guideTourism: "పర్యాటక మార్గదర్శి",
      guideKumari: "కుమారి పోలీస్",
      guideHelpline: "హెల్ప్‌లైన్",
      guideAbout: "గురించి",
      guideSOS: "ఎమర్జెన్సీ SOS",
      chipReportLost: "కಳೆದುಹోద వಸ್ತువు నివేదించండి",
      chipReportFound: "కనుగొన్న వస్తువు నివేదించండి",
      chipUrgentOnly: "తక్షణ కాల్స్ మాత్రమే",
      chipLivePosts: "లైవ్ పోస్టులు",
      chipEmergency: "అత్యవసరము",
      whatNext: "తరువాత ఏమౌతుంది",
      guideTip:
        "టిప్: డ్యాష్‌బోర్డుకు తిరిగి వెళ్లడానికి Back వాడండి. Home భాష ఎంపికకు తిరిగి వెళ్తుంది.",
      // Guide detailed steps
      gMissing1: "మీ పేరు, 10 అంకెల మొబైల్ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
      gMissing2: "చిరునామా నమోదు చేయండి.",
      gMissing3: "కోల్పోయిన వస్తువును ఎంచుకోండి (బ్యాగ్, వాలెట్, ఫోన్, ఇతర).",
      gMissing4:
        "వివరాలు స్పష్టంగా నమోదు చేసి <strong>పంపండి</strong> నొక్కండి.",
      gMissingNext:
        "మీ ఫిర్యాదు పోలీస్ డ్యాష్‌బోర్డ్‌కు పంపబడింది. వారు పరిశీలించి త్వరలో స్పందిస్తారు.",
      gEmergency1: "పేరు, మొబైల్ నంబర్, చిరునామా నమోదు చేయండి.",
      gEmergency2: "ఐచ్చికంగా, మీ అభ్యర్థనకు సంబంధించిన చిత్రం అప్లోడ్ చేయండి.",
      gEmergency3:
        "మీరు కాల్ చేయాలనుకునే 10 అంకెల <strong>ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆ</strong> ఇవ్వండి.",
      gEmergency4: "<strong>కాల్ అభ్యర్థన</strong> నొక్కి సమర్పించండి.",
      gEmergencyNext:
        "మీ అభ్యర్థన ఈ కియోಸ್ಕ్‌లో నమోదవుతుంది మరియు నిర్ధారణ చూపబడుతుంది. మీరు ఇచ్చిన నంబర్‌కు స్టాఫ్ కాల్ చేస్తారు. గోప్యత కోసం, ఫార్మ్ కొంత సేపటికి ఆటోమేటిక్‌గా క్లియర్ అవుతుంది.",
      gCivilian1: "మీ పేరు, మొబైల్ నంబర్, చిరునామా నమోదు చేయండి.",
      gCivilian2: "కనుగొన్న వస్తువు ఎంచుకోండి.",
      gCivilian3: "ఎక్కడ, ఎప్పుడు దొరికిందో జోడించండి.",
      gCivilian4: "ప్రత్యేక గుర్తులు/స్థితి వివరించండి; ఫోటో అప్లోడ్ చేయవచ్చు.",
      gCivilian5:
        "హ్యాండోವర్ ఎంపికను ఎంచుకుని <strong>సమర్పించండి</strong> నొక్కండి.",
      gCivilianNext:
        "స్క్రీన్‌పై నిర్ధారణ చూపబడుతుంది. మీ ఎంపిక ప్రకారం సురక్షితంగా అప్పగించేందుకు సిబ్బంది మార్గనిర్దేశం చేస్తారు.",
      gTourism1: "గ్యాలరీని బ్రౌజ్ చేసి ఏదైనా స్థల వివరాలను తెరవండి.",
      gTourism2: "దూరం, సమయం, ప్రత్యేకతలు చూడండి.",
      gTourism3: "QR కోడ్ స్కాన్ చేయండి లేదా లింక్ నొక్కి Google Maps తెరవండి.",
      gKumari1: "కుమారి పోలీస్ అప్‌డేట్స్/పోస్టులను చదవండి.",
      gKumari2: "కొత్త పోస్ట్‌లు లభ్యమైతే స్వయంప్రేరితంగా కనిపిస్తాయి.",
      gHelpline1: "ప్రత్యేక హెల్ప్‌లైన్ పేజీ తెరుచుకుంటుంది.",
      gHelpline2: "సంప్రదింపు/సహాయం కంటెంట్ తర్వాత జోడిస్తాం.",
      gAbout1: "ఈ కియోస్క్ యాప్ గురించి తెలుసుకోండి.",
      gSos1: "అవసర సమయంలో మాత్రమే దీన్ని ఉపయోగించి సహాయం సమాచారాన్ని తెరవండి.",
      // Form chips and labels
      itemsLost: "కಳೆದುಹೋದ వస్తువులు",
      chooseAll: "సంబంధితవన్నీ ఎంచుకోండి",
      quickDetails: "త్వరిత వివరాలు",
      itemsFound: "కనుగొన్న వస్తువులు",
      specifyOther: "ఇతర వస్తువును పేర్కొనండి",
      typeItemName: "వస్తువు పేరును టైప్ చేయండి",
      condition: "ಪರಿಸ್ಥಿತಿ",
      condExcellent: "✨ అతి ఉత్తమం",
      condGood: "👍 మంచి",
      condDamaged: "🛠️ దెబ్బతిన్నది",
      whereFound: "ఎక్కడ దొరికింది?",
      whenFound: "ఎప్పుడు దొరికింది?",
      handoverPref: "అప్పగింపు ఎంపిక:",
      handoverNow: "ఇప్పుడే అప్పగిస్తాను",
      handoverLater: "తరువాత తీసుకొస్తాను",
      uploadPhotoOptional: "ఫోటో అప్లోడ్ (ఐచ్ఛికం):",
      clickToUpload: "అప్లోడ్ చేయడానికి క్లిక్ చేయండి",
      // Items
      itemBag: "బ్యాగ్",
      itemWallet: "వాలెట్/పర్స్",
      itemPhone: "ఫోన్",
      itemKeys: "తాళాలు",
      itemIdCard: "ఐడి కార్డు",
      itemDocuments: "పత్రాలు",
      itemCash: "నగదు",
      itemJewellery: "నగలు",
      itemLaptop: "ల్యాప్‌టాప్",
      itemTablet: "టాబ్లెట్",
      itemUsb: "USB డ్రైవ్",
      itemCard: "💳 క్రెడిట్/డెబిట్ కార్డు",
      itemOther: "➕ ఇతర",
    },
    hindi: {
      homeTitle: "कृपया भाषा चुनें",
      back: "← वापस",
      dashboard: "डैशबोर्ड",
      statusWelcome: "स्वागत है! कृपया सेवा चुनें",
      svcMissing: "लापता शिकायतें",
      svcTalk: "वन टाइम टॉक",
      svcCivilian: "अच्छा नागरिक",
      svcTourism: "पर्यटन मार्गदर्शक",
      svcKumari: "कुमारी पुलिस",
      missingTitle: "शिकायत फॉर्म",
      username: "उपयोगकर्ता नाम:",
      mobile: "मोबाइल नंबर:",
      videoCallTitle: "अधिकारी से जुड़ रहा है...",
      videoCallDesc:
        "कृपया प्रतीक्षा करें, एक अधिकारी ने आपके अनुरोध को स्वीकार कर लिया है और जल्द ही जुड़ जाएगा।",
      videoStatusWaiting: "वीडियो स्ट्रीम की प्रतीक्षा है...",
      videoStatusConnected: "अधिकारी जुड़ गया है",
      videoStatusMicHint: "आपका माइक्रोफ़ोन सक्रिय है",
      address: "पता:",
      missingObject: "लापता वस्तु:",
      foundObject: "मिली हुई वस्तु:",
      details: "विवरण:",
      send: "भेजें",
      talkTitle: "वन टाइम टॉक",
      uploadPicture: "तस्वीर अपलोड करें:",
      outgoing: "आउटगोइंग नंबर:",
      requestCall: "कॉल का अनुरोध",
      civilianTitle: "अच्छा नागरिक",
      endCall: "कॉल समाप्त करें",
      crimeName: "अपराध का नाम:",
      crimeExplain: "व्यक्ति द्वारा किए गए अपराध को समझाएं:",
      submit: "जमा करें",
      tourismTitle: "पर्यटन मार्गदर्शक",
      tourismInfo:
        "कन्याकुमारी पर्यटन गाइड में आपका स्वागत है - सुंदर आकर्षणों का अन्वेषण करें",
      kumariTitle: "कुमारी पुलिस के बारे में",
      speak: "बोलें",
      speakStop: "रुकें",
      trPlaceholder: "ऑडियो को टेक्स्ट में बदला जा रहा है...",
      trReady: "सुनने के लिए तैयार",
      trListening: "सुन रहा है... अब बोलें",
      errMissingObject: "कृपया लापता वस्तु चुनें",
      errFoundObject: "कृपया मिली हुई वस्तु चुनें",
      phName: "अपना नाम दर्ज करें",
      phMobile: "अपना 10-अंकों का मोबाइल नंबर दर्ज करें",
      phAddress: "अपना पता दर्ज करें",
      phOutgoing: "10-अंकों का आउटगोइंग नंबर दर्ज करें",
      phMissingDetails: "लापता वस्तु की विस्तृत जानकारी दें...",
      // Tourism and Places
      home: "होम",
      scanQr: "इस क्यूआर को स्कैन करें",
      openInMaps: "गूगल मैप्स में खोलें",
      from: "से",
      to: "तक",
      distance: "दूरी",
      speciality: "विशेषता",
      openTime: "खुलने का समय",
      closeTime: "बंद होने का समय",
      place1Title: "विवेकानंद रॉक मेमोरियल",
      place2Title: "थिरुवल्लुवर प्रतिमा",
      place3Title: "कन्याकुमारी बीच",
      place4Title: "कन्याकुमारी मंदिर",
      place5Title: "गांधी स्मारक",
      place6Title: "सनसेट प्वाइंट",
      // Services (dashboard) + page titles
      svcHelpline: "हेल्पलाइन",
      svcAbout: "परिचय",
      svcGuide: "मार्गदर्शिका",
      svcSos: "आपातकालीन SOS",
      helplineTitle: "हेल्पलाइन",
      aboutTitle: "परिचय",
      guideTitle: "मार्गदर्शिका",
      sosTitle: "SOS",
      // Guide view
      guideIntro:
        "यह यूज़र गाइड डैशबोर्ड के हर बटन और सबमिट करने के बाद क्या होता है इसे सरल चरणों में समझाता है।",
      guideMissing: "लापता शिकायतें",
      guideEmergency: "आपातकालीन कॉल",
      guideCivilian: "अच्छा नागरिक",
      guideTourism: "पर्यटन मार्गदर्शक",
      guideKumari: "कुमारी पुलिस",
      guideHelpline: "हेल्पलाइन",
      guideAbout: "परिचय",
      guideSOS: "आपातकालीन SOS",
      chipReportLost: "खोई हुई वस्तु रिपोर्ट करें",
      chipReportFound: "मिली हुई वस्तु रिपोर्ट करें",
      chipUrgentOnly: "केवल अत्यावश्यक कॉल",
      chipLivePosts: "लाइव पोस्ट्स",
      chipEmergency: "आपातकाल",
      whatNext: "आगे क्या होगा",
      guideTip:
        "टिप: डैशबोर्ड पर लौटने के लिए Back का उपयोग करें। Home भाषा चयन पर लौटता है।",
      // Guide detailed steps
      gMissing1: "अपना नाम और 10 अंकों का मोबाइल नंबर दर्ज करें।",
      gMissing2: "पता लिखें।",
      gMissing3: "लापता वस्तु चुनें (बैग, वॉलेट, फोन, अन्य)।",
      gMissing4: "विवरण स्पष्ट रूप से लिखें, फिर <strong>भेजें</strong> दबाएं।",
      gMissingNext:
        "आपकी शिकायत पुलिस डैशबोर्ड पर भेज दी गई है। वे जांचकर जल्द जवाब देंगे।",
      gEmergency1: "अपना नाम, मोबाइल नंबर और पता दर्ज करें।",
      gEmergency2: "विकल्प रूप में, अपनी अनुरोध से संबंधित तस्वीर अपलोड करें।",
      gEmergency3:
        "जिस 10-अंकीय <strong>आउटगोइंग नंबर</strong> पर कॉल करनी है, वह दर्ज करें।",
      gEmergency4: "<strong>कॉल का अनुरोध</strong> दबाकर सबमिट करें।",
      gEmergencyNext:
        "आपका अनुरोध इस कियोस्क में दर्ज हो जाता है और पुष्टि दिखाई जाती है। स्टाफ कॉल करेगा उस नंबर पर जिसे आपने प्रदान किया है। गोपनीयता के लिए, फॉर्म कुछ देर में अपने आप साफ हो जाता है।",
      gCivilian1: "अपना नाम, मोबाइल नंबर और पता दर्ज करें।",
      gCivilian2: "मिली हुई वस्तु चुनें।",
      gCivilian3: "जहां और कब मिला, वह जोड़ें।",
      gCivilian4: "विशेष पहचान/स्थिति लिखें; चाहें तो फोटो अपलोड करें।",
      gCivilian5: "हस्तांतरण विकल्प चुनें और सबमिट करें।",
      gCivilianNext:
        "स्क्रीन पर पुष्टि दिखाई जाएगी। आपकी पसंद के अनुसार सुरक्षित तरीके से हस्तांतरित करने में स्टाफ आपकी सहायता करेगा।",
      gTourism1: "गैलरी ब्राउज़ करें और किसी भी स्थान पर टैप करके विवरण देखें।",
      gTourism2: "दूरी, समय और विशेषता देखें।",
      gTourism3: "QR स्कैन करें या लिंक दबाकर Google Maps खोलें।",
      gKumari1: "कुमारी पुलिस के अपडेट/पोस्ट पढ़ें।",
      gKumari2: "नए पोस्ट उपलब्ध होते ही अपने आप दिखने लगेंगे।",
      gHelpline1: "एक समर्पित हेल्पलाइन पेज खुलता है।",
      gHelpline2: "संपर्क/सहायता सामग्री यहां जोड़ी जाएगी।",
      gAbout1: "इस कियोस्क एप्लिकेशन के बारे में जानें।",
      gSos1:
        "आपात स्थितियों में केवल इसका उपयोग करें, सहायता जानकारी जल्दी से प्राप्त करने के लिए।",
      // Form chips and labels
      itemsLost: "खोई हुई वस्तुएँ",
      chooseAll: "सभी संबंधित विकल्प चुनें",
      quickDetails: "त्वरित विवरण",
      itemsFound: "मिली हुई वस्तुएँ",
      specifyOther: "अन्य वस्तु बताएं",
      typeItemName: "वस्तु का नाम लिखें",
      condition: "स्थिति",
      condExcellent: "✨ उत्कृष्ट",
      condGood: "👍 अच्छा",
      condDamaged: "🛠️ क्षतिग्रस्त",
      whereFound: "कहाँ मिला?",
      whenFound: "कब मिला?",
      handoverPref: "सौंपने की पसंद:",
      handoverNow: "अभी सौंपूंगा",
      handoverLater: "बाद में लाऊंगा",
      uploadPhotoOptional: "फोटो अपलोड (वैकल्पिक):",
      clickToUpload: "अपलोड करने के लिए क्लिक करें",
      // Items
      itemBag: "बैग",
      itemWallet: "वॉलेट/पर्स",
      itemPhone: "फोन",
      itemKeys: "चाबियाँ",
      itemIdCard: "आईडी कार्ड",
      itemDocuments: "दस्तावेज़",
      itemCash: "नकद",
      itemJewellery: "आभूषण",
      itemLaptop: "लैपटॉप",
      itemTablet: "टैबलेट",
      itemUsb: "USB ड्राइव",
      itemCard: "💳 क्रेडिट/डेबिट कार्ड",
      itemOther: "➕ अन्य",
    },
  },

  // Reset a view to a fresh state (like first load)
  resetView(viewId) {
    const root = document.getElementById(viewId);
    if (!root) return;
    // Blur any focused element to avoid scroll anchoring on return
    try {
      if (
        document.activeElement &&
        typeof document.activeElement.blur === "function"
      ) {
        document.activeElement.blur();
      }
    } catch (_) {}
    // Reset any forms
    root.querySelectorAll("form").forEach((f) => {
      try {
        f.reset();
      } catch (_) {}
    });
    // Clear success messages
    root
      .querySelectorAll(".success-message, .status-message")
      .forEach((el) => (el.style.display = "none"));
    // Clear any selected chips/buttons
    root.querySelectorAll(".item-chip.selected").forEach((el) => {
      el.classList.remove("selected");
      el.removeAttribute("aria-pressed");
    });
    // Reset submit buttons
    root
      .querySelectorAll('button[type="submit"], .submit-btn')
      .forEach((btn) => {
        btn.disabled = false;
        if (btn.dataset.originalText) {
          btn.innerText = btn.dataset.originalText;
        }
        btn.classList.remove("loading");
      });
    // Scroll containers to top
    [window].forEach((w) => {
      try {
        w.scrollTo(0, 0);
      } catch (_) {}
    });
    try {
      if (document.scrollingElement) document.scrollingElement.scrollTop = 0;
    } catch (_) {}
    root
      .querySelectorAll(
        ".info-container, .form-container, .gallery-container, .info-content, .main-content, .form-screen .main-content"
      )
      .forEach((c) => (c.scrollTop = 0));
  },
  // Embedded English translation pack (source of truth for English)
  enPack: {
    language: "english",
    screens: [
      {
        id: "view-home",
        title: "Home / Language Selection",
        content: [
          "Kumari Kavalan",
          "Official Citizen Service Kiosk • Kanyakumari District Police",
          "Please select your language",
          "தமிழ்",
          "English",
          "മലയാളം",
          "ಕನ್ನಡ",
          "తెలుగు",
          "हिंदी",
        ],
      },
      {
        id: "tourist-place-7",
        title: "Tourist Place 7 – Lemur Beach",
        content: [
          "Lemur Beach",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Lemur Beach, Ganapathipuram, Nagercoil",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-8",
        title: "Tourist Place 8 – Chothavilai Beach",
        content: [
          "Chothavilai Beach",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Chothavilai Beach, Tamil Nadu",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-9",
        title: "Tourist Place 9 – Vattakottai Fort",
        content: [
          "Vattakottai Fort",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Vattakottai Fort, Vattakkottai",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-10",
        title: "Tourist Place 10 – Sanguthurai Beach",
        content: [
          "Sanguthurai Beach",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari, Tamil Nadu",
          "To",
          "Sanguthurai Beach, Tamil Nadu",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-11",
        title: "Tourist Place 11 – Padmanabhapuram Palace",
        content: [
          "Padmanabhapuram Palace",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Chakala, Thuckalay",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-12",
        title: "Tourist Place 12 – Mathoor Hanging Trough",
        content: [
          "Mathoor Hanging Trough",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-13",
        title: "Tourist Place 13 – Muttom Beach",
        content: [
          "Muttom Beach",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Muttom Beach, Vellimalai, Muttom",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-14",
        title: "Tourist Place 14 – Thengapattanam Beach",
        content: [
          "Thengapattanam Beach",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Thengapattanam Beach, Thengapattanam",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-15",
        title: "Tourist Place 15 – Udayagiri Fort",
        content: [
          "Udayagiri Fort",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari",
          "To",
          "Udayagiri Fort, Padmanabhapuram",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-16",
        title: "Tourist Place 16 – Kaalimalai View Point",
        content: [
          "Kaalimalai View Point",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari, Tamil Nadu",
          "To",
          "Kaalimalai View Point, F69F+5WQ, Pathukani",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-17",
        title: "Tourist Place 17 – Kalikesam Eco Camp",
        content: [
          "Kalikesam Eco Camp",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari, Tamil Nadu",
          "To",
          "Kalikesam Eco Camp, 9CH5+66R, Keeriparai",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "tourist-place-18",
        title: "Tourist Place 18 – Mambazhathuraiyar Reservoir",
        content: [
          "Mambazhathuraiyar Reservoir",
          "← Back",
          "Home",
          "From",
          "Kanyakumari Beach, Kanniyakumari, Tamil Nadu",
          "To",
          "Mambazhathuraiyar Reservoir, Tamil Nadu",
          "Scan this QR",
          "Open in Google Maps",
        ],
      },
      {
        id: "view-english",
        title: "Dashboard",
        content: [
          "Dashboard",
          "← Back",
          "← Home",
          "Complaint Registration",
          "Emergency Call",
          "Found Item Registration form",
          "Tourism Guide",
          "Kumari Police Blog Page",
          "Helpline",
          "About",
          "User Guide",
          "emergency SOS",
        ],
      },
      {
        id: "view-missing",
        title: "Missing Complaint Form",
        content: [
          "Complaint Form",
          "← Back",
          "Home",
          "UserName:",
          "enter your name",
          "Mobile no:",
          "enter your 10-digit mobile number",
          "Address:",
          "enter your residential address",
          "Items lost",
          "Choose all that apply",
          "Bag",
          "Wallet/Purse",
          "Phone",
          "Keys",
          "ID Card",
          "Documents",
          "Cash",
          "Jewellery",
          "Laptop",
          "Tablet",
          "USB Drive",
          "Credit/Debit Card",
          "Other",
          "Specify other item",
          "Type the item name",
          "Details:",
          "Please provide detailed information about the missing item...",
          "Send",
          "Complaint submitted successfully!",
        ],
      },
      {
        id: "view-talk",
        title: "Emergency Video Call Form",
        content: [
          "Emergency Call",
          "← Back",
          "Home",
          "Your Name:",
          "enter your name",
          "Your Mobile Number:",
          "enter your 10-digit mobile number",
          "Person to Call:",
          "enter the name of person to call",
          "Their Mobile Number:",
          "enter the 10-digit mobile number",
          "Reason for Calling (Optional):",
          "enter reason for calling (optional)",
          "request call",
          "Call request submitted successfully!",
          "You will receive a call shortly.",
        ],
      },
      {
        id: "view-civilian",
        title: "Found Item Registration Form",
        content: [
          "Found Item Registration form",
          "← Back",
          "Home",
          "UserName:",
          "enter your name",
          "Mobile no:",
          "enter your 10-digit mobile number",
          "Address:",
          "enter your residential address",
          "Quick details",
          "Items found",
          "Bag",
          "Wallet/Purse",
          "Phone",
          "Keys",
          "ID Card",
          "Documents",
          "Cash",
          "Jewellery",
          "Laptop",
          "Tablet",
          "USB Drive",
          "Credit/Debit Card",
          "Other",
          "Specify other item",
          "Type the item name",
          "Where did you find it?",
          "e.g., Near bus stand, Platform 2",
          "When did you find it?",
          "Describe the found item:",
          "Add unique marks, condition, brand/model, etc.",
          "submit",
          "Register",
          "Your report has been submitted successfully.",
          "Police will investigate the matter.",
        ],
      },
      {
        id: "view-tourism",
        title: "Tourism Gallery",
        content: [
          "Tourism Guide",
          "← Back",
          "Home",
          "Welcome to Kanyakumari Tourist Guide - Explore the beautiful attractions",
          "Lemur Beach",
          "Chothavilai Beach",
          "Vattakottai Fort",
          "Sanguthurai Beach",
          "Padmanabhapuram Palace",
          "Mathoor Hanging Trough",
          "Muttom Beach",
          "Thengapattanam Beach",
          "Udayagiri Fort",
          "Kaalimalai View Point",
          "Kalikesam Eco Camp",
          "Mambazhathuraiyar Reservoir",
        ],
      },
      {
        id: "view-kumari",
        title: "Kumari Police Blog Page",
        content: [
          "About Kumari Police Blog Page",
          "← Back",
          "Home",
          "No posts available yet.",
        ],
      },
      {
        id: "view-helpline",
        title: "Helpline",
        content: [
          "Helpline",
          "← Back",
          "Home",
          "KANNIYAKUMARI DISTRICT POLICE",
          "Official contact directory – phone numbers are provided for immediate reference.",
          "KANNIYAKUMARI DISTRICT POLICE – Contact Directory",
          "SL.No",
          "Station",
          "Name",
          "Rank",
          "Phone Number",
          "Tourist Patrol (4 wheeler)",
          "Tr.Venkatesh",
          "HC 1069",
          "9498197605",
          "Tourist Patrol (4 wheeler)",
          "Tr.Bernath Jehin",
          "PC 2133",
          "9498205806",
          "Tourist Patrol (2 wheeler)",
          "Tr.Manikandan",
          "PC 2024",
          "9659827061",
          "Tourist Patrol (2 wheeler)",
          "Tr.Vijin",
          "PC 3218",
          "9498209195",
          "Kanniyakumari Station Police",
          "Tr.Saravanan",
          "Kanniyakumari Station Police",
          "Inspector",
          "9498104809",
          "Tr.Vinish Babu",
          "SI",
          "9498190967",
          "Tmt.EakiThai",
          "WSI",
          "9498193685",
          "Tr.Mohan",
          "SSI 782",
          "9498197449",
          "Tr.Ruban Jeya Thilak",
          "SSI 2046",
          "9442179676",
          "Tr.Naga Rajan",
          "SSI 1716",
          "9498197034",
          "Tr.Packiyaraj",
          "SSI 792",
          "9498197039",
          "Tr.Suresh",
          "SSI 2822",
          "9498104963",
          "Tr.Daniel Arul Sekar",
          "SSI 1856",
          "9498196870",
          "Tr.Balachandar",
          "SSI 1860",
          "9498196869",
          "Tr.Edison",
          "SSI 57",
          "9498196037",
          "Tr.Jeyapaul",
          "HC 199",
          "9498120053",
          "Tr.Selvin",
          "HC 322",
          "9498193860",
          "Tr.Jeyachandaran",
          "HC 1952",
          "9498106764",
          "Tr.Vasan",
          "HC 2058",
          "9498195159",
          "Tr.Vijaya Basker",
          "HC 2523",
          "9498210125",
          "Tr.Subash Anandan",
          "HC 2600",
          "9498192658",
          "Tr.Rajadurai",
          "HC 2811",
          "9788428500",
          "Tr.Chenthil Suresh",
          "HC 2846",
          "9489667202",
          "Tr.Sundar",
          "HC-3206",
          "9500888469",
          "Tr.Manikanadan",
          "HC 2969",
          "9003327606",
          "Tr.Sahaya Anitus",
          "HC-2679",
          "9498122670",
          "Tmt.JoselinBemila",
          "WHC 1124",
          "9498194254",
          "Tmt.Deepa",
          "WHC 2886",
          "9486894018",
          "Tr.Seydali",
          "GrI 2720",
          "9498120193",
          "Tr.Sreedharan",
          "GrI 2754",
          "9750318556",
          "Tmt.Sornaveni",
          "WHC-783",
          "9498197386",
          "Kanniyakumari AWPS",
          "Tmt.S.Sathiya Bama",
          "Woman.Inspector.",
          "9498193868",
          "Tmt.R.M.Reolin",
          "WSI",
          "8300690821",
          "Tmt.Krishnavathi",
          "WHC 2883",
          "7904610007",
          "Tmt.S.Delphin Suja",
          "WHC 24",
          "7598850350",
          "Tmt.Maheswari",
          "WHC 45",
          "9498196682",
          "Tmt.Anitha",
          "WHC 549",
          "9498192401",
          "Tmt.Geetha",
          "WHC 1965",
          "9498196548",
          "Tmt.Mary Jeba",
          "WHC 2967",
          "9498144459",
          "Tmt.Usha",
          "WHC 2887",
          "9498176447",
          "Tmt.C",
          "WHC 2942",
          "9498119666",
          "Tmt.G.Chithra",
          "WHC 2659",
          "9498122881",
          "Tmt.N. Sri Lakshmi Devi",
          "WHC 3016",
          "9498186722",
          "Tmt.Grecya",
          "WPC-3277",
          "9486863385",
        ],
      },
      {
        id: "view-about",
        title: "About",
        content: [
          "About",
          "← Back",
          "Home",
          "Kumari Kavalan — Public Service Kiosk",
          "Official citizen service terminal of Kanyakumari District Police",
          "Summary",
          "Version",
          "1.0",
          "Updated",
          "Nov 2025",
          "Maintainer",
          "Kanyakumari District Police",
          "Key Services",
          "Complaint Registration",
          "Emergency Call",
          "Found Item Registration form",
          "Tourism Guide",
          "Helpline",
          "Purpose",
          "The primary purpose of this kiosk is to provide a secure, accessible, and user-friendly platform for the public and tourists to interact with the Kanyakumari District Police. It enables individuals to file complaints, report incidents, and seek emergency assistance without delay or language barriers. By offering multilingual support, clear guidance, and direct digital communication with nearby police units, the kiosk ensures that essential services remain available to everyone, including those unfamiliar with the region or hesitant to approach officers directly. This system enhances public safety, improves response times, and strengthens the overall efficiency and transparency of police-public interaction within the district.",
          "Special Thanks!",
          "Dr. R. STALIN, IPS",
          "Superintendent of Police, Kanyakumari District",
          "With profound respect and gratitude, we extend our heartfelt appreciation to Dr. R. Stalin, IPS, whose vision, initiative, and unwavering support made this kiosk project possible. His leadership, guidance, and commitment to public safety have been instrumental in driving this innovation forward, ensuring a more accessible and citizen-friendly policing experience for everyone in Kanyakumari District.",
          "Project Team",
          "JOSHUA PETER S",
          "Team Lead",
          "BE CSE, Ponjesly College of Engineering",
          "JOBIN J",
          "Full Stack Developer, R&D",
          "B.Tech IT, Ponjesly College of Engineering",
          "SHARIK AHMED H",
          "Graphic Design & Testing",
          "BE CSE, Ponjesly College of Engineering",
          "MOHAMED IRFAN ARSHAD A",
          "Software Planning, Architecture & Security",
          "BE CSE, Ponjesly College of Engineering",
          "M. S. MOHAMED MAHSHOQ",
          "Full Stack Developer",
          "BE CSE, Ponjesly College of Engineering",
          "© Kanyakumari District Police",
          "Version 1.0 • Updated Nov 2025",
          "For assistance, use the Helpline section or contact the District Police Office through official channels.",
        ],
      },
      {
        id: "view-guide",
        title: "Guide",
        content: [
          "This User Guide explains each dashboard button with clear steps and what happens after you submit.",
          "Complaint Registration",
          "Report Lost Items",
          "Enter your Name and 10-digit Mobile number.",
          "Type your Address.",
          "Select the missing object (Bag, Wallet, Phone, Others).",
          "Describe details clearly, then tap Send.",
          "What happens next",
          "Your complaint has been sent to the police dashboard. They will review it and respond shortly",
          "Emergency Call",
          "Urgent Calls Only",
          "Enter your Name, Mobile number and Address.",
          "Optionally, upload a picture related to your request.",
          "Enter the 10-digit Outgoing number you wish to call.",
          "Tap request call to submit.",
          "What happens next",
          "Your request is recorded on this kiosk and a confirmation appears. Staff will place the call to the number you provided. For privacy, the form clears automatically after a short time.",
          "Found Item Registration form",
          "Report Found Items",
          "Enter your Name, Mobile number and Address.",
          "Select the found object.",
          "Add where and when you found it.",
          "Describe unique marks/condition; optionally upload a photo.",
          "Choose handover preference and tap submit.",
          "What happens next",
          "A confirmation is shown on-screen. Staff will guide you to hand over the item safely as per your preference.",
          "Tourism Guide",
          "Browse the gallery and tap any place to view details.",
          "See distance, timings and speciality information.",
          "Scan the QR code or tap the link to open in Google Maps.",
          "Kumari Police Blog Page",
          "Live posts",
          "Read updates and posts from the Kumari Police Blog Page.",
          "New posts appear automatically when available.",
          "Helpline",
          "Opens a dedicated helpline page.",
          "Contact and support content will be added here.",
          "About",
          "Learn more about this kiosk application.",
          "Emergency SOS",
          "Emergency",
          "Use this only in emergencies to quickly access help information.",
          "Tip: Use Back to return to the Dashboard. Home returns to language selection.",
        ],
      },
      {
        id: "view-sos",
        title: "SOS",
        content: [
          "SOS",
          "← Back",
          "Home",
          "Warning:",
          "This SOS is for real emergencies only. False alarms and misuse are punishable by law and monitored by CCTV.",
          "SOS",
        ],
      },
      {
        id: "view-videocall",
        title: "Video Call View",
        content: [
          "← Back",
          "Connecting to Officer...",
          "Please wait, an officer will be connected shortly.",
          "Waiting for officer to connect...",
          "End Call",
        ],
      },
      {
        id: "screensaver-overlay",
        title: "Screensaver Overlay",
        content: ["Your browser does not support the video tag."],
      },
      {
        id: "disclaimer-modal",
        title: "Disclaimer Modal",
        content: [
          "Disclaimer & Usage Agreement",
          "This kiosk is an official public service facility of the Kanyakumari District Police. Your interactions (including form submissions and emergency requests) will be  monitored, logged and recorded for security, audit and legal purposes.",
          "Misuse, false reporting, abusive language or intentional disruption of emergency services is strictly prohibited and punishable under applicable law.",
          "Do not enter sensitive personal information beyond what the form requests. By proceeding you confirm that the information you provide is truthful to the best of your knowledge.",
          "By continuing you acknowledge and agree to these terms.",
          "I have read and agree to the above terms.",
          "Cancel",
          "Continue",
        ],
      },
    ],
  },
  // Derived English dictionary built from enPack
  i18nEnglishFromPack: {},
  buildEnglishFromPack() {
    const pack = this.enPack;
    if (!pack || !Array.isArray(pack.screens)) return {};
    const byId = Object.fromEntries(pack.screens.map((s) => [s.id, s]));
    const safe = (arr, idx, d = "") => (Array.isArray(arr) ? arr[idx] ?? d : d);
    const dict = {};
    // Home
    dict.homeTitle = safe(
      byId["view-home"]?.content,
      2,
      "Please select your language"
    );
    // Common controls
    dict.back = safe(byId["view-english"]?.content, 1, "← Back");
    // Prefer a plain "Home" from any tourist place
    dict.home = safe(byId["tourist-place-7"]?.content, 2, "Home");
    // Dashboard and services
    const dash = byId["view-english"]?.content || [];
    dict.dashboard = safe(dash, 0, "Dashboard");
    dict.svcMissing = safe(dash, 3, "Complaint Registration");
    dict.svcTalk = safe(dash, 4, "Emergency Call");
    dict.svcCivilian = safe(dash, 5, "Found Item Registration form");
    dict.svcTourism = safe(dash, 6, "Tourism Guide");
    dict.svcKumari = safe(dash, 7, "Kumari Police Blog Page");
    dict.svcHelpline = safe(dash, 8, "Helpline");
    dict.svcAbout = safe(dash, 9, "About");
    dict.svcGuide = safe(dash, 10, "User Guide");
    dict.svcSos = safe(dash, 11, "emergency SOS");
    // Missing view
    const mv = byId["view-missing"]?.content || [];
    dict.missingTitle = safe(mv, 0, "Complaint Form");
    dict.username = safe(mv, 3, "UserName:");
    dict.phName = safe(mv, 4, "enter your name");
    dict.mobile = safe(mv, 5, "Mobile no:");
    dict.phMobile = safe(mv, 6, "enter your 10-digit mobile number");
    dict.address = safe(mv, 7, "Address:");
    dict.phAddress = safe(mv, 8, "enter your residential address");
    dict.itemsLost = safe(mv, 9, "Items lost");
    dict.chooseAll = safe(mv, 10, "Choose all that apply");
    dict.itemBag = safe(mv, 11, "Bag");
    dict.itemWallet = safe(mv, 12, "Wallet/Purse");
    dict.itemPhone = safe(mv, 13, "Phone");
    dict.itemKeys = safe(mv, 14, "Keys");
    dict.itemIdCard = safe(mv, 15, "ID Card");
    dict.itemDocuments = safe(mv, 16, "Documents");
    dict.itemCash = safe(mv, 17, "Cash");
    dict.itemJewellery = safe(mv, 18, "Jewellery");
    dict.itemLaptop = safe(mv, 19, "Laptop");
    dict.itemTablet = safe(mv, 20, "Tablet");
    dict.itemUsb = safe(mv, 21, "USB Drive");
    dict.itemCard = safe(mv, 22, "Credit/Debit Card");
    dict.itemOther = safe(mv, 23, "Other");
    dict.specifyOther = safe(mv, 24, "Specify other item");
    dict.typeItemName = safe(mv, 25, "Type the item name");
    dict.details = safe(mv, 26, "Details:");
    dict.phMissingDetails = safe(
      mv,
      27,
      "Please provide detailed information about the missing item..."
    );
    dict.send = safe(mv, 28, "Send");
    // Talk view
    const tv = byId["view-talk"]?.content || [];
    dict.talkTitle = safe(tv, 0, "Emergency Call");
    // Reuse username/mobile placeholders
    // Outgoing label/placeholder mapped from "Their Mobile Number" fields
    dict.outgoing = safe(tv, 9, "Their Mobile Number:");
    dict.phOutgoing = safe(tv, 10, "enter the 10-digit mobile number");
    dict.requestCall = safe(tv, 13, "request call");
    // Civilian view
    const cv = byId["view-civilian"]?.content || [];
    dict.civilianTitle = safe(cv, 0, "Found Item Registration form");
    dict.quickDetails = safe(cv, 9, "Quick details");
    dict.itemsFound = safe(cv, 10, "Items found");
    dict.whereFound = safe(cv, 26, "Where did you find it?");
    dict.whenFound = safe(cv, 28, "When did you find it?");
    dict.submit = safe(cv, 32, "submit");
    dict.uploadPhotoOptional = safe(cv, 30, "Upload photo (optional):");
    dict.clickToUpload = "click here to upload"; // not explicitly in pack, keep friendly default
    dict.handoverPref = "Handover preference:";
    dict.handoverNow = "Hand over now";
    dict.handoverLater = "Will bring later";
    // Tourism
    const tg = byId["view-tourism"]?.content || [];
    dict.tourismTitle = safe(tg, 0, "Tourism Guide");
    dict.tourismInfo = safe(
      tg,
      3,
      "Welcome to Kanyakumari Tourist Guide - Explore the beautiful attractions"
    );
    dict.scanQr = safe(byId["tourist-place-7"]?.content, 7, "Scan this QR");
    dict.openInMaps = safe(
      byId["tourist-place-7"]?.content,
      8,
      "Open in Google Maps"
    );
    // Other titles
    dict.kumariTitle = safe(
      byId["view-kumari"]?.content,
      0,
      "About Kumari Police Blog Page"
    );
    dict.helplineTitle =
      safe(byId["view-helpline"]?.title, 0, "Helpline") || "Helpline";
    dict.aboutTitle = safe(byId["view-about"]?.title, 0, "About") || "About";
    dict.guideTitle = safe(byId["view-guide"]?.title, 0, "Guide") || "Guide";
    dict.sosTitle = safe(byId["view-sos"]?.title, 0, "SOS") || "SOS";
    return dict;
  },
  // Cache loaded JSON packs (non-English) and the current language dictionary
  translations: {},
  currentDict: {},
  async ensurePack(lang) {
    if (lang === "english") return this.enPack;
    if (this.translations[lang]) return this.translations[lang];
    const nameMap = {
      english: "English_translation.json",
      tamil: "Tamil_translation.json",
      hindi: "Hindi_translation.json",
      kannada: "Kannada_translation.json",
      telugu: "Telugu_translation.json",
      malayalam: "Malayalam_translation.json",
    };
    const file = nameMap[lang];
    if (!file) return null;
    try {
      const res = await fetch(file, { cache: "no-store" });
      if (!res.ok) throw new Error(`Failed to load ${file}`);
      const json = await res.json();
      this.translations[lang] = json;
      return json;
    } catch (e) {
      console.error("Failed to fetch language pack:", lang, e);
      return null;
    }
  },
  buildDictFromPack(pack) {
    if (!pack || !Array.isArray(pack.screens)) return {};
    const byId = Object.fromEntries(pack.screens.map((s) => [s.id, s]));
    const safe = (arr, idx, d = "") => (Array.isArray(arr) ? arr[idx] ?? d : d);
    const dEn = this.i18nEnglishFromPack || {};
    const dict = {};
    // Home
    dict.homeTitle = safe(byId["view-home"]?.content, 2, dEn.homeTitle || "");
    // Common controls
    const dash = byId["view-english"]?.content || [];
    dict.back = safe(dash, 1, dEn.back || "← Back");
    dict.home = safe(byId["tourist-place-7"]?.content, 2, dEn.home || "Home");
    // Dashboard and services
    dict.dashboard = safe(dash, 0, dEn.dashboard || "Dashboard");
    dict.svcMissing = safe(dash, 3, dEn.svcMissing || "");
    dict.svcTalk = safe(dash, 4, dEn.svcTalk || "");
    dict.svcCivilian = safe(dash, 5, dEn.svcCivilian || "");
    dict.svcTourism = safe(dash, 6, dEn.svcTourism || "");
    dict.svcKumari = safe(dash, 7, dEn.svcKumari || "");
    dict.svcHelpline = safe(dash, 8, dEn.svcHelpline || "");
    dict.svcAbout = safe(dash, 9, dEn.svcAbout || "");
    dict.svcGuide = safe(dash, 10, dEn.svcGuide || "");
    dict.svcSos = safe(dash, 11, dEn.svcSos || "");
    // Missing view
    const mv = byId["view-missing"]?.content || [];
    dict.missingTitle = safe(mv, 0, dEn.missingTitle || "");
    dict.username = safe(mv, 3, dEn.username || "");
    dict.phName = safe(mv, 4, dEn.phName || "");
    dict.mobile = safe(mv, 5, dEn.mobile || "");
    dict.phMobile = safe(mv, 6, dEn.phMobile || "");
    dict.address = safe(mv, 7, dEn.address || "");
    dict.phAddress = safe(mv, 8, dEn.phAddress || "");
    dict.itemsLost = safe(mv, 9, dEn.itemsLost || "");
    dict.chooseAll = safe(mv, 10, dEn.chooseAll || "");
    dict.itemBag = safe(mv, 11, dEn.itemBag || "");
    dict.itemWallet = safe(mv, 12, dEn.itemWallet || "");
    dict.itemPhone = safe(mv, 13, dEn.itemPhone || "");
    dict.itemKeys = safe(mv, 14, dEn.itemKeys || "");
    dict.itemIdCard = safe(mv, 15, dEn.itemIdCard || "");
    dict.itemDocuments = safe(mv, 16, dEn.itemDocuments || "");
    dict.itemCash = safe(mv, 17, dEn.itemCash || "");
    dict.itemJewellery = safe(mv, 18, dEn.itemJewellery || "");
    dict.itemLaptop = safe(mv, 19, dEn.itemLaptop || "");
    dict.itemTablet = safe(mv, 20, dEn.itemTablet || "");
    dict.itemUsb = safe(mv, 21, dEn.itemUsb || "");
    dict.itemCard = safe(mv, 22, dEn.itemCard || "");
    dict.itemOther = safe(mv, 23, dEn.itemOther || "");
    dict.specifyOther = safe(mv, 24, dEn.specifyOther || "");
    dict.typeItemName = safe(mv, 25, dEn.typeItemName || "");
    dict.details = safe(mv, 26, dEn.details || "");
    dict.phMissingDetails = safe(mv, 27, dEn.phMissingDetails || "");
    dict.send = safe(mv, 28, dEn.send || "");
    // Talk view
    const tv = byId["view-talk"]?.content || [];
    dict.talkTitle = safe(tv, 0, dEn.talkTitle || "");
    dict.outgoing = safe(tv, 9, dEn.outgoing || "");
    dict.phOutgoing = safe(tv, 10, dEn.phOutgoing || "");
    dict.requestCall = safe(tv, 13, dEn.requestCall || "");
    // Civilian view
    const cv = byId["view-civilian"]?.content || [];
    dict.civilianTitle = safe(cv, 0, dEn.civilianTitle || "");
    dict.quickDetails = safe(cv, 9, dEn.quickDetails || "");
    dict.itemsFound = safe(cv, 10, dEn.itemsFound || "");
    dict.whereFound = safe(cv, 26, dEn.whereFound || "");
    dict.whenFound = safe(cv, 28, dEn.whenFound || "");
    dict.submit = safe(cv, 32, dEn.submit || "");
    dict.uploadPhotoOptional = safe(cv, 30, dEn.uploadPhotoOptional || "");
    // Tourism
    const tg = byId["view-tourism"]?.content || [];
    dict.tourismTitle = safe(tg, 0, dEn.tourismTitle || "");
    dict.tourismInfo = safe(tg, 3, dEn.tourismInfo || "");
    dict.scanQr = safe(byId["tourist-place-7"]?.content, 7, dEn.scanQr || "");
    dict.openInMaps = safe(
      byId["tourist-place-7"]?.content,
      8,
      dEn.openInMaps || ""
    );
    // Other titles
    dict.kumariTitle = safe(
      byId["view-kumari"]?.content,
      0,
      dEn.kumariTitle || ""
    );
    dict.helplineTitle =
      byId["view-helpline"]?.title || dEn.helplineTitle || "";
    dict.aboutTitle = byId["view-about"]?.title || dEn.aboutTitle || "";
    dict.guideTitle = byId["view-guide"]?.title || dEn.guideTitle || "";
    dict.sosTitle = byId["view-sos"]?.title || dEn.sosTitle || "";
    return dict;
  },
  t(key) {
    // Use derived dictionaries from JSON packs with safe fallbacks
    if (this.lang === "english") {
      return (
        this.i18nEnglishFromPack[key] ||
        (this.i18n.english ? this.i18n.english[key] : "") ||
        ""
      );
    }
    return (
      (this.currentDict ? this.currentDict[key] : "") ||
      (this.i18nEnglishFromPack ? this.i18nEnglishFromPack[key] : "") ||
      (this.i18n[this.lang] ? this.i18n[this.lang][key] : "") ||
      (this.i18n.english ? this.i18n.english[key] : "") ||
      ""
    );
  },
  applyLanguage() {
    // Update <html lang> for accessibility
    try {
      const map = {
        english: "en",
        tamil: "ta",
        malayalam: "ml",
        kannada: "kn",
        telugu: "te",
        hindi: "hi",
      };
      document.documentElement.setAttribute("lang", map[this.lang] || "en");
    } catch (_) {}
    const text = (id, k) => {
      const el = document.getElementById(id);
      if (el) el.textContent = this.t(k);
    };
    // Build or rebuild derived English dict once
    if (
      !this.i18nEnglishFromPack ||
      !Object.keys(this.i18nEnglishFromPack).length
    ) {
      this.i18nEnglishFromPack = this.buildEnglishFromPack();
    }
    // Build current language dict when not English
    if (this.lang !== "english") {
      const pack = this.translations[this.lang];
      if (pack) this.currentDict = this.buildDictFromPack(pack);
    } else {
      this.currentDict = this.i18nEnglishFromPack;
    }
    // Home should always be in default English (from JSON pack)
    const homeTitle = document.getElementById("home-title");
    if (homeTitle)
      homeTitle.textContent =
        this.i18nEnglishFromPack.homeTitle || "PLEASE SELECT THE LANGUAGE";
    text("en-title", "dashboard");
    text("svc-missing-text", "svcMissing");
    text("svc-talk-text", "svcTalk");
    text("svc-civilian-text", "svcCivilian");
    text("svc-tourism-text", "svcTourism");
    text("svc-kumari-text", "svcKumari");
    // New: translate remaining dashboard services
    text("svc-helpline-text", "svcHelpline");
    text("svc-about-text", "svcAbout");
    text("svc-guide-text", "svcGuide");
    text("svc-sos-text", "svcSos");

    text("missing-title", "missingTitle");
    const setLbl = (id, k) => {
      const el = document.getElementById(id);
      if (el) el.firstChild.nodeValue = this.t(k);
    };
    setLbl("mc-username-label", "username");
    setLbl("mc-mobile-label", "mobile");
    setLbl("mc-address-label", "address");
    setLbl("mc-missingObject-label", "missingObject");
    setLbl("mc-details-label", "details");
    const mcU = document.getElementById("mc-username");
    if (mcU) mcU.placeholder = this.t("phName");
    const mcM = document.getElementById("mc-mobile");
    if (mcM) mcM.placeholder = this.t("phMobile");
    const mcA = document.getElementById("mc-address");
    if (mcA) mcA.placeholder = this.t("phAddress");
    const mcD = document.getElementById("mc-details");
    if (mcD) mcD.placeholder = this.t("phMissingDetails");
    const mcS = document.getElementById("mc-submit");
    if (mcS) mcS.textContent = this.t("send");
    text("talk-title", "talkTitle");
    const otU = document.getElementById("ot-username");
    if (otU) otU.placeholder = this.t("phName");
    const otM = document.getElementById("ot-mobile");
    if (otM) otM.placeholder = this.t("phMobile");
    const otA = document.getElementById("ot-address");
    if (otA) otA.placeholder = this.t("phAddress");
    const otO = document.getElementById("ot-outgoing");
    if (otO) otO.placeholder = this.t("phOutgoing");
    setLbl("ot-upload-label", "uploadPicture");
    setLbl("ot-outgoing-label", "outgoing");
    const otS = document.getElementById("ot-submit");
    if (otS) otS.textContent = this.t("requestCall");
    text("civilian-title", "civilianTitle");
    setLbl("gc-username-label", "username");
    setLbl("gc-mobile-label", "mobile");
    setLbl("gc-address-label", "address");
    setLbl("gc-missingObject-label", "foundObject");
    setLbl("gc-details-label", "details");
    const gcU = document.getElementById("gc-username");
    if (gcU) gcU.placeholder = this.t("phName");
    const gcM = document.getElementById("gc-mobile");
    if (gcM) gcM.placeholder = this.t("phMobile");
    const gcA = document.getElementById("gc-address");
    if (gcA) gcA.placeholder = this.t("phAddress");
    const gcD = document.getElementById("gc-details");
    if (gcD) gcD.placeholder = this.t("phMissingDetails");
    const gcS = document.getElementById("gc-submit");
    if (gcS) gcS.textContent = this.t("submit");
    text("tourism-title", "tourismTitle");
    text("tour-info-text", "tourismInfo");
    text("kumari-page-title", "kumariTitle");
    text("video-status-text", "videoStatusWaiting");
    // New: translate other page titles
    text("helpline-title", "helplineTitle");
    text("about-title", "aboutTitle");
    text("guide-title", "guideTitle");
    text("sos-title", "sosTitle");

    // ===== Guide view generic texts =====
    text("guide-intro", "guideIntro");
    text("guide-tip", "guideTip");

    // ===== Missing/Civilian chips and labels =====
    text("mc-items-label", "itemsLost");
    text("mc-choose-title", "chooseAll");
    text("gc-quick-label", "quickDetails");
    text("gc-items-title", "itemsFound");
    text("gc-other-label", "specifyOther");
    text("gc-condition-title", "condition");
    const mcOther = document.getElementById("mc-other");
    if (mcOther) mcOther.placeholder = this.t("typeItemName");
    const gcOther = document.getElementById("gc-other");
    if (gcOther) gcOther.placeholder = this.t("typeItemName");
    setLbl("gc-foundLocation-label", "whereFound");
    setLbl("gc-foundAt-label", "whenFound");
    setLbl("gc-handover-label", "handoverPref");
    const hn = document.getElementById("gc-handover-now");
    if (hn) hn.textContent = this.t("handoverNow");
    const hl = document.getElementById("gc-handover-later");
    if (hl) hl.textContent = this.t("handoverLater");
    text("gc-upload-label", "uploadPhotoOptional");
    const gcUp = document.getElementById("gc-uploadText");
    if (gcUp) gcUp.textContent = this.t("clickToUpload");
    const otUp = document.getElementById("ot-uploadText");
    if (otUp) otUp.textContent = this.t("clickToUpload");

    // ===== Global data-i18n sweep (covers guide labels, chips, overlays) =====
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      // Don't override input placeholders here
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return;
      el.textContent = this.t(key) || el.textContent;
    });

    // ===== Support inline HTML translations for guide steps and others =====
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (!key) return;
      const html = this.t(key);
      if (html) el.innerHTML = html;
    });

    // ===== Tourism + Tourist Places i18n =====
    // Normalize all back buttons
    document
      .querySelectorAll(".back-btn")
      .forEach((b) => (b.textContent = this.t("back")));

    // Normalize all in-container top controls across views
    document.querySelectorAll(".top-controls").forEach((tc) => {
      const btns = tc.querySelectorAll("button");
      if (btns.length >= 2) {
        btns[0].textContent = this.t("back");
        btns[1].textContent = this.t("home");
      } else if (btns.length === 1) {
        btns[0].textContent = this.t("home");
      }
    });

    // View: Tourism top controls (Back, Home)
    const vtTop = document.querySelector("#view-tourism .top-controls");
    if (vtTop) {
      const btns = vtTop.querySelectorAll("button");
      if (btns[0]) btns[0].textContent = this.t("back");
      if (btns[1]) btns[1].textContent = this.t("home");
    }
    // Tourism gallery overlay captions (places 7..18 from view-tourism pack)
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const vt =
        this.lang === "english" ? this.enPack : this.translations[this.lang];
      const vtScreen = vt?.screens?.find((s) => s.id === "view-tourism");
      const names = Array.isArray(vtScreen?.content)
        ? vtScreen.content.slice(4) /* 4.. */
        : [];
      const overlays = document.querySelectorAll(
        "#tour-gallery .gallery-overlay"
      );
      // Expect overlays are ordered for places 7..18
      overlays.forEach((el, idx) => {
        if (names[idx]) el.textContent = names[idx];
      });
    } catch (_) {}
    // Translate gallery overlay captions
    document.querySelectorAll("#view-tourism [data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = this.t(k);
    });

    // Tourist places: titles, buttons, QR labels
    // Extend to 18 and read from current language pack where available
    for (let i = 1; i <= 18; i++) {
      const sec = document.getElementById(`tourist-place-${i}`);
      if (!sec) continue;
      const headerTitle = sec.querySelector(".header .title");
      const rightTitle = sec.querySelector(".place-right .place-title");
      let s = null;
      if (i >= 7) {
        if (this.lang === "english") {
          s = this.enPack.screens.find((x) => x.id === `tourist-place-${i}`);
        } else {
          const p = this.translations[this.lang];
          s = p?.screens?.find((x) => x.id === `tourist-place-${i}`) || null;
        }
      }
      if (s) {
        const title = s.content?.[0] || s.title;
        if (headerTitle)
          headerTitle.textContent = title || headerTitle.textContent;
        if (rightTitle)
          rightTitle.textContent = title || rightTitle.textContent;
        // From/To labels and addresses for 7..18
        const infoStrong = sec.querySelectorAll(".place-info .info-row strong");
        if (infoStrong[0])
          infoStrong[0].textContent = s.content?.[3] || this.t("from");
        if (infoStrong[1])
          infoStrong[1].textContent = s.content?.[5] || this.t("to");
        const infoSmalls = sec.querySelectorAll(".place-info .info-row small");
        if (infoSmalls[0])
          infoSmalls[0].textContent =
            s.content?.[4] || infoSmalls[0].textContent;
        if (infoSmalls[1])
          infoSmalls[1].textContent =
            s.content?.[6] || infoSmalls[1].textContent;
      } else {
        const k = `place${i}Title`;
        if (headerTitle)
          headerTitle.textContent = this.t(k) || headerTitle.textContent;
        if (rightTitle)
          rightTitle.textContent = this.t(k) || rightTitle.textContent;
        // From/To labels for legacy places 1..6
        const infoStrong = sec.querySelectorAll(".place-info .info-row strong");
        if (infoStrong[0])
          infoStrong[0].textContent =
            this.t("from") || infoStrong[0].textContent;
        if (infoStrong[1])
          infoStrong[1].textContent = this.t("to") || infoStrong[1].textContent;
      }
      const top = sec.querySelector(".top-controls");
      if (top) {
        const btns = top.querySelectorAll("button");
        if (i >= 7) {
          let ss = null;
          if (this.lang === "english") {
            ss = this.enPack.screens.find((x) => x.id === `tourist-place-${i}`);
          } else {
            const p = this.translations[this.lang];
            ss = p?.screens?.find((x) => x.id === `tourist-place-${i}`) || null;
          }
          const backTxt = ss?.content?.[1] || this.t("back");
          const homeTxt = ss?.content?.[2] || this.t("home");
          if (btns[0]) btns[0].textContent = backTxt;
          if (btns[1]) btns[1].textContent = homeTxt;
        } else {
          if (btns[0]) btns[0].textContent = this.t("back");
          if (btns[1]) btns[1].textContent = this.t("home");
        }
      }
      const qrStrong = sec.querySelector(".qr-box strong");
      if (qrStrong) {
        let s2 = null;
        if (i >= 7) {
          if (this.lang === "english") {
            s2 = this.enPack.screens.find((x) => x.id === `tourist-place-${i}`);
          } else {
            const p = this.translations[this.lang];
            s2 = p?.screens?.find((x) => x.id === `tourist-place-${i}`) || null;
          }
        }
        qrStrong.textContent = s2?.content?.[7] || this.t("scanQr");
      }
      const qrLink = sec.querySelector(".qr-box a");
      if (qrLink) {
        let s3 = null;
        if (i >= 7) {
          if (this.lang === "english") {
            s3 = this.enPack.screens.find((x) => x.id === `tourist-place-${i}`);
          } else {
            const p = this.translations[this.lang];
            s3 = p?.screens?.find((x) => x.id === `tourist-place-${i}`) || null;
          }
        }
        qrLink.textContent = s3?.content?.[8] || this.t("openInMaps");
      }
      // Translate any data-i18n inside section
      sec.querySelectorAll("[data-i18n]").forEach((el) => {
        const k2 = el.getAttribute("data-i18n");
        if (k2) el.textContent = this.t(k2);
      });
    }

    // ===== Helpline view (headers only, keep HTML data rows intact) =====
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const hv = getScreen("view-helpline");
      const hc = Array.isArray(hv?.content) ? hv.content : [];
      const h2 = document.querySelector("#view-helpline .hlp-title");
      if (h2 && hc[3]) h2.textContent = hc[3];
      const note = document.getElementById("helpline-note");
      if (note && hc[4]) note.textContent = hc[4];
      const caption = document.querySelector("#view-helpline caption");
      if (caption && hc[5]) caption.textContent = hc[5];
      const ths = document.querySelectorAll("#view-helpline thead th");
      if (ths.length >= 5) {
        if (hc[6]) ths[0].textContent = hc[6];
        if (hc[7]) ths[1].textContent = hc[7];
        if (hc[8]) ths[2].textContent = hc[8];
        if (hc[9]) ths[3].textContent = hc[9];
        if (hc[10]) ths[4].textContent = hc[10];
      }
      // IMPORTANT: Do not override <tbody> rows with pack content.
      // The directory rows are maintained in index.html and only headers/caption are translated here
      // Tail note (the div right after table-wrap)
      const tableWrap = document.querySelector("#view-helpline .table-wrap");
      const tail = tableWrap ? tableWrap.nextElementSibling : null;
      // The last string in content is the tail note
      const tailText = hc.length ? hc[hc.length - 1] : "";
      if (tail && tailText) tail.textContent = tailText;
    } catch (e) {
      console.warn("Helpline translation apply failed", e);
    }

    // ===== Guide view: sequential fill from JSON content preserving DOM order =====
    // This ignores old i18n keys and uses the pack's content array in the
    // exact order elements appear in index.html for #view-guide.
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const gv = getScreen("view-guide");
      const gc = Array.isArray(gv?.content) ? gv.content : [];
      if (gc.length) {
        const root = document.querySelector("#view-guide .info-content");
        if (root) {
          const walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_ELEMENT,
            {
              acceptNode(el) {
                if (el.hasAttribute("data-i18n-html"))
                  return NodeFilter.FILTER_ACCEPT;
                if (el.hasAttribute("data-i18n"))
                  return NodeFilter.FILTER_ACCEPT;
                return NodeFilter.FILTER_SKIP;
              },
            }
          );
          const targets = [];
          while (walker.nextNode()) targets.push(walker.currentNode);
          let idx = 0;
          for (const el of targets) {
            if (idx >= gc.length) break;
            const val = gc[idx++];
            if (val == null) continue;
            if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
            else el.textContent = val;
          }
        }
      }
    } catch (e) {
      console.warn("Guide sequential translation apply failed", e);
    }

    // ===== Talk view: bind labels/placeholders using JSON (ids-less labels) =====
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const tv = getScreen("view-talk");
      const tc = Array.isArray(tv?.content) ? tv.content : [];
      const sel = (q) => document.querySelector(q);
      const lblCaller = sel('label[for="ot-caller-name"]');
      const lblCallerMob = sel('label[for="ot-caller-mobile"]');
      const lblPerson = sel('label[for="ot-recipient-name"]');
      const lblTheirMob = sel('label[for="ot-recipient-mobile"]');
      const lblReason = sel('label[for="ot-reason"]');
      // Use content indices if present, else fallback to generic keys
      if (lblCaller && (tc[3] || this.t("username")))
        lblCaller.textContent = tc[3] || this.t("username");
      if (lblCallerMob && (tc[5] || this.t("mobile")))
        lblCallerMob.textContent = tc[5] || this.t("mobile");
      if (lblPerson && (tc[7] || this.t("personToCall")))
        lblPerson.textContent = tc[7] || this.t("personToCall");
      if (lblTheirMob && (tc[9] || this.t("outgoing")))
        lblTheirMob.textContent = tc[9] || this.t("outgoing");
      if (lblReason && (tc[11] || this.t("reasonOptional")))
        lblReason.textContent = tc[11] || this.t("reasonOptional");
      // Placeholders
      const inCaller = sel("#ot-caller-name");
      if (inCaller)
        inCaller.placeholder = this.t("phName") || inCaller.placeholder;
      const inCallerMob = sel("#ot-caller-mobile");
      if (inCallerMob)
        inCallerMob.placeholder = this.t("phMobile") || inCallerMob.placeholder;
      const inRecMob = sel("#ot-recipient-mobile");
      if (inRecMob)
        inRecMob.placeholder = this.t("phOutgoing") || inRecMob.placeholder;
    } catch (e) {
      console.warn("Talk label translation apply failed", e);
    }

    // ===== Disclaimer modal =====
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const dm = getScreen("disclaimer-modal");
      const dc = Array.isArray(dm?.content) ? dm.content : [];
      const title = document.getElementById("disclaimer-title");
      if (title && dc[0]) title.textContent = dc[0];
      const bodyPs = document.querySelectorAll(
        "#disclaimer-modal .disclaimer-body p"
      );
      if (bodyPs[0] && dc[1]) bodyPs[0].textContent = dc[1];
      if (bodyPs[1] && dc[2]) bodyPs[1].textContent = dc[2];
      if (bodyPs[2] && dc[3]) bodyPs[2].textContent = dc[3];
      if (bodyPs[3] && dc[4]) bodyPs[3].textContent = dc[4];
      const agreeLbl = document.querySelector('label[for="disclaimer-agree"]');
      if (agreeLbl && dc[5]) agreeLbl.textContent = dc[5];
      const btnCancel = document.getElementById("disclaimer-cancel");
      if (btnCancel && dc[6]) btnCancel.textContent = dc[6];
      const btnCont = document.getElementById("disclaimer-continue");
      if (btnCont && dc[7]) btnCont.textContent = dc[7];
    } catch (e) {
      console.warn("Disclaimer translation apply failed", e);
    }

    // ===== About view (hero, summary, features, purpose, thanks, team, footer) =====
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const ab = getScreen("view-about");
      const ac = Array.isArray(ab?.content) ? ab.content : [];
      const heroTitle = document.getElementById("about-hero-title");
      if (heroTitle && ac[3]) heroTitle.textContent = ac[3];
      const heroSub = document.querySelector(".about-hero-sub");
      if (heroSub && ac[4]) heroSub.textContent = ac[4];
      const sumTitle = document.getElementById("about-summary-title");
      if (sumTitle && ac[5]) sumTitle.textContent = ac[5];
      const kvs = document.querySelectorAll(".about-summary .kv");
      if (kvs[0]) {
        const k = kvs[0].querySelector(".k");
        const v = kvs[0].querySelector(".v");
        if (k && ac[6]) k.textContent = ac[6];
        if (v && ac[7]) v.textContent = ac[7];
      }
      if (kvs[1]) {
        const k = kvs[1].querySelector(".k");
        const v = kvs[1].querySelector(".v");
        if (k && ac[8]) k.textContent = ac[8];
        if (v && ac[9]) v.textContent = ac[9];
      }
      if (kvs[2]) {
        const k = kvs[2].querySelector(".k");
        const v = kvs[2].querySelector(".v");
        if (k && ac[10]) k.textContent = ac[10];
        if (v && ac[11]) v.textContent = ac[11];
      }
      const featTitle = document.getElementById("about-features-title");
      if (featTitle && ac[12]) featTitle.textContent = ac[12];
      const pills = document.querySelectorAll(".about-pills .pill");
      if (pills[0] && ac[13]) pills[0].textContent = ac[13];
      if (pills[1] && ac[14]) pills[1].textContent = ac[14];
      if (pills[2] && ac[15]) pills[2].textContent = ac[15];
      if (pills[3] && ac[16]) pills[3].textContent = ac[16];
      if (pills[4] && ac[17]) pills[4].textContent = ac[17];
      const purposeTitle = document.getElementById("about-purpose-title");
      if (purposeTitle && ac[18]) purposeTitle.textContent = ac[18];
      const purposePara = purposeTitle
        ? purposeTitle.closest(".about-section")?.querySelector(".about-intro")
        : null;
      if (purposePara && ac[19]) purposePara.textContent = ac[19];
      const ackTitle = document.getElementById("about-ack-title");
      if (ackTitle && ac[20]) ackTitle.textContent = ac[20];
      const ackCard = ackTitle
        ? ackTitle.closest(".about-section")?.querySelector(".about-person")
        : null;
      if (ackCard) {
        const n = ackCard.querySelector(".name");
        const r = ackCard.querySelector(".role");
        const p = ackCard.querySelector(".about-intro");
        if (n && ac[21]) n.textContent = ac[21];
        if (r && ac[22]) r.textContent = ac[22];
        if (p && ac[23]) p.textContent = ac[23];
      }
      const teamTitle = document.getElementById("about-team-title");
      if (teamTitle && ac[24]) teamTitle.textContent = ac[24];
      const teamPeople = teamTitle
        ? teamTitle.closest(".about-section")?.querySelectorAll(".about-person")
        : null;
      if (teamPeople && teamPeople.length) {
        let j = 25;
        teamPeople.forEach((person) => {
          const n = person.querySelector(".name");
          const r = person.querySelector(".role");
          const p = person.querySelector(".about-intro");
          if (n && ac[j]) n.textContent = ac[j];
          j++;
          if (r && ac[j]) r.textContent = ac[j];
          j++;
          if (p && ac[j]) p.textContent = ac[j];
          j++;
        });
      }
      const meta = document.querySelectorAll(".about-meta div");
      if (meta[0] && ac[40]) meta[0].textContent = ac[40];
      if (meta[1] && ac[41]) meta[1].textContent = ac[41];
      const aboutNote = document.querySelector(".about-note");
      if (aboutNote && ac[42]) aboutNote.textContent = ac[42];
    } catch (e) {
      console.warn("About translation apply failed", e);
    }

    // ===== SOS view (warning text and button label) =====
    try {
      const getScreen = (id) => {
        if (this.lang === "english")
          return this.enPack.screens.find((s) => s.id === id);
        const p = this.translations[this.lang];
        return p?.screens?.find((s) => s.id === id) || null;
      };
      const sv = getScreen("view-sos");
      const sc = Array.isArray(sv?.content) ? sv.content : [];
      const warn = document.querySelector("#view-sos .sos-warning");
      if (warn && (sc[3] || sc[4])) {
        const strong = sc[3] || "Warning:";
        const msg = sc[4] || warn.textContent || "";
        warn.innerHTML = `<strong>${strong}</strong> ${msg}`;
      }
      const buzzerLbl = document.querySelector("#view-sos .buzzer-label");
      if (buzzerLbl && sc[5]) buzzerLbl.textContent = sc[5];
    } catch (e) {
      console.warn("SOS translation apply failed", e);
    }
  },
  show(viewId, { push = true } = {}) {
    // Clear form of the view we are leaving (privacy)
    const prevView = this.current;
    if (prevView && prevView !== viewId) {
      if (prevView === "view-missing") this.missing?.reset?.();
      if (prevView === "view-talk") this.talk?.reset?.();
      if (prevView === "view-sos") this.controllers["view-sos"]?.stopSound?.();
      // Avoid recursive hangup->show->hangup loops. Only hang up if not already hanging up.
      if (prevView === "view-videocall") {
        const vc = this.controllers["view-videocall"];
        if (vc && !vc.hangingUp) vc.hangup();
      }
      if (prevView === "view-civilian") this.civilian?.reset?.();
    }

    const views = document.querySelectorAll(".view");
    views.forEach((v) => {
      const active = v.id === viewId;
      v.classList.toggle("active", active);
      v.setAttribute("aria-hidden", String(!active));
    });
    this.current = viewId;
    // update history
    if (push) {
      const url = `#${viewId}`;
      if (location.hash !== url) {
        history.pushState({ viewId }, "", url);
      }
    }
    // Always reset the newly shown view to ensure fresh state
    this.resetView(viewId);
    // Lazy init controllers
    if (!this.initialized.has(viewId)) {
      this.controllers[viewId]?.init?.();
      this.initialized.add(viewId);
    }
    // Start/stop privacy idle timer based on view
    this.privacy?.onViewChange?.(viewId);
  },

  // New, robust audio system for all app sounds
  async initAudio() {
    if (this.audioContext) return; // Already initialized
    try {
      this.audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();

      // Helper to fetch and decode a sound
      const loadSound = async (url) => {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        return await this.audioContext.decodeAudioData(arrayBuffer);
      };

      // Load all sounds in parallel
      [this.sosBuffer, this.clickBuffer] = await Promise.all([
        loadSound("sounds/sos sound.mp3").catch((e) => {
          console.error("Failed to load SOS sound:", e);
          return null;
        }),
        loadSound("sounds/click.mp3").catch((e) => {
          console.error("Failed to load click sound:", e);
          return null;
        }),
      ]);

      if (this.sosBuffer) {
        console.log("SOS audio buffer loaded successfully.");
        this.audioReady = true;
      }
      if (this.clickBuffer) {
        console.log("Click sound buffer loaded successfully.");
      }
    } catch (e) {
      console.error("Failed to initialize or load audio:", e);
      const sosStatus = document.getElementById("sos-status");
      if (sosStatus) sosStatus.textContent = "Audio system failed to load.";
      alert("The audio system could not be initialized. Sounds will not work.");
    }
  },

  playClickSound() {
    if (!this.audioContext || !this.clickBuffer || !this.audioUnlocked) return;
    this.playSoundFromBuffer(this.clickBuffer, false);
  },

  unlockAudioContext() {
    if (!this.audioContext || this.audioUnlocked) return;
    // This must be called by a user gesture (e.g., click)
    if (this.audioContext.state === "suspended") {
      this.audioContext.resume();
    }
    if (this.audioContext.state === "running") {
      this.audioUnlocked = true;
      console.log("AudioContext unlocked.");
    }
  },

  actions: {
    async selectLanguage(lang) {
      console.log("Language selected:", lang);
      App.lang = lang;
      try {
        localStorage.setItem("kiosk_lang", lang);
      } catch (_) {}
      // Ensure English dict is ready
      if (
        !App.i18nEnglishFromPack ||
        !Object.keys(App.i18nEnglishFromPack).length
      ) {
        App.i18nEnglishFromPack = App.buildEnglishFromPack();
      }
      // Load selected pack (non-English) before applying
      if (lang !== "english") {
        await App.ensurePack(lang);
        const pack = App.translations[lang];
        if (pack) App.currentDict = App.buildDictFromPack(pack);
      } else {
        App.currentDict = App.i18nEnglishFromPack;
      }
      App.applyLanguage();
      App.controllers["view-english"]?.welcome?.();
      // Navigate to dashboard after language selection
      App.show("view-english");
      App.unlockAudioContext(); // Unlock audio on first user interaction
    },
    openChatbot() {
      // Navigate to the local AI assistant
      window.location.href = "../kk assistant/static/index.html";
    },
    backToHome() {
      App.lang = "english";
      App.applyLanguage();
      App.show("view-home");
      // Reset inactivity monitor timer when returning to home
      if (App.inactivityMonitor) {
        App.inactivityMonitor.lastActivity = Date.now();
      }
    },
    backToDashboard() {
      App.show("view-english");
    },
    openService(name) {
      const map = {
        missing: "view-missing",
        talk: "view-talk",
        civilian: "view-civilian",
        tourism: "view-tourism",
        kumari: "view-kumari",
        helpline: "view-helpline",
        about: "view-about",
        guide: "view-guide",
        sos: "view-sos",
      };
      const id = map[name] || "view-english";
      // Disclaimer gating for sensitive forms: show EVERY time before entry
      if (["view-missing", "view-talk", "view-civilian"].includes(id)) {
        App.disclaimer.showFor(id);
        return;
      }
      App.show(id);
    },
  },

  // Generic function to play any loaded audio buffer
  playSoundFromBuffer(buffer, loop = false) {
    if (!this.audioContext || !buffer) return null;
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.loop = loop;
    source.connect(this.audioContext.destination);
    source.start(0);
    return source;
  },

  controllers: {},
  // ===== Disclaimer Controller =====
  disclaimer: {
    accepted: false,
    pendingViewId: null,
    showFor(viewId) {
      this.pendingViewId = viewId;
      const modal = document.getElementById("disclaimer-modal");
      if (!modal) return;
      // Reset state
      const agree = document.getElementById("disclaimer-agree");
      const cont = document.getElementById("disclaimer-continue");
      if (agree) agree.checked = false;
      if (cont) {
        cont.disabled = true;
        cont.setAttribute("aria-disabled", "true");
      }
      modal.style.display = "flex";
      modal.setAttribute("aria-hidden", "false");
      // Focus checkbox for accessibility
      setTimeout(() => agree && agree.focus(), 50);
    },
    bind() {
      const agree = document.getElementById("disclaimer-agree");
      const cont = document.getElementById("disclaimer-continue");
      const cancel = document.getElementById("disclaimer-cancel");
      if (agree && cont) {
        agree.addEventListener("change", () => {
          const enabled = agree.checked;
          cont.disabled = !enabled;
          cont.setAttribute("aria-disabled", String(!enabled));
        });
      }
      if (cont) {
        cont.addEventListener("click", () => {
          if (cont.disabled) return;
          this.accepted = true;
          const modal = document.getElementById("disclaimer-modal");
          if (modal) {
            modal.style.display = "none";
            modal.setAttribute("aria-hidden", "true");
          }
          if (this.pendingViewId) {
            App.show(this.pendingViewId);
            this.pendingViewId = null;
          }
        });
      }
      if (cancel) {
        cancel.addEventListener("click", () => {
          const modal = document.getElementById("disclaimer-modal");
          if (modal) {
            modal.style.display = "none";
            modal.setAttribute("aria-hidden", "true");
          }
          this.pendingViewId = null;
        });
      }
      // Prevent ESC from bypassing without explicit cancel
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          const modal = document.getElementById("disclaimer-modal");
          if (modal && modal.style.display === "flex") {
            e.preventDefault();
          }
        }
      });
    },
  },
};

// ===== English Dashboard Controller =====
App.controllers["view-english"] = {
  init() {
    console.log("English Dashboard loaded");

    // --- Force SOS Button to be present ---
    try {
      const servicesGrid = document.getElementById("en-services");
      if (servicesGrid) {
        // 1. First, remove any existing SOS button to prevent duplicates.
        const existingBtn = servicesGrid.querySelector(
          "button[onclick*=\"openService('sos')\"]"
        );
        if (existingBtn) {
          existingBtn.remove();
        }

        // 2. Create a new SOS button element.
        const sosButton = document.createElement("button");
        sosButton.className = "service-btn";
        sosButton.setAttribute("onclick", "App.actions.openService('sos')");
        sosButton.style.cssText =
          "background-color: #e74c3c; border-color: #c0392b;";

        // 3. Create the inner structure for icon and text.
        sosButton.innerHTML = `
          <div class="service-icon">🚨</div>
          <span id="svc-sos-text" data-i18n="svcSos">emergency SOS</span>
        `;

        // 4. Add the new button to the grid.
        servicesGrid.appendChild(sosButton);
        console.log("SOS button has been added to the dashboard.");
      }
    } catch (e) {
      console.error("Failed to create and add SOS button:", e);
    }

    this.welcome();
  },
  welcome() {
    const status = document.getElementById("en-status");
    if (!status) return;
    status.textContent = App.t("statusWelcome");
    status.style.display = "block";
    setTimeout(() => (status.style.display = "none"), 2500);
  },
};

// ===== Utilities =====
function makeSpeechRecognition(
  lang = "en-US",
  continuous = false,
  interim = false
) {
  let rec = null;
  if ("webkitSpeechRecognition" in window) rec = new webkitSpeechRecognition();
  else if ("SpeechRecognition" in window) rec = new SpeechRecognition();
  if (!rec) return null;
  rec.lang = lang;
  rec.continuous = continuous;
  rec.interimResults = interim;
  return rec;
}

function showToast(el, ms = 3000) {
  if (!el) return;
  el.style.display = "block";
  setTimeout(() => (el.style.display = "none"), ms);
}

function resolveDatabaseUrl() {
  try {
    const runtimeUrl =
      (window.firebase &&
        window.firebase.apps &&
        window.firebase.apps.length > 0 &&
        window.firebase.app().options &&
        window.firebase.app().options.databaseURL) ||
      "";
    const providedUrl =
      (window.firebaseConfig && window.firebaseConfig.databaseURL) || "";
    const inferredUrl = (function () {
      if (providedUrl) return providedUrl;
      const runtimeProjectId =
        (window.firebase &&
          window.firebase.apps &&
          window.firebase.apps.length > 0 &&
          window.firebase.app().options &&
          window.firebase.app().options.projectId) ||
        "";
      const projectId =
        (window.firebaseConfig && window.firebaseConfig.projectId) ||
        runtimeProjectId ||
        "";
      if (!projectId) return "";
      return `https://${projectId}-default-rtdb.firebaseio.com`;
    })();
    return (runtimeUrl || providedUrl || inferredUrl || "").replace(/\/+$/, "");
  } catch (_) {
    return "";
  }
}

function submitComplaintRecord(payload, nodePath = "complaints") {
  const cleanPath = String(nodePath || "complaints").replace(/^\/+/, "");
  const restFallback = () => {
    const dbUrl = resolveDatabaseUrl();
    if (!dbUrl) {
      return Promise.reject(new Error("Missing databaseURL for REST fallback"));
    }
    return fetch(`${dbUrl}/${cleanPath}.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`REST write failed: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((body) => ({
        key: body && body.name ? body.name : null,
        transport: "rest",
      }));
  };

  return new Promise((resolve, reject) => {
    const finalizeWithRest = (sourceErr) => {
      console.error(
        `[DB:${cleanPath}] SDK push failed, using REST fallback`,
        sourceErr
      );
      restFallback()
        .then(resolve)
        .catch((fallbackErr) => {
          console.error(`[DB:${cleanPath}] REST fallback failed:`, fallbackErr);
          reject(fallbackErr);
        });
    };

    try {
      if (window.firebase && window.firebase.database) {
        const db = window.firebase.database();
        // Prefer cached refs for known nodes; fall back to ad-hoc ref
        const ref = (function () {
          if (
            cleanPath === "complaints" &&
            window._mcRef &&
            typeof window._mcRef.push === "function"
          )
            return window._mcRef;
          if (
            cleanPath === "onetimetalk" &&
            window._otRef &&
            typeof window._otRef.push === "function"
          )
            return window._otRef;
          if (
            cleanPath === "goodcivilian" &&
            window._gcRef &&
            typeof window._gcRef.push === "function"
          )
            return window._gcRef;
          return db.ref(cleanPath);
        })();
        ref
          .push(payload)
          .then((refResult) => {
            resolve({ key: refResult && refResult.key, transport: "sdk" });
          })
          .catch(finalizeWithRest);
      } else {
        console.warn(
          `[DB:${cleanPath}] Firebase SDK unavailable, using REST fallback`
        );
        restFallback()
          .then(resolve)
          .catch((fallbackErr) => {
            console.error(
              `[DB:${cleanPath}] REST fallback failed:`,
              fallbackErr
            );
            reject(fallbackErr);
          });
      }
    } catch (err) {
      finalizeWithRest(err);
    }
  });
}
// Bind disclaimer events when DOM ready
document.addEventListener("DOMContentLoaded", () => {
  try {
    App.disclaimer.bind();
  } catch (_) {}
});

// ===== Missing Complaints Controller =====
App.missing = {
  rec: null,
  recording: false,
  currentField: null,
  activeBtn: null,
  items: new Set(),
  otherText: "",
  init() {
    this.rec = makeSpeechRecognition("en-US", false, false);
    if (this.rec) {
      this.rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const el = document.getElementById(this.currentField);
        if (el) el.value = transcript;
      };
      this.rec.onend = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
      this.rec.onerror = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
    }
  },
  reset() {
    try {
      const form = document.getElementById("mc-form");
      if (form) form.reset();
      // clear item chips
      this.items = new Set();
      this.otherText = "";
      document
        .querySelectorAll("#mc-items .item-chip")
        .forEach((el) => el.classList.remove("selected"));
      const otherWrap = document.getElementById("mc-other-wrap");
      if (otherWrap) otherWrap.style.display = "none";
      const otherInput = document.getElementById("mc-other");
      if (otherInput) otherInput.value = "";
      const err = document.getElementById("mc-items-error");
      if (err) err.style.display = "none";
      // ensure loading state cleared even if user navigated away mid-submit
      const container = document.querySelector("#view-missing .form-container");
      if (container) container.classList.remove("loading");
      const submitBtn = document.getElementById("mc-submit");
      if (submitBtn) {
        submitBtn.textContent = App && App.t ? App.t("send") || "Send" : "Send";
        submitBtn.disabled = false;
      }
      // stop any ongoing voice capture
      if (this.rec && this.recording) {
        try {
          this.rec.stop();
        } catch (_) {}
      }
      this.recording = false;
      if (this.activeBtn) this.activeBtn.classList.remove("active");
      this.activeBtn = null;
    } catch (_) {}
  },
  // New chips-based selection
  toggleItem(e, key) {
    const el = e.currentTarget;
    if (!el) return;
    const isSelected = this.items.has(key);
    if (isSelected) {
      this.items.delete(key);
      el.classList.remove("selected");
      if (key === "other") {
        const wrap = document.getElementById("mc-other-wrap");
        if (wrap) wrap.style.display = "none";
        const input = document.getElementById("mc-other");
        if (input) input.value = "";
        this.otherText = "";
      }
    } else {
      this.items.add(key);
      el.classList.add("selected");
      if (key === "other") {
        const wrap = document.getElementById("mc-other-wrap");
        if (wrap) wrap.style.display = "block";
        const input = document.getElementById("mc-other");
        if (input) input.focus();
      }
    }
  },
  onOtherInput(e) {
    this.otherText = (e.target?.value || "").trim();
  },
  voice(fieldId, btnEl) {
    if (!this.rec) {
      alert("Voice input not available in this browser");
      return;
    }
    this.currentField = fieldId;
    const btn = btnEl || event?.currentTarget;
    if (this.recording) {
      this.rec.stop();
      this.recording = false;
      if (btn) btn.classList.remove("active");
      this.activeBtn = null;
    } else {
      try {
        this.rec.start();
        this.recording = true;
        if (this.activeBtn && this.activeBtn !== btn) {
          this.activeBtn.classList.remove("active");
        }
        if (btn) {
          btn.classList.add("active");
          this.activeBtn = btn;
        }
      } catch (_) {}
    }
    this.updateButtons();
  },
  updateButtons() {
    // Only styling via .active class now
  },
  submit(e) {
    e.preventDefault();
    const form = document.getElementById("mc-form");
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    // Gracefully continue even if no chips are selected; default to 'unspecified'
    const err = document.getElementById("mc-items-error");
    if (err) err.style.display = "none";
    const submitBtn = document.getElementById("mc-submit");
    const container = document.querySelector("#view-missing .form-container");
    container.classList.add("loading");
    submitBtn.textContent = "Submitting...";
    submitBtn.disabled = true;
    // Build required fields to satisfy RTDB validation
    const selected = Array.from(this.items || []);
    const missingObject = function () {
      const base = selected.filter((k) => k !== "other");
      if (this.otherText) base.push(this.otherText);
      return base.length ? base.join(", ") : "unspecified";
    }.call(this);
    const details = document.getElementById("mc-details").value;
    const data = {
      username: document.getElementById("mc-username").value,
      mobile: document.getElementById("mc-mobile").value,
      address: document.getElementById("mc-address").value,
      missingObject,
      details,
      timestamp: new Date().toISOString(),
      language: "english",
      sourceForm: "missing",
      extras: {
        lostItems: selected,
        otherItem: this.otherText || null,
      },
    };
    console.log("Submitting complaint:", data);
    // Prefer Firebase if available; fallback to simulated async
    let _finalized = false;
    const finalize = (ok = true) => {
      if (_finalized) return; // ensure we only finalize once
      _finalized = true;
      if (ok) {
        showToast(document.getElementById("mc-success"), 3000);
      }
      document.getElementById("mc-form").reset();
      this.items = new Set();
      this.otherText = "";
      document
        .querySelectorAll("#mc-items .item-chip")
        .forEach((el) => el.classList.remove("selected"));
      const otherWrap = document.getElementById("mc-other-wrap");
      if (otherWrap) otherWrap.style.display = "none";
      container.classList.remove("loading");
      submitBtn.textContent = App && App.t ? App.t("send") || "Send" : "Send";
      submitBtn.disabled = false;
    };
    // Safety timeout: in case network promise never resolves, don't get stuck
    const finalizeTimer = setTimeout(() => finalize(false), 8000);
    submitComplaintRecord(data, "complaints")
      .then((res) => {
        clearTimeout(finalizeTimer);
        finalize(true);
        // New: After successful submission, wait for an officer to accept.
        App.controllers["view-videocall"]?.waitForAcceptance(
          res.key,
          "complaints"
        );
      })
      .catch((err) => {
        console.error("[Complaints] submission failed:", err);
        clearTimeout(finalizeTimer);
        try {
          alert("Failed to store your complaint. Please try again.");
        } catch (_) {}
        finalize(false);
      });
    return false;
  },
};

// Hook init to controller registration
App.controllers["view-missing"] = { init: () => App.missing.init() };

// ===== One Time Talk Controller =====
App.talk = {
  rec: null,
  recording: false,
  currentField: null,
  file: null,
  activeBtn: null,
  callPanelTimer: null,
  callPanelDeadline: null,
  callPanelInterval: null,
  callStatePoller: null,
  init() {
    this.rec = makeSpeechRecognition("en-US", false, false);
    if (this.rec) {
      this.rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const el = document.getElementById(this.currentField);
        if (!el) return;
        if (el.tagName === "TEXTAREA")
          el.value += (el.value ? " " : "") + transcript;
        else el.value = transcript;
      };
      this.rec.onend = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
      this.rec.onerror = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
    }
  },
  reset() {
    try {
      const form = document.getElementById("ot-form");
      if (form) form.reset();
      this.file = null;
      const name = document.getElementById("ot-fileName");
      if (name) name.textContent = "";
      const prev = document.getElementById("ot-preview");
      if (prev) prev.style.display = "none";
      const up = document.getElementById("ot-uploadText");
      if (up) up.textContent = "click here to upload";
      // clear loading state if user navigated away mid-submit
      const container = document.querySelector("#view-talk .form-container");
      if (container) container.classList.remove("loading");
      const btn = document.getElementById("ot-submit");
      if (btn) {
        btn.textContent =
          App && App.t
            ? App.t("requestCall") || "request call"
            : "request call";
        btn.disabled = false;
      }
      if (this.rec && this.recording) {
        try {
          this.rec.stop();
        } catch (_) {}
      }
      this.recording = false;
      if (this.activeBtn) this.activeBtn.classList.remove("active");
      this.activeBtn = null;

      // Hide call panel
      this.hideCallPanel();
    } catch (_) {}
  },
  voice(fieldId, btnEl) {
    if (!this.rec) {
      alert("Voice input not available in this browser");
      return;
    }
    this.currentField = fieldId;
    const btn = btnEl || event?.currentTarget;
    if (this.recording) {
      this.rec.stop();
      this.recording = false;
      if (btn) btn.classList.remove("active");
      this.activeBtn = null;
    } else {
      try {
        this.rec.start();
        this.recording = true;
        if (this.activeBtn && this.activeBtn !== btn) {
          this.activeBtn.classList.remove("active");
        }
        if (btn) {
          btn.classList.add("active");
          this.activeBtn = btn;
        }
      } catch (_) {}
    }
    this.updateButtons();
  },
  updateButtons() {
    /* styling handled by .active class */
  },
  showCallPanel(number, statusText, secondsRemaining = 60) {
    const panel = document.getElementById("call-panel");
    const status = document.getElementById("call-panel-status");
    const num = document.getElementById("call-panel-number");
    const timer = document.getElementById("call-panel-timer");
    console.log("[CallPanel] Showing panel:", { panel: !!panel, status: !!status, num: !!num, timer: !!timer });
    if (!panel || !status || !num || !timer) {
      console.warn("[CallPanel] Missing panel elements!");
      return;
    }
    panel.style.display = "block";
    status.textContent = statusText || "Dialing...";
    num.textContent = number || "";
    timer.textContent = this.formatSeconds(secondsRemaining);
    console.log("[CallPanel] Panel displayed with:", { number, statusText, remaining: secondsRemaining });
  },
  hideCallPanel() {
    const panel = document.getElementById("call-panel");
    if (panel) panel.style.display = "none";
    if (this.callPanelInterval) {
      clearInterval(this.callPanelInterval);
      this.callPanelInterval = null;
    }
    if (this.callStatePoller) {
      clearInterval(this.callStatePoller);
      this.callStatePoller = null;
    }
    this.callPanelDeadline = null;
    this.hideCallOverlay();
  },
  formatSeconds(total) {
    const t = Math.max(0, Math.floor(total));
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
  },
  startCallCountdown(number, durationSec = 60) {
    console.log("[Countdown] Starting countdown for", number, "duration:", durationSec);
    
    if (this.callPanelInterval) {
      clearInterval(this.callPanelInterval);
      this.callPanelInterval = null;
    }

    const deadline = Date.now() + durationSec * 1000;
    this.callPanelDeadline = deadline;
    this.showCallPanel(number, "Dialing...", durationSec);
    this.startCallStatePoller();

    const updateTimer = () => {
      const now = Date.now();
      const remainingMs = deadline - now;
      const remaining = Math.max(0, Math.ceil(remainingMs / 1000));
      const timer = document.getElementById("call-panel-timer");
      const overlayTimer = document.getElementById("call-overlay-timer");
      if (timer) timer.textContent = this.formatSeconds(remaining);
      if (overlayTimer) overlayTimer.textContent = this.formatSeconds(remaining);

      if (remaining <= 0) {
        console.log("[Countdown] Time's up! Triggering hangup...");
        if (this.callPanelInterval) {
          clearInterval(this.callPanelInterval);
          this.callPanelInterval = null;
        }
        this._performHangup();
      }
    };

    updateTimer();
    this.callPanelInterval = setInterval(updateTimer, 1000);
    setTimeout(() => {
      console.log("[Countdown] Fallback timeout fired - forcing hangup");
      if (this.callPanelInterval) {
        clearInterval(this.callPanelInterval);
        this.callPanelInterval = null;
      }
      this._performHangup();
    }, durationSec * 1000 + 100);
    console.log("[Countdown] Interval started, ID:", this.callPanelInterval);
  },
  async _performHangup() {
    console.log("[Hangup] Performing hangup and cleanup");
    try {
      await this.hangupDevice();
    } catch (e) {
      console.warn("[Hangup] Device hangup error:", e);
    }
    this.updateCallPanelStatus("Call ended (auto)");
    this.hideCallOverlay();
    setTimeout(() => this.hideCallPanel(), 1500);
  },
  showCallOverlay() {
    const overlay = document.getElementById("call-overlay");
    if (overlay) {
      console.log("[CallOverlay] Showing overlay");
      overlay.style.display = "block";
    }
  },
  hideCallOverlay() {
    const overlay = document.getElementById("call-overlay");
    if (overlay) {
      console.log("[CallOverlay] Hiding overlay");
      overlay.style.display = "none";
    }
  },
  updateOverlayStatus(statusText) {
    const heading = document.getElementById("call-overlay-heading");
    if (heading) {
      if (statusText === "Connected") {
        heading.textContent = "Call Connected";
        heading.style.color = "#27ae60";
      } else if (statusText === "Ringing...") {
        heading.textContent = "Ringing...";
        heading.style.color = "#f39c12";
      } else if (statusText === "Dialing...") {
        heading.textContent = "Dialing...";
        heading.style.color = "#3498db";
      }
    }
  },
  async hangupDeviceFromOverlay() {
    console.log("[Hangup] User clicked End Call from overlay");
    await this._performHangup();
  },
  startCallStatePoller() {
    if (this.callStatePoller) clearInterval(this.callStatePoller);
    this.callStatePoller = setInterval(async () => {
      try {
        if (!window.electronAPI || typeof window.electronAPI.getDeviceCallState !== "function") return;
        const state = await window.electronAPI.getDeviceCallState();
        console.log("[CallState] Device state:", state);
        if (state && state.callState === 2) {
          this.updateCallPanelStatus("Connected");
          this.updateOverlayStatus("Connected");
        } else if (state && state.callState === 1) {
          this.updateCallPanelStatus("Ringing...");
          this.updateOverlayStatus("Ringing...");
        }
      } catch (e) {
        console.warn("[CallState] Poll error:", e);
      }
    }, 500);
  },
  updateCallPanelStatus(text) {
    const status = document.getElementById("call-panel-status");
    if (status) status.textContent = text;
  },
  async hangupDevice() {
    console.log("[Hangup] Attempting to end device call...");
    if (window.electronAPI && typeof window.electronAPI.endDeviceCall === "function") {
      try {
        const result = await window.electronAPI.endDeviceCall();
        console.log("[Hangup] Result:", result);
        return result;
      } catch (e) {
        console.error("[Hangup] End call failed:", e);
        throw e;
      }
    } else {
      console.warn("[Hangup] electronAPI.endDeviceCall not available");
    }
  },
  handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    this.file = file;
    document.getElementById("ot-fileName").textContent = file.name;
    const uploadText = document.getElementById("ot-uploadText");
    if (uploadText) uploadText.textContent = "File uploaded successfully";
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = document.getElementById("ot-preview");
        img.src = ev.target.result;
        img.style.display = "block";
      };
      reader.readAsDataURL(file);
    }
  },
  async submit(e) {
    e.preventDefault();
    const form = document.getElementById("ot-form");
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }

    // Collect form data
    const data = {
      username: document.getElementById("ot-caller-name")?.value.trim() || "",
      mobile: document.getElementById("ot-caller-mobile")?.value.trim() || "",
      personToCall:
        document.getElementById("ot-recipient-name")?.value.trim() || "",
      outgoing:
        document.getElementById("ot-recipient-mobile")?.value.trim() || "",
      details: document.getElementById("ot-reason")?.value.trim() || "",
      createdAt: Date.now(),
    };

    const btn = document.getElementById("ot-submit");
    const container = document.querySelector("#view-talk .form-container");
    container.classList.add("loading");
    btn.textContent = "Processing request...";
    btn.disabled = true;

    // Show MSG91 call status
    const statusContainer = document.getElementById("call-status-container");
    const statusElement = document.getElementById("call-status");
    const progressElement = document.getElementById("call-progress");

    if (statusContainer && statusElement) {
      statusContainer.style.display = "block";
      statusElement.textContent = "Initiating call...";
      statusElement.className = "call-status dialing";
      if (progressElement) progressElement.style.display = "block";
    }

    let outgoingNumber = "";

    const outgoingInput = document.getElementById("ot-recipient-mobile");
    if (outgoingInput) {
      outgoingNumber = outgoingInput.value.trim();
    }

    if (!outgoingNumber) {
      alert("Please enter recipient mobile number");
      container.classList.remove("loading");
      btn.textContent =
        App && App.t ? App.t("requestCall") || "request call" : "request call";
      btn.disabled = false;
      if (statusContainer) statusContainer.style.display = "none";
      return false;
    }

    // ===== DEVICE CALL (ADB) WITH BACKEND FALLBACK =====
    let callSuccess = false;
    console.log("[Talk] EmergencyCaller available:", !!window.EmergencyCaller);
    console.log("[Talk] Outgoing number:", outgoingNumber);
    
    if (window.EmergencyCaller && outgoingNumber) {
      try {
        console.log("[Talk] Starting device call...");
        // Prefer Android device via ADB when available
        if (typeof window.EmergencyCaller.setMode === "function") {
          window.EmergencyCaller.setMode("android_device");
          console.log("[Talk] Set mode to android_device");
        }

        const callResult = await window.EmergencyCaller.makeCall({
          phoneNumber: outgoingNumber,
          callerName: data.username || "Kiosk User",
          kioskId: data.personToCall || "KIOSK_USER",
          emergencyType: data.details || "One-time call",
        });

        console.log("[Talk] Call result:", callResult);
        if (callResult) {
          callSuccess = true;
          console.log("[Talk] Call success, starting countdown");
          this.startCallCountdown(outgoingNumber, 90);
          this.showCallOverlay();
          this.updateOverlayStatus("Dialing...");
          if (statusElement) {
            statusElement.textContent = "Call initiated - Panel above shows duration";
            statusElement.className = "call-status dialing";
          }
          if (progressElement) progressElement.style.display = "none";
        }
      } catch (callErr) {
        console.error("[Talk] Device call failed:", callErr);
        if (statusElement) {
          statusElement.textContent = "Call failed: " + callErr.message;
          statusElement.className = "call-status failed";
        }
        if (progressElement) progressElement.style.display = "none";
      }
    } else {
      console.warn("[Talk] EmergencyCaller not available or no outgoing number");
    }
    // ===== END CALL INTEGRATION =====

    let _finalized = false;
    const finalize = (ok = true) => {
      if (_finalized) return;
      _finalized = true;
      if (ok) showToast(document.getElementById("ot-success"), 4000);
      document.getElementById("ot-form").reset();
      this.file = null;
      const fName = document.getElementById("ot-fileName");
      if (fName) fName.textContent = "";
      const prev = document.getElementById("ot-preview");
      if (prev) prev.style.display = "none";
      const upText = document.getElementById("ot-uploadText");
      if (upText) upText.textContent = "click here to upload";
      container.classList.remove("loading");
      btn.textContent =
        App && App.t ? App.t("requestCall") || "request call" : "request call";
      btn.disabled = false;

      // Hide call status after a delay
      if (statusContainer) {
        setTimeout(() => {
          statusContainer.style.display = "none";
        }, 3000);
      }

      // DO NOT hide call panel here - let the call continue
      // setTimeout(() => this.hideCallPanel(), 500);
    };
    const finalizeTimer = setTimeout(() => finalize(false), 8000);
    submitComplaintRecord(data, "onetimetalk")
      .then(() => {
        clearTimeout(finalizeTimer);
        finalize(true);
      })
      .catch((err) => {
        console.warn(
          "Talk write to /onetimetalk failed, attempting fallback to /complaints:",
          err
        );
        // Fallback path for permission errors on custom node
        const payload = Object.assign({}, data, {
          routingFallbackFrom: "onetimetalk",
        });
        submitComplaintRecord(payload, "complaints")
          .then(() => {
            console.info("Talk request stored under /complaints as fallback");
            clearTimeout(finalizeTimer);
            finalize(true);
          })
          .catch((err2) => {
            console.error(
              "Talk request submission failed (fallback also failed):",
              err2
            );
            clearTimeout(finalizeTimer);
            try {
              alert("Failed to store your request. Please try again.");
            } catch (_) {}
            finalize(false);
            // Nudge OSK back by focusing the first field
            setTimeout(() => {
              const first = document.getElementById("ot-username");
              if (first && typeof first.focus === "function") first.focus();
            }, 250);
          });
      });
    return false;
  },
};
App.controllers["view-talk"] = { init: () => App.talk.init() };

// ===== Good Civilian Controller =====
App.civilian = {
  rec: null,
  recording: false,
  currentField: null,
  file: null,
  condition: null,
  items: new Set(),
  otherText: "",
  activeBtn: null,

  init() {
    this.rec = makeSpeechRecognition("en-US", false, false);
    if (this.rec) {
      this.rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const el = document.getElementById(this.currentField);
        if (!el) return;
        if (el.tagName === "TEXTAREA")
          el.value += (el.value ? " " : "") + transcript;
        else el.value = transcript;
      };
      this.rec.onend = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
      this.rec.onerror = () => {
        this.recording = false;
        if (this.activeBtn) this.activeBtn.classList.remove("active");
        this.activeBtn = null;
        this.updateButtons();
      };
    }
  },
  reset() {
    try {
      const form = document.getElementById("gc-form");
      if (form) form.reset();
      this.items = new Set();
      this.otherText = "";
      const err2 = document.getElementById("gc-items-error");
      if (err2) err2.style.display = "none";
      document
        .querySelectorAll("#gc-items .item-chip")
        .forEach((el) => el.classList.remove("selected"));
      const otherWrap = document.getElementById("gc-other-wrap");
      if (otherWrap) otherWrap.style.display = "none";
      const otherInput = document.getElementById("gc-other");
      if (otherInput) otherInput.value = "";
      // upload reset
      this.file = null;
      const name = document.getElementById("gc-fileName");
      if (name) name.textContent = "";
      const prev = document.getElementById("gc-preview");
      if (prev) prev.style.display = "none";
      const up = document.getElementById("gc-uploadText");
      if (up) up.textContent = "click here to upload";
      // condition reset
      this.condition = null;
      document
        .querySelectorAll("#gc-condition .cond-pill")
        .forEach((el) => el.classList.remove("selected"));
      const container = document.querySelector(
        "#view-civilian .form-container"
      );
      if (container) container.classList.remove("loading");
      const btn = document.getElementById("gc-submit");
      if (btn) {
        btn.textContent = App && App.t ? App.t("submit") || "submit" : "submit";
        btn.disabled = false;
      }
      if (this.rec && this.recording) {
        try {
          this.rec.stop();
        } catch (_) {}
      }
      this.recording = false;
      if (this.activeBtn) this.activeBtn.classList.remove("active");
      this.activeBtn = null;
    } catch (_) {}
  },
  voice(fieldId, btnEl) {
    if (!this.rec) {
      alert("Voice input not available in this browser");
      return;
    }
    this.currentField = fieldId;
    const btn = btnEl || event?.currentTarget;
    if (this.recording) {
      this.rec.stop();
      this.recording = false;
      if (btn) btn.classList.remove("active");
      this.activeBtn = null;
    } else {
      try {
        this.rec.start();
        this.recording = true;
        if (this.activeBtn && this.activeBtn !== btn)
          this.activeBtn.classList.remove("active");
        if (btn) {
          btn.classList.add("active");
          this.activeBtn = btn;
        }
      } catch (_) {}
    }
    this.updateButtons();
  },
  updateButtons() {},
  toggleItem(e, key) {
    const el = e.currentTarget;
    if (!el) return;
    const isSelected = this.items.has(key);
    if (isSelected) {
      this.items.delete(key);
      el.classList.remove("selected");
      if (key === "other") {
        const wrap = document.getElementById("gc-other-wrap");
        if (wrap) wrap.style.display = "none";
        const input = document.getElementById("gc-other");
        if (input) input.value = "";
        this.otherText = "";
      }
    } else {
      this.items.add(key);
      el.classList.add("selected");
      if (key === "other") {
        const wrap = document.getElementById("gc-other-wrap");
        if (wrap) wrap.style.display = "block";
        const input = document.getElementById("gc-other");
        if (input) input.focus();
      }
    }
  },
  onOtherInput(e) {
    this.otherText = (e.target?.value || "").trim();
  },
  setCondition(e, key) {
    this.condition = key;
    document
      .querySelectorAll("#gc-condition .cond-pill")
      .forEach((pill) =>
        pill.classList.toggle("selected", pill.dataset.val === key)
      );
  },
  handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    this.file = file;
    const name = document.getElementById("gc-fileName");
    if (name) name.textContent = file.name;
    const uploadText = document.getElementById("gc-uploadText");
    if (uploadText) uploadText.textContent = "File uploaded successfully";
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = document.getElementById("gc-preview");
        if (img) {
          img.src = ev.target.result;
          img.style.display = "block";
        }
      };
      reader.readAsDataURL(file);
    }
  },
  submit(e) {
    e.preventDefault();
    const form = document.getElementById("gc-form");
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    if (this.items.size === 0 && !this.otherText) {
      const err = document.getElementById("gc-items-error");
      if (err) {
        err.textContent = "Please select at least one item or specify Other.";
        err.style.display = "block";
      }
      alert("Please select at least one item or specify Other.");
      return false;
    } else {
      const err = document.getElementById("gc-items-error");
      if (err) err.style.display = "none";
    }
    const btn = document.getElementById("gc-submit");
    const container = document.querySelector("#view-civilian .form-container");
    container.classList.add("loading");
    btn.textContent = "Submitting...";
    btn.disabled = true;
    const foundItems = Array.from(this.items || []);
    const otherItem = this.otherText || "";
    const baseDetails = document.getElementById("gc-details").value;
    const foundLocation =
      document.getElementById("gc-foundLocation")?.value || "";
    const foundAt = document.getElementById("gc-foundAt")?.value || "";
    const handoverPreference =
      document.querySelector('input[name="gc-handover"]:checked')?.value ||
      "now";
    const cond = this.condition || "";
    let _finalized = false;
    const finalize = (ok = true) => {
      if (_finalized) return;
      _finalized = true;
      if (ok) showToast(document.getElementById("gc-success"), 5000);
      document.getElementById("gc-form").reset();
      this.items = new Set();
      this.otherText = "";
      const err = document.getElementById("gc-items-error");
      if (err) err.style.display = "none";
      document
        .querySelectorAll("#gc-items .item-chip")
        .forEach((el) => el.classList.remove("selected"));
      this.file = null;
      const name = document.getElementById("gc-fileName");
      if (name) name.textContent = "";
      const prev = document.getElementById("gc-preview");
      if (prev) prev.style.display = "none";
      const up = document.getElementById("gc-uploadText");
      if (up) up.textContent = "click here to upload";
      container.classList.remove("loading");
      btn.textContent = App && App.t ? App.t("submit") || "submit" : "submit";
      btn.disabled = false;
    };
    const finalizeTimer = setTimeout(() => finalize(false), 8000);

    // Prepare data for submission (no image upload)
    const data = {
      username: document.getElementById("gc-username").value,
      mobile: document.getElementById("gc-mobile").value,
      address: document.getElementById("gc-address").value,
      missingObject: (function () {
        const base = foundItems.filter((k) => k !== "other");
        if (otherItem) base.push(otherItem);
        return base.length ? `found: ${base.join(", ")}` : "found: unspecified";
      })(),
      details: `${baseDetails}\nLocation: ${foundLocation || "-"}\nWhen: ${
        foundAt || "-"
      }\nCondition: ${cond || "-"}\nHandover: ${handoverPreference}`,
      timestamp: new Date().toISOString(),
      language: "english",
      sourceForm: "civilian",
      extras: {
        foundItems,
        otherItem: otherItem || null,
        foundLocation,
        foundAt,
        handoverPreference,
        condition: cond,
        reportType: "good-civilian-found",
      },
    };

    console.log("Submitting civilian found object:", data);

    // Submit to database and trigger video call
    submitComplaintRecord(data, "goodcivilian")
      .then((res) => {
        clearTimeout(finalizeTimer);
        finalize(true);
        // After successful submission, wait for officer to accept video call
        App.controllers["view-videocall"]?.waitForAcceptance(
          res.key,
          "goodcivilian"
        );
      })
      .catch((err) => {
        console.error("[Good Civilian] submission failed:", err);
        clearTimeout(finalizeTimer);
        try {
          alert("Failed to store your report. Please try again.");
        } catch (_) {}
        finalize(false);
      });
    return false;
  },
};
App.controllers["view-civilian"] = { init: () => App.civilian.init() };

// ===== Tourism Controller =====
App.tourism = {
  init() {
    console.log("Tourism Guide loaded");
  },
};
App.controllers["view-tourism"] = { init: () => App.tourism.init() };

// ===== Kumari Police Controller =====
App.controllers["view-kumari"] = {
  init() {
    console.log("Kumari Blog view loaded");
    // Render blog posts from Firebase Realtime Database at path 'kumariPosts'
    try {
      if (!window.firebase || !firebase.database) {
        console.warn("Firebase not available for Kumari posts");
        const emptyEl = document.getElementById("kumari-empty");
        if (emptyEl) emptyEl.style.display = "block";
        return;
      }
      const listEl = document.getElementById("kumari-blog-list");
      const emptyEl = document.getElementById("kumari-empty");
      const ref = firebase.database().ref("kumariPosts");
      ref.off();
      ref.on(
        "value",
        (snap) => {
          const val = snap.val();
          listEl.innerHTML = "";
          if (!val || Object.keys(val).length === 0) {
            if (emptyEl) emptyEl.style.display = "block";
            return;
          }
          if (emptyEl) emptyEl.style.display = "none";
          // Sort by timestamp desc if available
          const posts = Object.entries(val)
            .map(([id, p]) => ({ id, ...p }))
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          for (const p of posts) {
            const card = document.createElement("article");
            
            // Check if description contains base64 image data
            const isImageData = p.description && p.description.startsWith('data:image');
            
            // Add text-only class if no image
            card.className = isImageData
              ? "profile-card"
              : "profile-card text-only";

            if (isImageData) {
              // Display as image - title first, then image
              card.innerHTML = `
                <div class="profile-info">
                  <div class="profile-title">${p.title || "Untitled"}</div>
                </div>
                <div class="profile-photo">
                  <img src="${p.description}" alt="${p.title || "Post image"}" />
                </div>`;
            } else {
              // Display as HTML content (legacy posts)
              // Sanitize and prepare the description HTML content
              let descriptionHTML = p.description || "";

              // Basic XSS protection: Remove dangerous tags and attributes
              descriptionHTML = descriptionHTML
                .replace(/<script[^>]*>.*?<\/script>/gi, "")
                .replace(/<iframe[^>]*>.*?<\/iframe>/gi, "")
                .replace(/on\w+\s*=\s*["'][^"']*["']/gi, "")
                .replace(/javascript:/gi, "");

              card.innerHTML = `
                ${
                  p.imageUrl
                    ? `<div class="profile-photo">
                        <img src="${p.imageUrl}" alt="${p.title || "Post image"}" />
                       </div>`
                    : ""
                }
                <div class="profile-info">
                  <div class="profile-title">${p.title || "Untitled"}</div>
                  <div class="profile-description blog-content">${descriptionHTML}</div>
                </div>`;
            }
            
            listEl.appendChild(card);
          }
        },
        (err) => {
          console.error("Failed to read kumariPosts:", err);
          listEl.innerHTML = "";
          if (emptyEl) emptyEl.style.display = "block";
        }
      );
    } catch (e) {
      console.warn("Failed to load Kumari posts:", e);
    }
  },
};

// ===== SOS Controller =====
App.controllers["view-sos"] = {
  sourceNode: null, // To hold the reference to the playing SOS sound

  init() {
    const buzzer = document.getElementById("sos-buzzer");
    if (!buzzer) return;

    buzzer.addEventListener("click", () => {
      // If a sound is playing, stop it. Otherwise, play it.
      if (this.sourceNode) {
        this.stopSound();
      } else {
        this.playSound();
      }
    });
  },

  playSound() {
    // If context is still suspended (e.g., user clicked SOS first), try to resume it.
    App.unlockAudioContext();

    console.log("[SOS] ALERT: SOS buzzer activated");

    // --- Send SOS alert to Firebase and start video call ---
    try {
      const payload = {
        kioskId: firebase?.app?.()?.options?.projectId || "unknown_kiosk",
        timestamp: firebase.database.ServerValue.TIMESTAMP, // Use server-side timestamp
        createdAt: new Date().toISOString(),
        acceptedBy: null, // Officer will set this when accepting
        status: "pending",
        location: "Kiosk Terminal", // Add more location details if available
      };
      const sosRef = window._sosRef || firebase.database().ref("sos_alerts");
      sosRef.push(payload).then((ref) => {
        const sosId = ref.key;
        console.log("[SOS] Alert sent to Firebase with ID:", sosId);
        
        // Immediately start waiting for officer to accept
        App.controllers["view-videocall"]?.waitForAcceptance(
          sosId,
          "sos_alerts"
        );
      }).catch((err) => {
        console.error("[SOS] Failed to send alert:", err);
        alert("Failed to send SOS alert. Please try again.");
      });
    } catch (err) {
      console.error("[SOS] Failed to send alert to Firebase:", err);
      alert("Failed to send SOS alert. Please try again.");
    }

    this.sourceNode = { active: true }; // Set a placeholder to indicate active state

    // Update UI
    const buzzer = document.getElementById("sos-buzzer");
    const status = document.getElementById("sos-status");
    if (buzzer) buzzer.classList.add("active");
    if (status) {
      status.textContent = "SOS Alert sent! Waiting for officer to connect...";
    }
  },

  stopSound() {
    if (this.sourceNode) {
      this.sourceNode = null;
    }

    // Update UI
    const buzzer = document.getElementById("sos-buzzer");
    if (buzzer) buzzer.classList.remove("active");
    const status = document.getElementById("sos-status");
    if (status) {
      status.textContent = "SOS Deactivated.";
    }
    // Note: We are not sending a "deactivation" signal to Firebase.
    // The mobile app will react to the initial alert, and the officer
    // will handle it from there. The kiosk button simply acts as a trigger.
  },
};

// ===== Video Call Controller (Agora Web SDK Implementation) =====
App.controllers["view-videocall"] = {
  complaintId: null,
  agoraClient: null, // Agora Web SDK client
  localVideoTrack: null,
  localAudioTrack: null,
  localUid: 0,
  isJoined: false,
  hangingUp: false, // Prevent recursive hangup calls
  complaintListener: null,
  collection: null, // 'complaints', 'onetimetalk', or 'goodcivilian'

  setStatus(key) {
    try {
      const el = document.getElementById("video-status-text");
      if (!el) return;
      // Use App.t for localization
      if (App && typeof App.t === "function") {
        el.textContent = App.t(key) || el.textContent;
      }
      el.style.display = "block";
    } catch (_) {}
  },

  init() {
    console.log("Video Call view loaded");
    
    // Bind hangup button
    document
      .getElementById("hangup-call-btn")
      ?.addEventListener("click", () => this.hangup());

    // Initialize Agora Web SDK (AgoraRTC)
    console.log("Checking for AgoraRTC:", typeof window.AgoraRTC);
    
    if (typeof window.AgoraRTC !== 'undefined') {
      try {
        console.log("✅ Agora Web SDK loaded");
        
        // Create Agora client
        this.agoraClient = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
        console.log("✅ Agora client created");

        // Register event handlers
        this.agoraClient.on("user-published", async (user, mediaType) => {
          console.log(`👤 Remote user published: ${user.uid}, mediaType: ${mediaType}`);
          
          // Subscribe to remote user
          await this.agoraClient.subscribe(user, mediaType);
          console.log("✅ Subscribed to remote user");

          if (mediaType === "video") {
            const remoteVideoContainer = document.getElementById("remote-video-container");
            if (remoteVideoContainer) {
              // Play remote video
              user.videoTrack.play(remoteVideoContainer);
              console.log("✅ Remote video playing");
              
              this.setStatus("videoStatusConnected");
              
              const statusEl = document.getElementById("video-status-text");
              statusEl?.classList.add("status-connected");
              
              // Add mic indicator
              let mic = document.getElementById("video-mic-indicator");
              if (!mic) {
                mic = document.createElement("div");
                mic.id = "video-mic-indicator";
                mic.className = "mic-indicator";
                const micText = App && typeof App.t === "function" 
                  ? App.t("videoStatusMicHint") 
                  : "Mic active";
                mic.innerHTML = `<span class="mic-icon">🎤</span> <span class="mic-text">${micText}</span>`;
                
                const container = document.getElementById("agora-video-container");
                container?.appendChild(mic);
              }
            }
          }

          if (mediaType === "audio") {
            user.audioTrack.play();
            console.log("✅ Remote audio playing");
          }
        });

        this.agoraClient.on("user-unpublished", (user, mediaType) => {
          console.log(`👋 Remote user unpublished: ${user.uid}, mediaType: ${mediaType}`);
          if (mediaType === "video") {
            const remoteVideoContainer = document.getElementById("remote-video-container");
            if (remoteVideoContainer) {
              remoteVideoContainer.innerHTML = "";
            }
          }
        });

        this.agoraClient.on("user-left", (user) => {
          console.log(`👋 Remote user left: ${user.uid}`);
          this.hangup({ refreshComplaints: true });
        });

        console.log("✅ Agora Web SDK initialized successfully!");
      } catch (e) {
        console.error("❌ Failed to initialize Agora Web SDK:", e);
        console.error("Error stack:", e.stack);
      }
    } else {
      console.error("❌ AgoraRTC not found! Make sure the Agora Web SDK script is loaded in index.html");
    }
  },

  /**
   * Wait for officer to accept the complaint before starting video call
   * @param {string} complaintId - The Firebase key for the complaint
   * @param {string} collection - Database collection ('complaints', 'onetimetalk', 'goodcivilian')
   */
  waitForAcceptance(complaintId, collection = "complaints") {
    if (!complaintId) return;
    
    this.complaintId = complaintId;
    this.collection = collection;

    // Show waiting screen immediately after complaint submission
    App.show("view-videocall");
    document.getElementById("video-status-text").textContent =
      "Your complaint has been sent. Waiting for an officer to connect...";
    document.getElementById("video-status-text").style.display = "block";

    // Listen on the specific record for the 'acceptedBy' field
    const path = `${this.collection}/${this.complaintId}`;
    const complaintRef = firebase.database().ref(path);
    
    this.complaintListener = complaintRef.on("value", (snapshot) => {
      const data = snapshot.val();
      if (data && data.acceptedBy) {
        console.log(`Complaint ${this.complaintId} was accepted by officer ${data.acceptedBy}`);
        
        // Officer accepted, stop listening and start the call
        complaintRef.off("value", this.complaintListener);
        this.startCall();
      }
    });
  },

  /**
   * Start the actual video call using Agora
   */
  async startCall() {
    console.log("startCall() called");
    console.log("agoraClient exists:", !!this.agoraClient);

    if (!this.agoraClient) {
      console.error("❌ Agora client not initialized!");
      alert("Video call cannot be started. Agora client not initialized.");
      this.hangup();
      return;
    }

    try {
      document.getElementById("video-status-text").textContent = "Connecting to video call...";
      
      // Agora credentials (replace with your actual App ID)
      const APP_ID = "d2baa05b0a56435283a5f13d91c646c3";
      const CHANNEL_NAME = this.complaintId || "kumari_call";
      const TOKEN = null; // No token for testing (use token server in production)

      console.log(`Joining Agora channel: ${CHANNEL_NAME}`);
      
      // Join the channel
      this.localUid = await this.agoraClient.join(APP_ID, CHANNEL_NAME, TOKEN, null);
      console.log(`✅ Joined channel as UID: ${this.localUid}`);
      this.isJoined = true;
      this.setStatus("videoStatusWaiting");

      // Create local video and audio tracks
      console.log("Creating local camera and microphone tracks...");
      [this.localAudioTrack, this.localVideoTrack] = 
        await AgoraRTC.createMicrophoneAndCameraTracks();
      console.log("✅ Local tracks created");

      // Play local video in the container (Picture-in-Picture)
      const localVideoContainer = document.getElementById("local-video-container");
      if (localVideoContainer && this.localVideoTrack) {
        this.localVideoTrack.play(localVideoContainer);
        console.log("✅ Local video playing");
      }

      // Publish local tracks to the channel
      console.log("Publishing local tracks...");
      await this.agoraClient.publish([this.localAudioTrack, this.localVideoTrack]);
      console.log("✅ Local tracks published - waiting for officer to join");

    } catch (error) {
      console.error("❌ Error in startCall():", error);
      console.error("Error stack:", error.stack);
      alert(`Failed to start video call: ${error.message}`);
      this.hangup();
    }
  },

  /**
   * Hang up and clean up all resources
   * @param {Object} opts - Options (refreshComplaints: boolean)
   */
  async hangup(opts = {}) {
    if (this.hangingUp) return; // Prevent recursive calls
    this.hangingUp = true;

    console.log("🔴 Hangup called - cleaning up video call");

    // Stop listening to acceptance updates
    if (this.complaintId && this.complaintListener) {
      try {
        const coll = this.collection || "complaints";
        const complaintRef = firebase.database().ref(`${coll}/${this.complaintId}`);
        complaintRef.off("value", this.complaintListener);
        this.complaintListener = null;
      } catch (e) {
        console.warn("Could not remove complaint listener:", e);
      }
    }

    // Clean up Agora resources
    if (this.agoraClient && this.isJoined) {
      try {
        // Stop and close local tracks
        if (this.localVideoTrack) {
          this.localVideoTrack.stop();
          this.localVideoTrack.close();
          this.localVideoTrack = null;
          console.log("✅ Local video track closed");
        }
        
        if (this.localAudioTrack) {
          this.localAudioTrack.stop();
          this.localAudioTrack.close();
          this.localAudioTrack = null;
          console.log("✅ Local audio track closed");
        }

        // Leave the channel
        await this.agoraClient.leave();
        console.log("✅ Left Agora channel");
      } catch (e) {
        console.error("Error cleaning up Agora:", e);
      }

      // Clear DOM containers
      document.getElementById("remote-video-container").innerHTML = "";
      document.getElementById("local-video-container").innerHTML = "";

      // Remove mic indicator
      const micIndicator = document.getElementById("video-mic-indicator");
      if (micIndicator) micIndicator.remove();
    }

    // Reset state
    this.isJoined = false;
    this.complaintId = null;
    this.collection = null;

    // Restore the status text for the next session
    const statusEl = document.getElementById("video-status-text");
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.classList.remove("status-connected");
    }

    // Optionally refresh complaint form state
    if (opts.refreshComplaints) {
      try {
        App.civilian?.reset?.();
        App.talk?.reset?.();
      } catch (e) {
        console.warn("Could not reset complaint/talk forms:", e);
      }
    }

    // Navigate home immediately
    try {
      if (App && typeof App.actions?.backToHome === "function") {
        App.actions.backToHome();
      } else {
        App.show("view-english"); // fallback
      }
    } catch (e) {
      console.error("Navigation error:", e);
    }

    // Clear guard after navigation completes
    setTimeout(() => (this.hangingUp = false), 100);
  },
};

// ===== Privacy Guard: auto-clear forms after inactivity =====
App.privacy = {
  idleMs: 2 * 60 * 1000, // 2 minutes
  timer: null,
  last: Date.now(),
  installed: false,
  monitored: new Set(["view-missing", "view-talk", "view-civilian"]),
  // Warning countdown UI (last 20 seconds)
  warningMs: 20 * 1000,
  warnEl: null,
  warnVisible: false,
  warnInterval: null,
  targetTs: null,
  install() {
    if (this.installed) return;
    const bump = () => {
      this.last = Date.now();
      // Any user activity hides the warning banner immediately
      if (this.warnVisible) this.hideWarning();
    };
    ["input", "keydown", "pointerdown", "touchstart", "focusin"].forEach((ev) =>
      document.addEventListener(ev, bump, { passive: true })
    );
    this.installed = true;
  },
  onViewChange(viewId) {
    if (this.monitored.has(viewId)) this.start();
    else this.stop();
  },
  start() {
    this.install();
    this.last = Date.now();
    if (!this.timer) this.timer = setInterval(() => this.check(), 3000);
    // Ensure no stale warning is shown when (re)starting
    this.hideWarning();
  },
  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.hideWarning();
  },
  check() {
    if (!this.monitored.has(App.current)) return;
    const now = Date.now();
    const since = now - this.last;
    const warnStart = this.idleMs - this.warningMs;
    if (since >= this.idleMs) {
      // clear current form for privacy
      this.clearActiveForm();
      this.hideWarning();
      // Navigate to Home (language selection) after clearing
      try {
        App.actions?.backToHome?.();
      } catch (_) {}
      // Reset timer baseline
      this.last = Date.now();
      return;
    }
    if (since >= warnStart) {
      // Show/update 20s countdown warning
      const msLeft = this.idleMs - since;
      this.showWarning(msLeft);
    } else if (this.warnVisible) {
      this.hideWarning();
    }
  },
  clearActiveForm() {
    switch (App.current) {
      case "view-missing":
        App.missing?.reset?.();
        break;
      case "view-talk":
        App.talk?.reset?.();
        break;
      case "view-civilian":
        App.civilian?.reset?.();
        break;
      default:
        break;
    }
    try {
      // Also blur any focused element and let OSK (if any) hide itself via blur handling
      if (document.activeElement && document.activeElement.blur)
        document.activeElement.blur();
    } catch (_) {}
  },
  getActiveFormContainer() {
    try {
      const viewId = App.current;
      const view = document.getElementById(viewId);
      if (!view) return null;
      // Our monitored views are form pages with a .form-container
      return view.querySelector(".form-container") || view;
    } catch (_) {
      return null;
    }
  },
  ensureWarnEl() {
    // Always attach to document.body so it's visible across views
    if (this.warnEl && this.warnEl.isConnected) {
      if (this.warnEl.parentNode !== document.body) {
        document.body.appendChild(this.warnEl);
      }
      return this.warnEl;
    }
    const el = document.createElement("div");
    el.id = "privacy-warning";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.style.position = "fixed";
    el.style.left = "50%";
    el.style.bottom = "20px";
    el.style.transform = "translateX(-50%)";
    el.style.background = "rgba(0,0,0,0.85)";
    el.style.color = "#fff";
    el.style.padding = "10px 14px";
    el.style.borderRadius = "8px";
    el.style.fontSize = "16px";
    el.style.fontWeight = "600";
    el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
    el.style.zIndex = "9999";
    el.style.pointerEvents = "none"; // don't block form interactions
    el.style.display = "none";
    document.body.appendChild(el);
    this.warnEl = el;
    return el;
  },
  showWarning(msLeft) {
    const el = this.ensureWarnEl();
    const secs = Math.max(1, Math.ceil(msLeft / 1000));
    el.textContent = `No activity detected. Auto-clearing this form in ${secs}s due to 2 min inactivity. Returning to Home.`;
    if (!this.warnVisible) {
      el.style.display = "block";
      this.warnVisible = true;
      // Keep a smoother 1s visual countdown separate from the 3s check loop
      this.targetTs = this.last + this.idleMs;
      if (this.warnInterval) clearInterval(this.warnInterval);
      this.warnInterval = setInterval(() => {
        const remain = Math.max(0, this.targetTs - Date.now());
        const s = Math.max(0, Math.ceil(remain / 1000));
        if (!this.warnVisible) return; // will be cleared on hide
        el.textContent = `No activity detected. Auto-clearing this form in ${s}s due to 2 min inactivity. Returning to Home.`;
      }, 1000);
    }
  },
  hideWarning() {
    if (this.warnInterval) {
      clearInterval(this.warnInterval);
      this.warnInterval = null;
    }
    if (this.warnEl) this.warnEl.style.display = "none";
    this.warnVisible = false;
    this.targetTs = null;
  },
};

// Expose App to window for cross-script access (intro.js, etc.)
window.App = App;

// ===== Global Inactivity Monitor: Multi-stage inactivity handling =====
App.inactivityMonitor = {
  anyPageTimeout: 140 * 1000, // 140 seconds: any page → home
  homeTimeout: 1 * 60 * 1000, // 60 seconds: home → police intro
  policeIntroTimeout: 1 * 60 * 1000, // 60 seconds: police intro → screensaver
  timer: null,
  lastActivity: Date.now(),
  isOnPoliceIntro: false,
  isOnHome: false,
  isScreensaverActive: false,
  policeIntroElement: null,
  screensaverElement: null,
  screensaverVideo: null,

  init() {
    console.log("Inactivity Monitor: Initializing...");
    this.screensaverElement = document.getElementById("screensaver");
    this.screensaverVideo = document.getElementById("screensaver-video");

    if (!this.screensaverElement) {
      console.error("Inactivity Monitor: Screensaver element not found!");
    }
    if (!this.screensaverVideo) {
      console.error("Inactivity Monitor: Screensaver video element not found!");
    }

    // Create police intro overlay
    this.createPoliceIntroOverlay();

    // Add event handlers to screensaver for hover/touch to show police intro
    if (this.screensaverElement) {
      const screensaverInteraction = (e) => {
        // Only handle if screensaver is actually active
        if (this.isScreensaverActive) {
          // Stop event from reaching elements underneath
          e.stopPropagation();
          e.preventDefault();

          console.log(
            "Inactivity Monitor: Screensaver interaction, showing police intro"
          );
          this.hideScreensaver(false); // false = show police intro
          this.lastActivity = Date.now();
        }
      };

      // Capture phase to intercept before it reaches other elements
      // Use mousemove for hover detection
      this.screensaverElement.addEventListener(
        "mousemove",
        screensaverInteraction,
        { capture: true, passive: true }
      );
      this.screensaverElement.addEventListener(
        "touchstart",
        screensaverInteraction,
        { capture: true }
      );
      this.screensaverElement.addEventListener(
        "touchend",
        screensaverInteraction,
        { capture: true }
      );
      this.screensaverElement.addEventListener(
        "click",
        screensaverInteraction,
        { capture: true }
      );
      this.screensaverElement.addEventListener(
        "mousedown",
        screensaverInteraction,
        { capture: true }
      );
    }

    // Track user activity
    const resetActivity = () => {
      this.lastActivity = Date.now();

      // If screensaver is active, hide it on any interaction
      // (This is backup - main handling is now on screensaver element itself)
      if (this.isScreensaverActive) {
        this.hideScreensaver();
      }
    };

    [
      "mousedown",
      "mousemove",
      "keydown",
      "touchstart",
      "scroll",
      "click",
    ].forEach((event) => {
      document.addEventListener(event, resetActivity, { passive: true });
    });

    // Start monitoring
    this.startMonitoring();
    console.log(
      "Inactivity Monitor: Started. Any page (10s) → Home (5s) → Police intro (5s) → Screensaver (hover/tap) → Police intro (tap) → Home"
    );
  },

  startMonitoring() {
    if (this.timer) return;
    this.timer = setInterval(() => this.check(), 5000); // Check every 5 seconds
  },

  stopMonitoring() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },

  check() {
    const now = Date.now();
    const idle = now - this.lastActivity;
    const isOnIntro = App.current === "view-intro";
    this.isOnHome = App.current === "view-home";

    // If police intro overlay is active, do nothing (handled in showPoliceIntro timer)
    if (this.isOnPoliceIntro) return;

    // If screensaver is active, wait for user interaction (no timeout)
    if (this.isScreensaverActive) return;

    // Don't apply inactivity to startup intro page
    if (isOnIntro) return;

    // Stage 2: If on home page and idle for 5 seconds, show police intro
    if (this.isOnHome && idle >= this.homeTimeout) {
      console.log(
        `Inactivity Monitor: Idle for 5s on home, showing police intro`
      );
      this.showPoliceIntro();
      return;
    }

    // Stage 1: If on any other page and idle for 10 seconds, go to home
    if (!this.isOnHome && idle >= this.anyPageTimeout) {
      console.log(
        `Inactivity Monitor: Idle for 10s on ${App.current}, returning to home`
      );
      this.returnToHome();
    }
  },

  returnToHome() {
    try {
      console.log("Inactivity Monitor: Resetting forms and navigating to home");
      // Reset all forms
      App.missing?.reset?.();
      App.talk?.reset?.();
      App.civilian?.reset?.();
      // Hang up any active video call cleanly
      const vc = App.controllers["view-videocall"];
      if (vc && App.current === "view-videocall" && !vc.hangingUp) {
        try {
          vc.hangup?.();
          console.log(
            "Inactivity Monitor: Video call hung up due to inactivity"
          );
        } catch (e) {
          console.warn("Inactivity Monitor: Failed to hang up video call", e);
        }
      }

      // Stop any SOS or other looping sounds if playing
      try {
        App.controllers["view-sos"]?.stopSound?.();
      } catch (_) {}

      // If disclaimer modal is open, close and clear its state
      const modal = document.getElementById("disclaimer-modal");
      if (modal && modal.style.display === "flex") {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        if (App.disclaimer) {
          App.disclaimer.pendingViewId = null;
          App.disclaimer.accepted = false;
        }
        console.log("Inactivity Monitor: Closed disclaimer due to inactivity");
      }

      // Navigate to home
      App.show("view-home");

      // Reset activity timer
      this.lastActivity = Date.now();
      console.log("Inactivity Monitor: Successfully returned to home");
    } catch (e) {
      console.error("Inactivity Monitor: Failed to return to home:", e);
    }
  },

  showScreensaver() {
    if (
      this.isScreensaverActive ||
      !this.screensaverElement ||
      !this.screensaverVideo
    )
      return;

    console.log("Inactivity Monitor: Activating screensaver");
    this.isScreensaverActive = true;
    this.screensaverElement.classList.add("active");
    this.screensaverElement.setAttribute("aria-hidden", "false");

    // Ensure video loops
    this.screensaverVideo.loop = true;
    this.screensaverVideo.currentTime = 0;
    this.screensaverVideo.play().catch((err) => {
      console.error(
        "Inactivity Monitor: Failed to play screensaver video:",
        err
      );
    });
    console.log("Inactivity Monitor: Screensaver activated successfully");
  },

  hideScreensaver(skipPoliceIntro = false) {
    if (!this.isScreensaverActive) return;

    console.log(
      "Inactivity Monitor: Hiding screensaver" +
        (skipPoliceIntro ? ", going to home" : ", showing police intro")
    );
    this.isScreensaverActive = false;

    if (this.screensaverElement) {
      this.screensaverElement.classList.remove("active");
      this.screensaverElement.setAttribute("aria-hidden", "true");
    }

    if (this.screensaverVideo) {
      this.screensaverVideo.pause();
      this.screensaverVideo.currentTime = 0;
    }

    // Show police intro when screensaver is dismissed by user (not timeout)
    if (!skipPoliceIntro) {
      this.showPoliceIntro();
    }

    // Reset activity timer
    this.lastActivity = Date.now();
  },

  createPoliceIntroOverlay() {
    // Create police intro overlay element
    const overlay = document.createElement("div");
    overlay.id = "police-intro-overlay";
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      background: #000;
      cursor: pointer;
      touch-action: manipulation;
    `;
    overlay.innerHTML = `
      <img 
        src="police_intro.png" 
        alt="Police Introduction" 
        style="width: 100%; height: 100%; object-fit: cover; pointer-events: none;"
      />
    `;
    document.body.appendChild(overlay);
    this.policeIntroElement = overlay;

    // Handle police intro dismissal - TAP ONLY (no hover)
    let touchStartTime = 0;
    let touchStartPos = { x: 0, y: 0 };
    const TOUCH_THRESHOLD = 10; // pixels movement allowed
    const TAP_THRESHOLD = 300; // milliseconds for a valid tap

    const handleTouchStart = (e) => {
      if (this.isOnPoliceIntro) {
        touchStartTime = Date.now();
        const touch = e.touches ? e.touches[0] : e;
        touchStartPos = { x: touch.clientX, y: touch.clientY };
      }
    };

    const handleTouchEnd = (e) => {
      if (!this.isOnPoliceIntro) return;

      const touchEndTime = Date.now();
      const touch = e.changedTouches ? e.changedTouches[0] : e;
      const touchEndPos = { x: touch.clientX, y: touch.clientY };

      // Calculate movement
      const deltaX = Math.abs(touchEndPos.x - touchStartPos.x);
      const deltaY = Math.abs(touchEndPos.y - touchStartPos.y);
      const duration = touchEndTime - touchStartTime;

      // Only accept as tap if: quick duration, minimal movement
      if (
        duration < TAP_THRESHOLD &&
        deltaX < TOUCH_THRESHOLD &&
        deltaY < TOUCH_THRESHOLD
      ) {
        e.preventDefault();
        e.stopPropagation();
        console.log(
          "Inactivity Monitor: Police intro tapped (valid), going to home"
        );
        this.hidePoliceIntro();
        this.returnToHome();
      } else {
        console.log(
          "Inactivity Monitor: Invalid tap detected (duration:",
          duration,
          "ms, movement:",
          deltaX,
          deltaY,
          "px) - ignoring (ghost/double tap prevention)"
        );
      }
    };

    // Touch events
    overlay.addEventListener("touchstart", handleTouchStart, {
      capture: true,
      passive: true,
    });
    overlay.addEventListener("touchend", handleTouchEnd, { capture: true });

    // Mouse events (for desktop testing)
    overlay.addEventListener("mousedown", handleTouchStart, { capture: true });
    overlay.addEventListener("mouseup", handleTouchEnd, { capture: true });

    // Block hover/mousemove from triggering anything
    overlay.addEventListener(
      "mousemove",
      (e) => {
        if (this.isOnPoliceIntro) {
          e.stopPropagation();
          // Don't dismiss on hover
        }
      },
      { capture: true, passive: true }
    );

    console.log(
      "Inactivity Monitor: Police intro overlay created with tap-only detection"
    );
  },

  showPoliceIntro() {
    if (this.isOnPoliceIntro || !this.policeIntroElement) return;

    console.log("Inactivity Monitor: Showing police intro overlay");
    this.isOnPoliceIntro = true;
    this.policeIntroElement.style.display = "block";

    // Reset activity and start timer for Stage 3 (police intro → screensaver after 5s)
    this.lastActivity = Date.now();

    // Check every 2 seconds if we need to transition to screensaver
    const policeIntroTimer = setInterval(() => {
      if (!this.isOnPoliceIntro) {
        clearInterval(policeIntroTimer);
        return;
      }

      const now = Date.now();
      const idle = now - this.lastActivity;

      // Stage 3: If on police intro for 5 seconds, show screensaver
      if (idle >= this.policeIntroTimeout) {
        console.log(
          "Inactivity Monitor: Police intro timeout after 5s, showing screensaver"
        );
        clearInterval(policeIntroTimer);
        this.hidePoliceIntro();
        this.showScreensaver();
      }
    }, 2000);
  },

  hidePoliceIntro() {
    if (!this.isOnPoliceIntro) return;

    console.log("Inactivity Monitor: Hiding police intro overlay");
    this.isOnPoliceIntro = false;
    if (this.policeIntroElement) {
      this.policeIntroElement.style.display = "none";
    }
  },
};

// Initialize inactivity monitor when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    App.inactivityMonitor.init();
  });
} else {
  App.inactivityMonitor.init();
}

// ===== Offline Handling =====
let offlineInterval = null;

function showOfflineBanner() {
  let banner = document.getElementById("offline-banner");
  if (!banner) {
    banner = document.createElement("div");
    banner.id = "offline-banner";
    banner.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(211, 47, 47, 0.85);
      color: white;
      padding: 10px 24px;
      border-radius: 50px;
      z-index: 10000;
      font-weight: 600;
      font-family: sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      backdrop-filter: blur(4px);
      pointer-events: none;
    `;
    banner.innerHTML = `
      <span style="font-size: 20px;">⚠️</span>
      <span>No Internet Connection - Some features may be unavailable</span>
    `;
    document.body.appendChild(banner);
  }
  banner.style.display = "flex";

  // Hide after 5 seconds
  setTimeout(() => {
    if (banner && !navigator.onLine) {
      banner.style.display = "none";
    }
  }, 5000);
}

window.addEventListener("offline", () => {
  showOfflineBanner(); // Show immediately

  // Repeat every 20 seconds
  if (offlineInterval) clearInterval(offlineInterval);
  offlineInterval = setInterval(() => {
    if (!navigator.onLine) showOfflineBanner();
  }, 20000);

  // Disable submit buttons
  document
    .querySelectorAll('button[type="submit"], .submit-btn')
    .forEach((btn) => {
      btn.disabled = true;
      btn.dataset.originalText = btn.innerText;
      btn.innerText = "Offline";
    });
});

window.addEventListener("online", () => {
  if (offlineInterval) {
    clearInterval(offlineInterval);
    offlineInterval = null;
  }

  const banner = document.getElementById("offline-banner");
  if (banner) banner.style.display = "none";

  // Re-enable submit buttons
  document
    .querySelectorAll('button[type="submit"], .submit-btn')
    .forEach((btn) => {
      btn.disabled = false;
      if (btn.dataset.originalText) {
        btn.innerText = btn.dataset.originalText;
      }
    });
});
