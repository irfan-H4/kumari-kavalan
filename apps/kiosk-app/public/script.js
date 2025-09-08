    
      // SPA Router + Controllers
      const App = {
        current: "view-home",
        initialized: new Set(),
        lang: "english",
        i18n: {
          english: {
            homeTitle: "PLEASE SELECT THE LANGUAGE",
            translator: "translator",
            back: "← Back",
            dashboard: "Dashboard",
            statusWelcome: "Welcome! Please select a service",
            svcMissing: "Missing Complaints",
            svcTalk: "One Time Talk",
            svcCivilian: "Good Civilian",
            svcTourism: "Tourism Guide",
            svcKumari: "Kumari Police",
            missingTitle: "Complaint Form",
            username: "UserName:",
            mobile: "Mobile no:",
            address: "Address:",
            missingObject: "Missing object:",
            details: "Details:",
            send: "Send",
            talkTitle: "One Time Talk",
            uploadPicture: "Upload picture:",
            outgoing: "Outgoing number:",
            requestCall: "request call",
            civilianTitle: "Good Civilian",
            crimeName: "Crime name:",
            crimeExplain: "Explain the crime committed by person:",
            submit: "submit",
            tourismTitle: "Tourism Guide",
            tourismInfo:
              "Welcome to Kanyakumari Tourist Guide - Explore the beautiful attractions",
            kumariTitle: "About Kumari Police",
            translatorTitle: "Translator",
            speak: "Speak",
            speakStop: "Stop",
            trPlaceholder: "transcribing audio into text...",
            trReady: "Ready to listen",
            trListening: "Listening... Speak now",
            errMissingObject: "Please select a missing object",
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
          },
          tamil: {
            homeTitle: "மொழியைத் தேர்ந்தெடுக்கவும்",
            translator: "மொழிபெயர்ப்பாளர்",
            back: "← பின் செல்ல",
            dashboard: "டாஷ்போர்டு",
            statusWelcome: "வரவேற்பு! சேவையைத் தேர்ந்தெடுக்கவும்",
            svcMissing: "காணாமல் போன புகார்",
            svcTalk: "ஒருமுறை பேச்சு",
            svcCivilian: "நல்ல குடிமகன்",
            svcTourism: "சுற்றுலா வழிகாட்டி",
            svcKumari: "குமரி போலீஸ்",
            missingTitle: "புகார் படிவம்",
            username: "பயனர் பெயர்:",
            mobile: "மொபைல் எண்:",
            address: "முகவரி:",
            missingObject: "காணாமல் போன பொருள்:",
            details: "விவரங்கள்:",
            send: "அனுப்பு",
            talkTitle: "ஒருமுறை பேச்சு",
            uploadPicture: "படத்தை பதிவேற்றவும்:",
            outgoing: "அழைப்பு எண்:",
            requestCall: "அழைப்பு கோரிக்கை",
            civilianTitle: "நல்ல குடிமகன்",
            crimeName: "குற்றத்தின் பெயர்:",
            crimeExplain: "நபர் செய்த குற்றத்தை விளக்கவும்:",
            submit: "சமர்ப்பிக்க",
            tourismTitle: "சுற்றுலா வழிகாட்டி",
            tourismInfo:
              "கன்னியாகுமரி சுற்றுலா வழிகாட்டிக்கு வரவேற்கிறோம் - அழகான இடங்களை ஆராயுங்கள்",
            kumariTitle: "குமரி போலீஸ் பற்றி",
            translatorTitle: "மொழிபெயர்ப்பாளர்",
            speak: "பேசவும்",
            speakStop: "நிறுத்து",
            trPlaceholder: "ஒலியை உரையாக மாற்றுகிறது...",
            trReady: "கேட்கத் தயாராக உள்ளது",
            trListening: "கேட்கிறது... இப்போது பேசுங்கள்",
            errMissingObject: "காணாமல் போன பொருளைத் தேர்ந்தெடுக்கவும்",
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
          },
          malayalam: {
            homeTitle: "ദയവായി ഭാഷ തിരഞ്ഞെടുക്കുക",
            translator: "പരിഭാഷകൻ",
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
            address: "വിലാസം:",
            missingObject: "കാണാതായ വസ്തു:",
            details: "വിശദാംശങ്ങൾ:",
            send: "അയയ്ക്കുക",
            talkTitle: "ഒന്നുതവണ സംസാരിക്കുക",
            uploadPicture: "ചിത്രം അപ്ലോഡ് ചെയ്യുക:",
            outgoing: "ഔട്ട്ഗോയിംഗ് നമ്പർ:",
            requestCall: "കോൾ അഭ്യർത്ഥിക്കുക",
            civilianTitle: "നല്ല പൗരൻ",
            crimeName: "കുറ്റത്തിന്റെ പേര്:",
            crimeExplain: "വ്യക്തി ചെയ്ത കുറ്റം വിശദീകരിക്കുക:",
            submit: "സമർപ്പിക്കുക",
            tourismTitle: "ടൂറിസം ഗൈഡ്",
            tourismInfo:
              "കന്ന്യാകുമാരി ടൂറിസ്റ്റ് ഗൈഡിലേക്ക് സ്വാഗതം - മനോഹരമായ ആകർഷണങ്ങൾ അന്വേഷിക്കുക",
            kumariTitle: "കുമാരി പോലീസ് കുറിച്ച്",
            translatorTitle: "പരിഭാഷകൻ",
            speak: "സംസാരിക്കുക",
            speakStop: "നിർത്തുക",
            trPlaceholder: "ഓഡിയോയെ ടെക്സ്റ്റാക്കി മാറ്റുന്നു...",
            trReady: "കേൾക്കാൻ തയ്യാറാണ്",
            trListening: "കേൾക്കുന്നു... ഇപ്പോൾ സംസാരിക്കുക",
            errMissingObject: "ദയവായി കാണാതായ വസ്തു തിരഞ്ഞെടുക്കുക",
            phName: "താങ്കളുടെ പേര് നൽകുക",
            phMobile: "10 അക്ക മൊബൈൽ നമ്പർ നൽകുക",
            phAddress: "നിങ്ങളുടെ വിലാസം നൽകുക",
            phOutgoing: "10 അക്ക ഔട്ട്ഗോയിംഗ് നമ്പർ നൽകുക",
            phMissingDetails: "കാണാതായ വസ്തുവിന്റെ വിശദാംശങ്ങൾ നൽകുക...",
            // Tourism and Places
            home: "ഹോം",
            scanQr: "ഈ QR സ്‌കാൻ ചെയ്യുക",
            openInMaps: "ഗൂഗിൾ മാപ്സിൽ തുറക്കുക",
            from: "മുതൽ",
            to: "വരെ",
            distance: "ദൂരം",
            speciality: "വിശേഷത",
            openTime: "തുറക്കുന്ന സമയം",
            closeTime: "അടയ്ക്കുന്ന സമയം",
            place1Title: "വിവേകാനന്ദ ശിലാസ്മാരകം",
            place2Title: "തിരുവള്ളുവർ പ്രതിമ",
            place3Title: "കന്യാകുമാരി ബീച്ച്",
            place4Title: "കന്യാകുമാരി അമ്മൻ ക്ഷേത്രം",
            place5Title: "ഗാന്ധി സ്മാരകം",
            place6Title: "സൂര്യാസ്തമയ പോയിന്റ്",
          },
          kannada: {
            homeTitle: "ದಯವಿಟ್ಟು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            translator: "ಅನುವಾದಕ",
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
            address: "ವಿಳಾಸ:",
            missingObject: "ಕಾಣೆಯಾದ ವಸ್ತು:",
            details: "ವಿವರಗಳು:",
            send: "ಕಳುಹಿಸಿ",
            talkTitle: "ಒಮ್ಮೆ ಮಾತನಾಡಿ",
            uploadPicture: "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ:",
            outgoing: "ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆ:",
            requestCall: "ಕರೆಗೆ ವಿನಂತಿ",
            civilianTitle: "ಉತ್ತಮ ನಾಗರಿಕ",
            crimeName: "ಅಪರಾಧದ ಹೆಸರು:",
            crimeExplain: "ವ್ಯಕ್ತಿ ಮಾಡಿದ ಅಪರಾಧವನ್ನು ವಿವರಿಸಿ:",
            submit: "ಸಲ್ಲಿಸು",
            tourismTitle: "ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
            tourismInfo:
              "ಕನ್ಯಾಕುಮಾರಿ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಸುಸ್ವಾಗತ - ಸುಂದರ ಆಕರ್ಷಣೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
            kumariTitle: "ಕುಮಾರಿ ಪೋಲೀಸ್ ಬಗ್ಗೆ",
            translatorTitle: "ಅನುವಾದಕ",
            speak: "ಮಾತನಾಡಿ",
            speakStop: "ನಿಲ್ಲಿಸಿ",
            trPlaceholder: "ಶಬ್ದವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗುತ್ತಿದೆ...",
            trReady: "ಕೆಳಲು ಸಿದ್ಧವಾಗಿದೆ",
            trListening: "ಕೆಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ",
            errMissingObject: "ದಯವಿಟ್ಟು ಕಾಣೆಯಾದ ವಸ್ತುವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            phName: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
            phMobile: "10 ಅಂಕೆಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
            phAddress: "ನಿಮ್ಮ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
            phOutgoing: "10 ಅಂಕೆಯ ಔಟ್‌ಗೋಯಿಂಗ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
            phMissingDetails: "ಕಾಣೆಯಾದ ವಸ್ತುವಿನ ವಿವರಗಳನ್ನು ನೀಡಿ...",
            // Tourism and Places
            home: "ಮುಖಪುಟ",
            scanQr: "ಈ QR ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
            openInMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ನಲ್ಲಿ ತೆರೆಯಿರಿ",
            from: "ಇಂದ",
            to: "ತನಕ",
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
          },
          telugu: {
            homeTitle: "దయచేసి భాషను ఎంచుకోండి",
            translator: "అనువాదకుడు",
            back: "← వెనుకకు",
            dashboard: "డాష్‌బోర్డ్",
            statusWelcome: "స్వాగతం! దయచేసి సేవను ఎంచుకోండి",
            svcMissing: "కోల్పోయిన ఫిర్యాదులు",
            svcTalk: "ఒకసారి మాట్లాడండి",
            svcCivilian: "మంచి పౌరుడు",
            svcTourism: "పర్యాటక మార్గదర్శి",
            svcKumari: "కుమారి పోలీస్",
            missingTitle: "ఫిర్యాదు పత్రం",
            username: "వాడుకరి పేరు:",
            mobile: "మొబైల్ నంబర్:",
            address: "చిరునామా:",
            missingObject: "కోల్పోయిన వస్తువు:",
            details: "వివరాలు:",
            send: "పంపండి",
            talkTitle: "ఒకసారి మాట్లాడండి",
            uploadPicture: "చిత్రాన్ని అప్లోడ్ చేయండి:",
            outgoing: "అవుట్‌గోయింగ్ నంబర్:",
            requestCall: "కాల్ అభ్యర్థన",
            civilianTitle: "మంచి పౌరుడు",
            crimeName: "నేరం పేరు:",
            crimeExplain: "వ్యక్తి చేసిన నేరాన్ని వివరించండి:",
            submit: "సమర్పించండి",
            tourismTitle: "పర్యాటక మార్గదర్శి",
            tourismInfo:
              "కన్యాకుమారి పర్యాటక గైడ్‌కు స్వాగతం - అందమైన ఆకర్షణలను అన్వేషించండి",
            kumariTitle: "కుమారి పోలీస్ గురించి",
            translatorTitle: "అనువాదకుడు",
            speak: "మాట్లాడండి",
            speakStop: "ఆపండి",
            trPlaceholder: "ఆడియోను వచనంగా మారుస్తోంది...",
            trReady: "వినడానికి సిద్ధంగా ఉంది",
            trListening: "వింటోంది... ఇప్పుడు మాట్లాడండి",
            errMissingObject: "దయచేసి కోల్పోయిన వస్తువును ఎంచుకోండి",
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
            place2Title: "తిరువళ్లువర్ విగ్రహం",
            place3Title: "కన్యాకుమారి బీచ్",
            place4Title: "కన్యాకుమారి అమ్మన్ దేవాలయం",
            place5Title: "గాంధీ స్మారకం",
            place6Title: "సూర్యాస్తమయ పాయింట్",
          },
          hindi: {
            homeTitle: "कृपया भाषा चुनें",
            translator: "अनुवादक",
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
            address: "पता:",
            missingObject: "लापता वस्तु:",
            details: "विवरण:",
            send: "भेजें",
            talkTitle: "वन टाइम टॉक",
            uploadPicture: "तस्वीर अपलोड करें:",
            outgoing: "आउटगोइंग नंबर:",
            requestCall: "कॉल का अनुरोध",
            civilianTitle: "अच्छा नागरिक",
            crimeName: "अपराध का नाम:",
            crimeExplain: "व्यक्ति द्वारा किए गए अपराध को समझाएं:",
            submit: "जमा करें",
            tourismTitle: "पर्यटन मार्गदर्शक",
            tourismInfo:
              "कन्याकुमारी पर्यटन गाइड में आपका स्वागत है - सुंदर आकर्षणों का अन्वेषण करें",
            kumariTitle: "कुमारी पुलिस के बारे में",
            translatorTitle: "अनुवादक",
            speak: "बोलें",
            speakStop: "रुकें",
            trPlaceholder: "ऑडियो को टेक्स्ट में बदला जा रहा है...",
            trReady: "सुनने के लिए तैयार",
            trListening: "सुन रहा है... अब बोलें",
            errMissingObject: "कृपया लापता वस्तु चुनें",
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
          },
        },
        t(key) {
          return (this.i18n[this.lang] || this.i18n.english)[key] || "";
        },
        applyLanguage() {
          const text = (id, k) => {
            const el = document.getElementById(id);
            if (el) el.textContent = this.t(k);
          };
          // Home should always be in default English
          const homeTitle = document.getElementById("home-title");
          if (homeTitle)
            homeTitle.textContent =
              (this.i18n.english || {}).homeTitle ||
              "PLEASE SELECT THE LANGUAGE";
          const homeTransBtn = document.getElementById("home-translator-btn");
          if (homeTransBtn)
            homeTransBtn.textContent =
              (this.i18n.english || {}).translator || "translator";
          text("en-title", "dashboard");
          text("svc-missing-text", "svcMissing");
          text("svc-talk-text", "svcTalk");
          text("svc-civilian-text", "svcCivilian");
          text("svc-tourism-text", "svcTourism");
          text("svc-kumari-text", "svcKumari");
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
          setLbl("gc-crimeName-label", "crimeName");
          setLbl("gc-crimeExplanation-label", "crimeExplain");
          setLbl("gc-upload-label", "uploadPicture");
          const gcU = document.getElementById("gc-username");
          if (gcU) gcU.placeholder = this.t("phName");
          const gcM = document.getElementById("gc-mobile");
          if (gcM) gcM.placeholder = this.t("phMobile");
          const gcS = document.getElementById("gc-submit");
          if (gcS) gcS.textContent = this.t("submit");
          text("tourism-title", "tourismTitle");
          text("tour-info-text", "tourismInfo");
          text("kumari-page-title", "kumariTitle");
          text("translator-title", "translatorTitle");
          const trSpeak = document.getElementById("tr-speak");
          if (trSpeak)
            trSpeak.textContent =
              this.translator && this.translator.recording
                ? this.t("speakStop")
                : this.t("speak");
          const trPH = document.getElementById("tr-placeholder");
          if (trPH) trPH.textContent = this.t("trPlaceholder");
          const trStatus = document.getElementById("tr-status");
          if (trStatus) trStatus.textContent = this.t("trReady");

          // ===== Tourism + Tourist Places i18n =====
          // Normalize all back buttons
          document
            .querySelectorAll(".back-btn")
            .forEach((b) => (b.textContent = this.t("back")));

          // View: Tourism top controls (Back, Home)
          const vtTop = document.querySelector("#view-tourism .top-controls");
          if (vtTop) {
            const btns = vtTop.querySelectorAll("button");
            if (btns[0]) btns[0].textContent = this.t("back");
            if (btns[1]) btns[1].textContent = this.t("home");
          }
          // Translate gallery overlay captions
          document
            .querySelectorAll("#view-tourism [data-i18n]")
            .forEach((el) => {
              const k = el.getAttribute("data-i18n");
              if (k) el.textContent = this.t(k);
            });

          // Tourist places: titles, buttons, QR labels
          for (let i = 1; i <= 6; i++) {
            const sec = document.getElementById(`tourist-place-${i}`);
            if (!sec) continue;
            const k = `place${i}Title`;
            const headerTitle = sec.querySelector(".header .title");
            if (headerTitle)
              headerTitle.textContent = this.t(k) || headerTitle.textContent;
            const rightTitle = sec.querySelector(".place-right .place-title");
            if (rightTitle) rightTitle.textContent = this.t(k);
            const top = sec.querySelector(".top-controls");
            if (top) {
              const btns = top.querySelectorAll("button");
              if (btns[0]) btns[0].textContent = this.t("back");
              if (btns[1]) btns[1].textContent = this.t("home");
            }
            const qrStrong = sec.querySelector(".qr-box strong");
            if (qrStrong) qrStrong.textContent = this.t("scanQr");
            const qrLink = sec.querySelector(".qr-box a");
            if (qrLink) qrLink.textContent = this.t("openInMaps");
            // Translate any data-i18n inside section
            sec.querySelectorAll("[data-i18n]").forEach((el) => {
              const k2 = el.getAttribute("data-i18n");
              if (k2) el.textContent = this.t(k2);
            });
          }
        },
        show(viewId, { push = true } = {}) {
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
          // Lazy init controllers
          if (!this.initialized.has(viewId)) {
            this.controllers[viewId]?.init?.();
            this.initialized.add(viewId);
          }
        },
        actions: {
          selectLanguage(lang) {
            console.log("Language selected:", lang);
            App.lang = lang;
            App.applyLanguage();
            App.controllers["view-english"]?.welcome?.();
            App.show("view-english");
          },
          openTranslator() {
            App.show("view-translator");
          },
          backToHome() {
            App.lang = "english";
            App.applyLanguage();
            App.show("view-home");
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
            };
            const id = map[name] || "view-english";
            App.show(id);
          },
        },
        controllers: {},
      };

      // ===== English Dashboard Controller =====
      App.controllers["view-english"] = {
        init() {
          console.log("English Dashboard loaded");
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
        if ("webkitSpeechRecognition" in window)
          rec = new webkitSpeechRecognition();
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

      // ===== Missing Complaints Controller =====
      App.missing = {
        rec: null,
        recording: false,
        currentField: null,
        activeBtn: null,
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
        selectObject(evt, type) {
          const container = document.getElementById("mc-objects");
          container
            .querySelectorAll(".object-btn")
            .forEach((b) => b.classList.remove("selected"));
          evt.currentTarget.classList.add("selected");
          document.getElementById("mc-missingObject").value = type;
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
          if (!document.getElementById("mc-missingObject").value) {
            const msg = App.t("errMissingObject");
            const err = document.getElementById("mc-objects-error");
            if (err) {
              err.textContent = msg;
              err.style.display = "block";
            }
            alert(msg);
            return false;
          } else {
            const err = document.getElementById("mc-objects-error");
            if (err) err.style.display = "none";
          }
          const submitBtn = document.getElementById("mc-submit");
          const container = document.querySelector(
            "#view-missing .form-container"
          );
          container.classList.add("loading");
          submitBtn.textContent = "Submitting...";
          submitBtn.disabled = true;
          const data = {
            username: document.getElementById("mc-username").value,
            mobile: document.getElementById("mc-mobile").value,
            address: document.getElementById("mc-address").value,
            missingObject: document.getElementById("mc-missingObject").value,
            details: document.getElementById("mc-details").value,
            timestamp: new Date().toISOString(),
            language: "english",
          };
          console.log("Submitting complaint:", data);
          setTimeout(() => {
            showToast(document.getElementById("mc-success"), 3000);
            document.getElementById("mc-form").reset();
            document
              .querySelectorAll("#mc-objects .object-btn")
              .forEach((b) => b.classList.remove("selected"));
            document.getElementById("mc-missingObject").value = "";
            container.classList.remove("loading");
            submitBtn.textContent = "Send";
            submitBtn.disabled = false;
          }, 2000);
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
        submit(e) {
          e.preventDefault();
          const form = document.getElementById("ot-form");
          if (!form.checkValidity()) {
            form.reportValidity();
            return false;
          }
          const btn = document.getElementById("ot-submit");
          const container = document.querySelector(
            "#view-talk .form-container"
          );
          container.classList.add("loading");
          btn.textContent = "Processing request...";
          btn.disabled = true;
          const data = {
            username: document.getElementById("ot-username").value,
            mobile: document.getElementById("ot-mobile").value,
            address: document.getElementById("ot-address").value,
            outgoingNumber: document.getElementById("ot-outgoing").value,
            uploadedFile: this.file ? this.file.name : null,
            timestamp: new Date().toISOString(),
            language: "english",
            requestType: "one-time-talk",
          };
          console.log("Submitting talk request:", data);
          setTimeout(() => {
            showToast(document.getElementById("ot-success"), 4000);
            document.getElementById("ot-form").reset();
            this.file = null;
            document.getElementById("ot-fileName").textContent = "";
            document.getElementById("ot-preview").style.display = "none";
            document.getElementById("ot-uploadText").textContent =
              "click here to upload";
            container.classList.remove("loading");
            btn.textContent = "request call";
            btn.disabled = false;
          }, 2000);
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
        handleFile(e) {
          const file = e.target.files?.[0];
          if (!file) return;
          this.file = file;
          document.getElementById(
            "gc-fileName"
          ).textContent = `Uploaded: ${file.name}`;
          if (file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
              const img = document.getElementById("gc-preview");
              img.src = ev.target.result;
              img.style.display = "block";
            };
            reader.readAsDataURL(file);
          }
          const txt = document.getElementById("gc-uploadText");
          if (txt)
            txt.innerHTML =
              "File uploaded successfully<br><small>Click to upload a different file</small>";
        },
        submit(e) {
          e.preventDefault();
          const form = document.getElementById("gc-form");
          if (!form.checkValidity()) {
            form.reportValidity();
            return false;
          }
          const btn = document.getElementById("gc-submit");
          const container = document.querySelector(
            "#view-civilian .form-container"
          );
          container.classList.add("loading");
          btn.textContent = "submitting report...";
          btn.disabled = true;
          const data = {
            username: document.getElementById("gc-username").value,
            mobile: document.getElementById("gc-mobile").value,
            crimeName: document.getElementById("gc-crimeName").value,
            crimeExplanation: document.getElementById("gc-crimeExplanation")
              .value,
            uploadedFile: this.file ? this.file.name : null,
            timestamp: new Date().toISOString(),
            language: "english",
            reportType: "good-civilian",
            submittedBy: "MOHAMED-MAHSHOQ",
          };
          console.log("Submitting civilian report:", data);
          setTimeout(() => {
            showToast(document.getElementById("gc-success"), 5000);
            document.getElementById("gc-form").reset();
            this.file = null;
            document.getElementById("gc-fileName").textContent = "";
            document.getElementById("gc-preview").style.display = "none";
            document.getElementById("gc-uploadText").innerHTML =
              "click here to upload<br><small>upload any photo of suspect or related evidence or screenshot</small>";
            container.classList.remove("loading");
            btn.textContent = "submit";
            btn.disabled = false;
          }, 2500);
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
          console.log("About Kumari Police page loaded");
          const title = document.getElementById("kumari-title");
          const info = document.getElementById("kumari-profile-info");
          if (title && info) {
            title.onclick = () => info.scrollTo({ top: 0, behavior: "smooth" });
            info.addEventListener("scroll", function () {
              const pct = Math.round(
                (this.scrollTop / (this.scrollHeight - this.clientHeight)) * 100
              );
              if (pct % 20 === 0)
                console.log("Profile info scrolled:", pct + "%");
            });
          }
        },
      };

      // ===== Translator Controller =====
      App.translator = {
        rec: null,
        recording: false,
        init() {
          this.rec = makeSpeechRecognition("en-US", true, true);
          const status = (msg) =>
            (document.getElementById("tr-status").textContent = msg);
          const display = (finalText, interimText) => {
            const el = document.getElementById("tr-text");
            const full =
              finalText +
              (interimText
                ? '<span style="color:var(--text2);">' + interimText + "</span>"
                : "");
            el.innerHTML = full.trim()
              ? full
              : `<div class="placeholder-text">${App.t("trPlaceholder")}</div>`;
            el.scrollTop = el.scrollHeight;
          };
          if (this.rec) {
            this.rec.onresult = (event) => {
              let finalT = "",
                interimT = "";
              for (let i = event.resultIndex; i < event.results.length; i++) {
                const t = event.results[i][0].transcript;
                if (event.results[i].isFinal) finalT += t;
                else interimT += t;
              }
              display(finalT, interimT);
            };
            this.rec.onstart = () => status(App.t("trListening"));
            this.rec.onend = () => {
              if (this.recording) this.stop();
            };
            this.rec.onerror = (e) => {
              console.error("Speech error:", e.error);
              status("Error: " + e.error);
              this.stop();
            };
          } else {
            status("Speech recognition not supported in this browser");
          }
        },
        toggle() {
          this.recording ? this.stop() : this.start();
        },
        start() {
          if (!this.rec) {
            alert("Speech recognition not available");
            return;
          }
          this.recording = true;
          document.getElementById("tr-speak").textContent = App.t("speakStop");
          document.getElementById("tr-speak").classList.add("recording");
          document.getElementById("tr-mic").classList.add("recording");
          const text = document.getElementById("tr-text");
          text.innerHTML = `<div class=\"placeholder-text\">${App.t(
            "trPlaceholder"
          )}</div>`;
          try {
            this.rec.start();
            document.getElementById("tr-status").textContent =
              App.t("trListening");
          } catch (_) {}
        },
        stop() {
          this.recording = false;
          document.getElementById("tr-speak").textContent = App.t("speak");
          document.getElementById("tr-speak").classList.remove("recording");
          document.getElementById("tr-mic").classList.remove("recording");
          if (this.rec) this.rec.stop();
          document.getElementById("tr-status").textContent = App.t("trReady");
        },
      };
      App.controllers["view-translator"] = {
        init: () => App.translator.init(),
      };

      // Global guards
      document.addEventListener("click", function (e) {
        if (e.target.tagName === "A") e.preventDefault();
      });
      document.addEventListener("submit", function (e) {
        /* all handled in controllers */
      });

      // Browser history integration for SPA
      window.addEventListener("popstate", (e) => {
        const viewId =
          (e.state && e.state.viewId) ||
          (location.hash ? location.hash.slice(1) : "view-home");
        if (viewId === "view-home") {
          App.lang = "english";
          App.applyLanguage();
        }
        if (document.getElementById(viewId)) {
          App.show(viewId, { push: false });
        } else {
          App.show("view-home", { push: false });
        }
      });

      // Initial log and initial route
      console.log("Police Kiosk SPA loaded");
      App.applyLanguage();
      const initialView = location.hash ? location.hash.slice(1) : "view-home";
      if (initialView === "view-home") {
        App.lang = "english";
        App.applyLanguage();
      }
      // Replace initial state to enable proper back behavior from first navigation
      history.replaceState({ viewId: initialView }, "", `#${initialView}`);
      App.show(initialView, { push: false });

      const firebaseConfig = {
    apiKey: "AIzaSyDqOXyXTZEXeNXgXV2S3vHqelwnKrF14Sg",
    authDomain: "missingcompliantform.firebaseapp.com",
    databaseURL: "https://missingcompliantform-default-rtdb.firebaseio.com",
    projectId: "missingcompliantform",
    storageBucket: "missingcompliantform.firebasestorage.app",
    messagingSenderId: "44080398089",
    appId: "1:44080398089:web:f6a8e0a737ca9546729dd8",
    measurementId: "G-8ZT1E0VKD5"
  };
  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
  // Reference to the database
  const database = firebase.database();
  const ref = database.ref("complaints");
  // Get the form element
  const form = document.getElementById("mc-form");
  // Handle form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("mc-username").value;
    const mobile = document.getElementById("mc-mobile").value;
    const address = document.getElementById("mc-address").value;
    const missingObject = document.getElementById("mc-missingObject").value;
    const details = document.getElementById("mc-details").value;
    // Push data to Firebase
    ref.push({
      username: username,
      mobile: mobile,
      address: address,
      missingObject: missingObject,
      details: details,
    });
    alert("Complaint submitted successfully!");
    // Reset the form after submission
    form.reset();
    });
   