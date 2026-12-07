/* =========================================================================
   Bharat Kaal-Chakra | AI Heritage & Cultural Time-Machine
   Safe for file:// & http:// • 23 Languages • Live Search + Offline Fallback
   ========================================================================= */

"use strict";

// Safe localStorage wrapper (prevents crashes on restricted file:// browsers)
const memoryStore = {};
function safeGet(key, fallback = "") {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch (_) {
    return memoryStore[key] ?? fallback;
  }
}
function safeSet(key, val) {
  memoryStore[key] = val;
  try {
    window.localStorage.setItem(key, val);
  } catch (_) {}
}
function safeRemove(key) {
  delete memoryStore[key];
  try {
    window.localStorage.removeItem(key);
  } catch (_) {}
}

// 1. All 22 Scheduled Indian Languages + English (23 Total)
const LANGUAGES = [
  { code: "en", name: "English", native: "English", dir: "ltr", wiki: "en" },
  { code: "hi", name: "Hindi", native: "हिन्दी", dir: "ltr", wiki: "hi" },
  { code: "bn", name: "Bengali", native: "বাংলা", dir: "ltr", wiki: "bn" },
  { code: "te", name: "Telugu", native: "తెలుగు", dir: "ltr", wiki: "te" },
  { code: "mr", name: "Marathi", native: "मराठी", dir: "ltr", wiki: "mr" },
  { code: "ta", name: "Tamil", native: "தமிழ்", dir: "ltr", wiki: "ta" },
  { code: "ur", name: "Urdu", native: "اردو", dir: "rtl", wiki: "ur" },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી", dir: "ltr", wiki: "gu" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ", dir: "ltr", wiki: "kn" },
  { code: "or", name: "Odia", native: "ଓଡ଼ିଆ", dir: "ltr", wiki: "or" },
  { code: "ml", name: "Malayalam", native: "മലയാളം", dir: "ltr", wiki: "ml" },
  { code: "pa", name: "Punjabi", native: "ਪੰਜਾਬੀ", dir: "ltr", wiki: "pa" },
  { code: "as", name: "Assamese", native: "অসমীয়া", dir: "ltr", wiki: "as" },
  { code: "mai", name: "Maithili", native: "मैथिली", dir: "ltr", wiki: "mai" },
  { code: "sat", name: "Santali", native: "ᱥᱟᱱᱛᱟᱲᱤ", dir: "ltr", wiki: "sat" },
  { code: "ks", name: "Kashmiri", native: "कॉशुर / کٲشُر", dir: "rtl", wiki: "ks" },
  { code: "ne", name: "Nepali", native: "नेपाली", dir: "ltr", wiki: "ne" },
  { code: "kok", name: "Konkani", native: "कोंकणी", dir: "ltr", wiki: "gom" },
  { code: "sd", name: "Sindhi", native: "سنڌي / सिन्धी", dir: "rtl", wiki: "sd" },
  { code: "doi", name: "Dogri", native: "डोगरी", dir: "ltr", wiki: "hi" },
  { code: "mni", name: "Manipuri", native: "মৈতৈলোন্", dir: "ltr", wiki: "mni" },
  { code: "brx", name: "Bodo", native: "बड़ो", dir: "ltr", wiki: "hi" },
  { code: "sa", name: "Sanskrit", native: "संस्कृतम्", dir: "ltr", wiki: "sa" }
];

// Multilingual UI Translation Dictionary (23 Languages)
const TRANSLATIONS = {
  en: {
    brandTitle: "Bharat Kaal-Chakra",
    brandSub: "AI Heritage Time-Machine",
    navExplorer: "Heritage Explorer",
    navTimeline: "Time-Machine",
    navPlanner: "Trip Planner",
    navMitra: "AI Itihas Mitra",
    liveSetup: "Live Search Mode",
    heroBadge: "5,000+ Years • 23 Indian Languages • Live Web Grounding",
    heroTitle: "Explore India's Living Heritage Through Time & AI",
    heroDesc: "Discover real-time monument timings, ASI ticket prices, interactive civilization timelines from Indus Valley to Modern India, smart trip budgets, and mysteries answered by AI Itihas Mitra.",
    ctaExplore: "Launch Heritage Explorer",
    ctaTimeline: "Enter Time-Machine",
    statUnesco: "UNESCO Heritage Sites",
    statLangs: "Indian Languages + EN",
    statTimeline: "Interactive Time-Machine",
    statSearch: "Google & Wiki Grounded",
    tagExplorer: "Module 01 • Live Search Grounding",
    explorerTitle: "Live Heritage Explorer",
    explorerSub: "Search any Indian state or monument to get history, today's opening hours, official ticket rates, ASI updates, and verified tourism links.",
    searchPlaceholder: "Search monument or state (e.g., Taj Mahal, Hampi, Konark, Rajasthan)...",
    searchBtn: "Explore Now",
    flipTitle: "Architectural Secrets (Hover or Tap Cards to Flip)",
    tagTimeline: "Module 02 • Offline Time-Machine",
    timelineTitle: "Interactive History Time-Machine",
    timelineSub: "Slide across 5,000+ years from the Indus Valley Civilization to Modern India to explore art, architecture, and turning points.",
    tagPlanner: "Module 03 • Smart Offline Calculator",
    plannerTitle: "Smart Trip Budget & Route Planner",
    plannerSub: "Choose your starting city, heritage destination, days, and comfort tier to calculate exact travel estimates and smart routes instantly.",
    lblOrigin: "Origin City",
    lblDest: "Heritage Destination",
    lblDist: "Distance (km)",
    lblDays: "Days",
    lblTravelers: "Travelers",
    lblTransport: "Transport Mode",
    lblTier: "Budget Category",
    tierBudget: "Budget",
    tierStandard: "Standard",
    tierLuxury: "Royal Luxury",
    tagMitra: "Module 04 • AI Historian & Grounded Q&A",
    mitraTitle: "AI Itihas Mitra (Your AI Historian)",
    mitraSub: "Ask about fort mysteries, ancient engineering marvels, forgotten legends, or the latest ASI archaeological discoveries.",
    chatPlaceholder: "Ask AI Itihas Mitra (e.g., Mystery of Kailasa Temple Ellora)...",
    chatSend: "Ask Historian",
    footerQuote: "\"History is not the past; it is the compass of our cultural soul.\"",
    welcomeChat: "Namaste! I am Acharya Itihas Mitra. Ask me about any Indian fort's mystery, ancient science, temple engineering, or latest ASI discoveries!"
  },
  hi: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI विरासत टाइम-मशीन",
    navExplorer: "हेरिटेज एक्सप्लोरर",
    navTimeline: "टाइम-मशीन",
    navPlanner: "यात्रा प्लानर",
    navMitra: "AI इतिहास मित्र",
    liveSetup: "लाइव सर्च मोड",
    heroBadge: "5,000+ वर्षों का इतिहास • 23 भारतीय भाषाएँ • लाइव वेब सर्च",
    heroTitle: "समय और AI के साथ भारत की जीवंत विरासत को जानें",
    heroDesc: "स्मारकों के खुलने का समय, ताज़ा टिकट दरें, सिंधु घाटी से आधुनिक भारत तक इंटरैक्टिव टाइमलाइन, स्मार्ट यात्रा बजट और AI इतिहास मित्र से ऐतिहासिक रहस्य जानें।",
    ctaExplore: "हेरिटेज एक्सप्लोरर खोलें",
    ctaTimeline: "टाइम-मशीन में जाएं",
    statUnesco: "यूनेस्को विश्व धरोहर",
    statLangs: "भारतीय भाषाएँ + EN",
    statTimeline: "इंटरैक्टिव टाइम-मशीन",
    statSearch: "लाइव वेब प्रमाणित",
    tagExplorer: "भाग 01 • लाइव वेब सर्च",
    explorerTitle: "लाइव हेरिटेज एक्सप्लोरर",
    explorerSub: "किसी भी राज्य या ऐतिहासिक स्मारक का नाम डालें और उसका इतिहास, खुलने का समय, टिकट कीमत और आधिकारिक पर्यटन लिंक देखें।",
    searchPlaceholder: "स्मारक या राज्य खोजें (जैसे: ताजमहल, हम्पी, कोणार्क, राजस्थान)...",
    searchBtn: "खोजें",
    flipTitle: "वास्तुकला के रहस्य (फ्लिप करने के लिए कार्ड पर होवर या टैप करें)",
    tagTimeline: "भाग 02 • ऑफलाइन टाइम-मशीन",
    timelineTitle: "इंटरैक्टिव इतिहास टाइमलाइन",
    timelineSub: "सिंधु घाटी सभ्यता से आधुनिक भारत तक की कला, वास्तुकला और प्रमुख घटनाओं का सफर करें।",
    tagPlanner: "भाग 03 • स्मार्ट बजट कैलकुलेटर",
    plannerTitle: "स्मार्ट यात्रा बजट और रूट प्लानर",
    plannerSub: "अपने शहर, ऐतिहासिक स्थल, दिन और बजट श्रेणी चुनें और तुरंत पूरे सफर का अनुमानित खर्च जानें।",
    lblOrigin: "शुरुआती शहर",
    lblDest: "ऐतिहासिक स्थल",
    lblDist: "दूरी (किमी)",
    lblDays: "दिनों की संख्या",
    lblTravelers: "यात्री",
    lblTransport: "यात्रा का साधन",
    lblTier: "बजट श्रेणी",
    tierBudget: "सस्ता",
    tierStandard: "मध्यम",
    tierLuxury: "रॉयल लग्जरी",
    tagMitra: "भाग 04 • AI इतिहासकार",
    mitraTitle: "AI इतिहास मित्र",
    mitraSub: "किसी भी किले के रहस्य, प्राचीन विज्ञान या ताज़ा पुरातत्व खोजों (ASI) के बारे में पूछें।",
    chatPlaceholder: "AI इतिहास मित्र से पूछें (जैसे: एलोरा कैलाश मंदिर का रहस्य)...",
    chatSend: "पूछें",
    footerQuote: "\"इतिहास केवल बीता हुआ कल नहीं, हमारी सांस्कृतिक आत्मा का दिशा-सूचक है।\"",
    welcomeChat: "नमस्ते! मैं आचार्य इतिहास मित्र हूँ। मुझसे किसी भी किले के रहस्य, मंदिर वास्तुकला या ताज़ा ASI खोजों के बारे में पूछें!"
  },
  bn: {
    brandTitle: "ভারত কাল-চক্র",
    brandSub: "AI ঐতিহ্য টাইম-মেশিন",
    navExplorer: "হেরিটেজ এক্সপ্লোরার",
    navTimeline: "টাইম-মেশিন",
    navPlanner: "ভ্রমণ প্ল্যানার",
    navMitra: "AI ইতিহাস মিত্র",
    heroTitle: "সময় এবং AI-এর মাধ্যমে ভারতের জীবন্ত ঐতিহ্য অন্বেষণ করুন",
    explorerTitle: "লাইভ হেরিটেজ এক্সপ্লোরার",
    timelineTitle: "ইন্টারেক্টিভ ইতিহাস টাইমলাইন",
    plannerTitle: "স্মার্ট ভ্রমণ বাজেট ও রুট প্ল্যানার",
    mitraTitle: "AI ইতিহাস মিত্র",
    searchBtn: "অনুসন্ধান",
    chatSend: "জিজ্ঞাসা করুন",
    welcomeChat: "নমস্কার! আমি আচার্য ইতিহাস মিত্র। ভারতের দুর্গ, মন্দির বা প্রাচীন ইতিহাসের রহস্য সম্পর্কে জিজ্ঞাসা করুন!"
  },
  te: {
    brandTitle: "భారత్ కాల-చక్ర",
    brandSub: "AI వారసత్వ టైమ్-మెషిన్",
    navExplorer: "హెరిటేజ్ ఎక్స్‌ప్లోరర్",
    navTimeline: "టైమ్-మెషిన్",
    navPlanner: "ట్రిప్ ప్లానర్",
    navMitra: "AI ఇతిహాస్ మిత్ర",
    heroTitle: "కాలం మరియు AI ద్వారా భారతదేశ సజీవ వారసత్వాన్ని అన్వేషించండి",
    explorerTitle: "లైవ్ హెరిటేజ్ ఎక్స్‌ప్లోరర్",
    timelineTitle: "ఇంటరాక్టివ్ చరిత్ర టైమ్‌లైన్",
    plannerTitle: "స్మార్ట్ ట్రిప్ బడ్జెట్ & రూట్ ప్లానర్",
    mitraTitle: "AI ఇతిహాస్ మిత్ర",
    searchBtn: "వెతకండి",
    chatSend: "అడగండి",
    welcomeChat: "నమస్కారం! నేను ఆచార్య ఇతిహాస్ మిత్రను. భారతీయ కోటలు, దేవాలయాల రహస్యాల గురించి అడగండి!"
  },
  mr: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI वारसा टाइम-मशीन",
    navExplorer: "हेरिटेज एक्सप्लोरर",
    navTimeline: "टाइम-मशीन",
    navPlanner: "ट्रिप प्लॅनर",
    navMitra: "AI इतिहास मित्र",
    heroTitle: "काळ आणि AI च्या माध्यमातून भारताचा जिवंत वारसा अनुभवा",
    explorerTitle: "लाइव्ह हेरिटेज एक्सप्लोरर",
    timelineTitle: "इंटरअ‍ॅक्टिव्ह इतिहास टाइमलाइन",
    plannerTitle: "स्मार्ट प्रवास बजेट आणि रूट प्लॅनर",
    mitraTitle: "AI इतिहास मित्र",
    searchBtn: "शोधा",
    chatSend: "विचारा",
    welcomeChat: "नमस्कार! मी आचार्य इतिहास मित्र आहे. किल्ल्यांची रहस्ये, प्राचीन स्थापत्य किंवा ASI शोधांबद्दल विचारा!"
  },
  ta: {
    brandTitle: "பாரத் கால-சக்ரா",
    brandSub: "AI பாரம்பரிய கால இயந்திரம்",
    navExplorer: "பாரம்பரிய தேடல்",
    navTimeline: "கால இயந்திரம்",
    navPlanner: "பயண திட்டமிடுபவர்",
    navMitra: "AI வரலாற்று நண்பர்",
    heroTitle: "காலம் மற்றும் AI வழியாக இந்தியாவின் வாழும் பாரம்பரியத்தை ஆராயுங்கள்",
    explorerTitle: "நேரடி பாரம்பரிய தேடல்",
    timelineTitle: "ஊடாடும் வரலாற்று காலவரிசை",
    plannerTitle: "ஸ்மார்ட் பயண பட்ஜெட் திட்டமிடுபவர்",
    mitraTitle: "AI வரலாற்று நண்பர்",
    searchBtn: "தேடு",
    chatSend: "கேளுங்கள்",
    welcomeChat: "வணக்கம்! நான் ஆச்சார்யா இதிஹாஸ் மித்ரா. கோட்டைகளின் மர்மங்கள் அல்லது கோயில் கட்டிடக்கலை பற்றி கேளுங்கள்!"
  },
  ur: {
    brandTitle: "بھارت کال چکر",
    brandSub: "AI ورثہ ٹائم مشین",
    navExplorer: "ورثہ ایکسپلورر",
    navTimeline: "ٹائم مشین",
    navPlanner: "سفر پلانر",
    navMitra: "AI تاریخ دوست",
    heroTitle: "وقت اور AI کے ذریعے ہندوستان کے زندہ ورثے کو دریافت کریں",
    explorerTitle: "لائیو ہیرٹیج ایکسپلورر",
    timelineTitle: "انٹرایکٹو تاریخ ٹائم لائن",
    plannerTitle: "اسمارٹ ٹرپ بجٹ پلانر",
    mitraTitle: "AI تاریخ دوست",
    searchBtn: "تلاش کریں",
    chatSend: "پوچھیں",
    welcomeChat: "آداب! میں آچاریہ تاریخ دوست ہوں۔ ہندوستان کے قلعوں کے راز اور تاریخی حقائق کے بارے میں پوچھیں!"
  },
  gu: {
    brandTitle: "ભારત કાળ-ચક્ર",
    brandSub: "AI વારસા ટાઈમ-મશીન",
    navExplorer: "હેરિટેજ એક્સપ્લોરર",
    navTimeline: "ટાઈમ-મશીન",
    navPlanner: "ટ્રિપ પ્લાનર",
    navMitra: "AI ઈતિહાસ મિત્ર",
    heroTitle: "સમય અને AI દ્વારા ભારતના જીવંત વારસાની સફર કરો",
    explorerTitle: "લાઈવ હેરિટેજ એક્સપ્લોરર",
    timelineTitle: "ઈન્ટરેક્ટિવ ઈતિહાસ ટાઈમલાઈન",
    plannerTitle: "સ્માર્ટ પ્રવાસ બજેટ પ્લાનર",
    mitraTitle: "AI ઈતિહાસ મિત્ર",
    searchBtn: "શોધો",
    chatSend: "પૂછો",
    welcomeChat: "નમસ્તે! હું આચાર્ય ઈતિહાસ મિત્ર છું. કિલ્લાઓના રહસ્યો અને પ્રાચીન સ્થાપત્ય વિશે પૂછો!"
  },
  kn: {
    brandTitle: "ಭಾರತ್ ಕಾಲ-ಚಕ್ರ",
    brandSub: "AI ಪರಂಪರೆ ಟೈಮ್-ಮೆಷಿನ್",
    navExplorer: "ಪರಂಪರೆ ಅನ್ವೇಷಕ",
    navTimeline: "ಟೈಮ್-ಮೆಷಿನ್",
    navPlanner: "ಪ್ರವಾಸ ಯೋಜಕ",
    navMitra: "AI ಇತಿಹಾಸ ಮಿತ್ರ",
    heroTitle: "ಕಾಲ ಮತ್ತು AI ಮೂಲಕ ಭಾರತದ ಜೀವಂತ ಪರಂಪರೆಯನ್ನು ಅನ್ವೇಷಿಸಿ",
    explorerTitle: "ಲೈವ್ ಪರಂಪರೆ ಅನ್ವೇಷಕ",
    timelineTitle: "ಇಂಟರಾಕ್ಟಿವ್ ಇತಿಹಾಸ ಟೈಮ್‌ಲೈನ್",
    plannerTitle: "ಸ್ಮಾರ್ಟ್ ಪ್ರವಾಸ ಬಜೆಟ್ ಯೋಜಕ",
    mitraTitle: "AI ಇತಿಹಾಸ ಮಿತ್ರ",
    searchBtn: "ಹುಡುಕಿ",
    chatSend: "ಕೇಳಿ",
    welcomeChat: "ನಮಸ್ಕಾರ! ನಾನು ಆಚಾರ್ಯ ಇತಿಹಾಸ ಮಿತ್ರ. ಕೋಟೆಗಳ ರಹಸ್ಯ ಮತ್ತು ಪ್ರಾಚೀನ ವಾಸ್ತುಶಿಲ್ಪದ ಬಗ್ಗೆ ಕೇಳಿ!"
  },
  or: {
    brandTitle: "ଭାରତ କାଳ-ଚକ୍ର",
    brandSub: "AI ଐତିହ୍ୟ ଟାଇମ୍-ମେସିନ୍",
    navExplorer: "ଐତିହ୍ୟ ଏକ୍ସପ୍ଲୋରର୍",
    navTimeline: "ଟାଇମ୍-ମେସିନ୍",
    navPlanner: "ଯାତ୍ରା ପ୍ଲାନର୍",
    navMitra: "AI ଇତିହାସ ମିତ୍ର",
    heroTitle: "ସମୟ ଏବଂ AI ମାଧ୍ୟମରେ ଭାରତର ଜୀବନ୍ତ ଐତିହ୍ୟ ଅନ୍ୱେଷଣ କରନ୍ତୁ",
    explorerTitle: "ଲାଇଭ୍ ଐତିହ୍ୟ ଏକ୍ସପ୍ଲୋରର୍",
    timelineTitle: "ଇଣ୍ଟରାକ୍ଟିଭ୍ ଇତିହାସ ଟାଇମଲାଇନ୍",
    plannerTitle: "ସ୍ମାର୍ଟ ଯାତ୍ରା ବଜେଟ୍ ପ୍ଲାନର୍",
    mitraTitle: "AI ଇତିହାସ ମିତ୍ର",
    searchBtn: "ଖୋଜନ୍ତୁ",
    chatSend: "ପଚାରନ୍ତୁ",
    welcomeChat: "ନମସ୍କାର! ମୁଁ ଆଚାର୍ଯ୍ୟ ଇତିହାସ ମିତ୍ର। ଭାରତର ଦୁର୍ଗ, ମନ୍ଦିର ଓ ପ୍ରାଚୀନ ରହସ୍ୟ ବିଷୟରେ ପଚାରନ୍ତୁ!"
  },
  ml: {
    brandTitle: "ഭാരത് കാല-ചക്ര",
    brandSub: "AI പൈതൃക ടൈം-മെഷീൻ",
    navExplorer: "പൈതൃക പര്യവേക്ഷണം",
    navTimeline: "ടൈം-മെഷീൻ",
    navPlanner: "യാത്രാ പ്ലാനർ",
    navMitra: "AI ഇതിഹാസ് മിത്ര",
    heroTitle: "സമയത്തിലൂടെയും AI-യിലൂടെയും ഇന്ത്യയുടെ സജീവ പൈതൃകം അറിയുക",
    explorerTitle: "ലൈവ് ഹെറിറ്റേജ് എക്സ്പ്ലോറർ",
    timelineTitle: "ഇന്ററാക്ടീവ് ചരിത്ര ടൈംലൈൻ",
    plannerTitle: "സ്മാർട്ട് യാത്രാ ബജറ്റ് പ്ലാനർ",
    mitraTitle: "AI ഇതിഹാസ് മിത്ര",
    searchBtn: "തിരയുക",
    chatSend: "ചോദിക്കുക",
    welcomeChat: "നമസ്കാരം! ഞാൻ ആചാര്യ ഇതിഹാസ് മിത്ര. കോട്ടകളുടെ രഹസ്യങ്ങളും പുരാതന വാസ്തുവിദ്യയും ചോദിക്കൂ!"
  },
  pa: {
    brandTitle: "ਭਾਰਤ ਕਾਲ-ਚੱਕਰ",
    brandSub: "AI ਵਿਰਾਸਤ ਟਾਈਮ-ਮਸ਼ੀਨ",
    navExplorer: "ਵਿਰਾਸਤ ਐਕਸਪਲੋਰਰ",
    navTimeline: "ਟਾਈਮ-ਮਸ਼ੀਨ",
    navPlanner: "ਯਾਤਰਾ ਪਲੈਨਰ",
    navMitra: "AI ਇਤਿਹਾਸ ਮਿੱਤਰ",
    heroTitle: "ਸਮੇਂ ਅਤੇ AI ਰਾਹੀਂ ਭਾਰਤ ਦੀ ਜੀਵੰਤ ਵਿਰਾਸਤ ਦੀ ਖੋਜ ਕਰੋ",
    explorerTitle: "ਲਾਈਵ ਵਿਰਾਸਤ ਐਕਸਪਲੋਰਰ",
    timelineTitle: "ਇੰਟਰਐਕਟਿਵ ਇਤਿਹਾਸ ਟਾਈਮਲਾਈਨ",
    plannerTitle: "ਸਮਾਰਟ ਯਾਤਰਾ ਬਜਟ ਪਲੈਨਰ",
    mitraTitle: "AI ਇਤਿਹਾਸ ਮਿੱਤਰ",
    searchBtn: "ਖੋਜੋ",
    chatSend: "ਪੁੱਛੋ",
    welcomeChat: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਆਚਾਰੀਆ ਇਤਿਹਾਸ ਮਿੱਤਰ ਹਾਂ। ਕਿਲ੍ਹਿਆਂ ਦੇ ਭੇਦ ਅਤੇ ਇਤਿਹਾਸ ਬਾਰੇ ਪੁੱਛੋ!"
  },
  as: {
    brandTitle: "ভাৰত কাল-চক্ৰ",
    brandSub: "AI ঐতিহ্য টাইম-মেচিন",
    heroTitle: "সময় আৰু AI ৰ জৰিয়তে ভাৰতৰ জীৱন্ত ঐতিহ্য অন্বেষণ কৰক",
    explorerTitle: "লাইভ হেৰিটেজ এক্সপ্ল'ৰাৰ",
    timelineTitle: "ইণ্টাৰেক্টিভ ইতিহাস টাইমলাইন",
    plannerTitle: "স্মাৰ্ট ভ্ৰমণ বাজেট প্লেনাৰ",
    mitraTitle: "AI ইতিহাস মিত্ৰ",
    searchBtn: "সন্ধান কৰক",
    chatSend: "সোধক",
    welcomeChat: "নমস্কাৰ! মই আচাৰ্য ইতিহাস মিত্ৰ। ভাৰতৰ ঐতিহ্য আৰু ইতিহাসৰ বিষয়ে সোধক!"
  },
  mai: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI विरासत टाइम-मशीन",
    heroTitle: "समय आ AI संग भारतक जीवंत विरासत केर अन्वेषण करू",
    explorerTitle: "लाइव हेरिटेज एक्सप्लोरर",
    timelineTitle: "इंटरैक्टिव इतिहास टाइमलाइन",
    plannerTitle: "स्मार्ट यात्रा बजट प्लानर",
    mitraTitle: "AI इतिहास मित्र",
    searchBtn: "खोजू",
    chatSend: "पुछू",
    welcomeChat: "प्रणाम! हम आचार्य इतिहास मित्र छी। भारतक प्राचीन किला आ इतिहासक रहस्य पुछू!"
  },
  sat: {
    brandTitle: "ᱵᱷᱟᱨᱚᱛ ᱠᱟᱞ-ᱪᱚᱠᱨᱚ",
    brandSub: "AI ᱱᱟᱜᱟᱢ ᱴᱟᱭᱤᱢ-ᱢᱮᱥᱤᱱ",
    heroTitle: "ᱚᱠᱛᱚ ᱟᱨ AI ᱛᱮ ᱥᱤᱧᱚᱛ ᱨᱮᱱᱟᱜ ᱡᱤᱣᱤᱫ ᱟᱹᱨᱤᱪᱟᱹᱞᱤ ᱧᱮᱞ ᱢᱮ",
    explorerTitle: "ᱞᱟᱭᱤᱵᱷ ᱦᱮᱨᱤᱴᱮᱡᱽ ᱮᱠᱥᱯᱞᱚᱨᱟᱨ",
    timelineTitle: "ᱱᱟᱜᱟᱢ ᱴᱟᱭᱤᱢᱞᱟᱭᱤᱱ",
    plannerTitle: "ᱥᱢᱟᱨᱴ ᱥᱟᱸᱜᱷᱟᱨ ᱵᱟᱡᱮᱴ ᱯᱞᱟᱱᱟᱨ",
    mitraTitle: "AI ᱱᱟᱜᱟᱢ ᱜᱟᱛᱮ",
    searchBtn: "ᱥᱮᱸᱫᱽᱨᱟ",
    chatSend: "ᱠᱩᱞᱤ ᱢᱮ"
  },
  ks: {
    brandTitle: "بھارت کال چکر",
    brandSub: "AI وراثت ٹائم مشین",
    heroTitle: "وقت تہٕ AI ذٔریعہٕ کٔریو ہندوستانٕچ زندٕ وراثت دریافت",
    explorerTitle: "لائیو ہیریٹیج ایکسپلورر",
    timelineTitle: "تاریخ ٹائم لائن",
    plannerTitle: "سمارٹ سفر بجٹ پلانر",
    mitraTitle: "AI تاریخ دوست",
    searchBtn: "ژھانڈیو",
    chatSend: "پُژھیو"
  },
  ne: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI सम्पदा टाइम-मेसिन",
    heroTitle: "समय र AI मार्फत भारतको जीवन्त सम्पदा अन्वेषण गर्नुहोस्",
    explorerTitle: "लाइभ सम्पदा एक्सप्लोरर",
    timelineTitle: "इतिहास टाइमलाइन",
    plannerTitle: "स्मार्ट यात्रा बजेट प्लानर",
    mitraTitle: "AI इतिहास मित्र",
    searchBtn: "खोज्नुहोस्",
    chatSend: "सोध्नुहोस्"
  },
  kok: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI दायज टायम-मशीन",
    heroTitle: "वेळ आनी AI च्या माध्यमांतल्यान भारताचें जिवंत दायज पळयात",
    explorerTitle: "लायव्ह हेरिटेज एक्सप्लोरर",
    timelineTitle: "इतिहास टायमलायन",
    plannerTitle: "स्मार्ट भोंवडी बजेट प्लॅनर",
    mitraTitle: "AI इतिहास मित्र",
    searchBtn: "सोदात",
    chatSend: "विचारात"
  },
  sd: {
    brandTitle: "ڀارت ڪال چڪر",
    brandSub: "AI ورثو ٽائيم مشين",
    heroTitle: "وقت ۽ AI ذريعي هندستان جي زنده ورثي جي ڳولا ڪريو",
    explorerTitle: "لائيو هيريٽيج ايڪسپلورر",
    timelineTitle: "تاريخ ٽائيم لائين",
    plannerTitle: "سمارٽ سفر بجيٽ پلانر",
    mitraTitle: "AI تاريخ دوست",
    searchBtn: "ڳوليو",
    chatSend: "پڇو"
  },
  doi: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI विरासत टाइम-मशीन",
    heroTitle: "समैं ते AI कन्नै भारत दी जींदी विरासत गी जानो",
    explorerTitle: "लाइव हेरिटेज एक्सप्लोरर",
    timelineTitle: "इतिहास टाइमलाइन",
    plannerTitle: "स्मार्ट जातरा बजट प्लानर",
    mitraTitle: "AI इतिहास मित्र",
    searchBtn: "लब्भो",
    chatSend: "पुच्छो"
  },
  mni: {
    brandTitle: "ভারত কাল-চক্র",
    brandSub: "AI হেরিটেজ তাইম-মেসিন",
    heroTitle: "মতম অমসুং AI গা লোয়ননা ভারতকী হিংলিবা হেরিটেজ থিজিনবিয়ু",
    explorerTitle: "লাইভ হেরিটেজ এক্সপ্লোরার",
    timelineTitle: "ইতিহাস তাইমলাইন",
    plannerTitle: "স্মার্ট খোঙচৎ বাজেট প্লানার",
    mitraTitle: "AI ইতিহাস মিত্র",
    searchBtn: "থিবা",
    chatSend: "হংবা"
  },
  brx: {
    brandTitle: "भारत काल-चक्र",
    brandSub: "AI आरिमु टाइम-मेसिन",
    heroTitle: "सम आरो AI जों भारतनि गोथां आरिमुखौ नायगिदिं",
    explorerTitle: "लाइभ हेरिटेज एक्सप्लोरार",
    timelineTitle: "इतिहास टाइमलाइन",
    plannerTitle: "स्मार्ट दावबायनाय बाजेट प्लानार",
    mitraTitle: "AI इतिहास लोगो",
    searchBtn: "नायगिर",
    chatSend: "सों"
  },
  sa: {
    brandTitle: "भारत काल-चक्रम्",
    brandSub: "AI सांस्कृतिक-कालयन्त्रम्",
    navExplorer: "ऐतिह्य-अन्वेषकः",
    navTimeline: "कालयन्त्रम्",
    navPlanner: "यात्रा-नियोजकः",
    navMitra: "AI इतिहास-मित्रम्",
    heroTitle: "कालेन सह AI-द्वारा भारतस्य जीवन्तं सांस्कृतिकम् ऐतिह्यं पश्यन्तु",
    explorerTitle: "प्रत्यक्षः ऐतिह्य-अन्वेषकः",
    timelineTitle: "संवादात्मकः इतिहास-कालक्रमः",
    plannerTitle: "चतुरः यात्रा-व्यय-नियोजकः",
    mitraTitle: "AI इतिहास-मित्रम्",
    searchBtn: "अन्विष्यताम्",
    chatSend: "पृच्छतु",
    welcomeChat: "नमस्ते! अहम् आचार्यः इतिहास-मित्रम् अस्मि। भारतीय-दुर्गाणां मन्दिराणां वा रहस्यानि पृच्छन्तु!"
  }
};

// 2. Curated Official ASI & UNESCO Heritage Knowledge Base
const HERITAGE_DB = [
  {
    key: "taj mahal",
    name: "Taj Mahal",
    state: "Agra, Uttar Pradesh",
    era: "Mughal Era (1632–1653 CE)",
    lat: 27.1751,
    lng: 78.0421,
    timings: "30 min before Sunrise to 30 min before Sunset (Closed on Fridays)",
    ticketIndian: "₹50 (Main Mausoleum +₹200)",
    ticketForeign: "₹1,100 (Main Mausoleum +₹200)",
    highlight: "UNESCO World Heritage Site • Makrana Marble Pietra Dura inlay",
    summary: "Built by Emperor Shah Jahan in memory of Mumtaz Mahal, the Taj Mahal blends Persian, Islamic, and Indian architectural traditions with symmetrical charbagh gardens on the Yamuna riverfront.",
    officialUrl: "https://www.tajmahal.gov.in/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "🏛️", title: "Optical Illusion", front: "Minarets Lean Outward", back: "The four 40-meter minarets tilt slightly outward (~2 degrees) so they fall away from the main tomb during earthquakes." },
      { icon: "💎", title: "Color-Shifting Marble", front: "Makrana Stone Glow", back: "Translucent Makrana marble reflects pink at dawn, milky white at noon, and golden under moonlight." },
      { icon: "📐", title: "Foundation Tech", front: "Yamuna Well Pillars", back: "Built on deep brick wells reinforced with ebony/sal timber that stays eternally strong when kept moist by the Yamuna." }
    ]
  },
  {
    key: "hampi",
    name: "Group of Monuments at Hampi",
    state: "Vijayanagara, Karnataka",
    era: "Vijayanagara Empire (14th–16th Century CE)",
    lat: 15.3350,
    lng: 76.4600,
    timings: "6:00 AM – 6:00 PM Daily (Vittala Temple: 8:30 AM – 5:30 PM)",
    ticketIndian: "₹40 (Vittala Temple & Lotus Mahal)",
    ticketForeign: "₹600",
    highlight: "UNESCO Site • Musical Pillars of Vittala Temple & Stone Chariot",
    summary: "Capital of the mighty Vijayanagara Empire, Hampi is an open-air museum of Dravidian granite temples, royal pavilions, and boulder-strewn landscapes along the Tungabhadra River.",
    officialUrl: "https://karnatakatourism.org/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "🎶", title: "Acoustic Engineering", front: "56 Musical Pillars", back: "The monolithic granite pillars of Vittala Temple produce classical Sa-Re-Ga-Ma notes when tapped gently." },
      { icon: "🛞", title: "Stone Chariot", front: "Granite Marvel", back: "Featured on India's ₹50 note, its giant wheels were once able to rotate on stone axles." },
      { icon: "💧", title: "Pushkarani Grid", front: "Hydraulic Network", back: "Stepped stone aqueducts carried river water directly into royal baths and temple tanks." }
    ]
  },
  {
    key: "konark",
    name: "Konark Sun Temple",
    state: "Puri, Odisha",
    era: "Eastern Ganga Dynasty (1250 CE)",
    lat: 19.8876,
    lng: 86.0945,
    timings: "6:00 AM – 8:00 PM Daily",
    ticketIndian: "₹40",
    ticketForeign: "₹600",
    highlight: "UNESCO Site • Konark Dance Festival (Dec) & 24 Chariot Sundials",
    summary: "Built by King Narasimhadeva I, this 13th-century Kalinga masterpiece is sculpted as a colossal 24-wheeled chariot of Surya (Sun God) drawn by seven spirited horses.",
    officialUrl: "https://odishatourism.gov.in/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "⏱️", title: "Precision Sundial", front: "24 Giant Wheels", back: "Each wheel has 8 major and 8 minor spokes acting as an accurate sundial telling time down to the minute." },
      { icon: "🧲", title: "Magnet Legend", front: "Floating Idol Lore", back: "Folklore tells of a 52-ton lodestone at the crown that suspended the main iron idol mid-air." },
      { icon: "🌅", title: "Solar Alignment", front: "First Dawn Ray", back: "The temple axis aligns precisely so the first rays of sunrise illuminate the sanctum." }
    ]
  },
  {
    key: "ellora",
    name: "Ellora & Kailasa Temple",
    state: "Chhatrapati Sambhajinagar, Maharashtra",
    era: "Rashtrakuta Dynasty (600–1000 CE)",
    lat: 20.0268,
    lng: 75.1771,
    timings: "6:00 AM – 6:00 PM (Closed on Tuesdays)",
    ticketIndian: "₹40",
    ticketForeign: "₹600",
    highlight: "UNESCO Site • Largest Monolithic Rock-Cut Temple on Earth",
    summary: "Ellora features 34 Buddhist, Hindu, and Jain cave monuments carved into Basalt cliffs, crowned by Cave 16—the Kailasa Temple, excavated top-down from a single mountain.",
    officialUrl: "https://www.maharashtratourism.gov.in/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "⛰️", title: "Top-Down Carving", front: "Single Basalt Cliff", back: "Over 200,000 tons of basalt rock were scooped out top-down without modern machines or mortar." },
      { icon: "🕉️", title: "Three Faiths", front: "Cultural Harmony", back: "Buddhist, Hindu, and Jain monks carved side-by-side in harmony across two kilometers of cliff." },
      { icon: "🐘", title: "Life-Size Elephants", front: "Base Plinth", back: "Dozens of sculpted elephants appear to carry the entire weight of the multi-story temple." }
    ]
  },
  {
    key: "red fort",
    name: "Red Fort (Lal Qila)",
    state: "Old Delhi, Delhi",
    era: "Mughal & Independence Era (1638–1648 CE)",
    lat: 28.6562,
    lng: 77.2410,
    timings: "9:30 AM – 4:30 PM (Closed on Mondays)",
    ticketIndian: "₹50 (Museum extra ₹30)",
    ticketForeign: "₹600",
    highlight: "UNESCO Site • Independence Day Address & Sound-Light Show",
    summary: "Commissioned by Shah Jahan when shifting the capital to Shahjahanabad, Lal Qila's red sandstone ramparts witness India's Independence Day flag hoisting every August 15.",
    officialUrl: "https://delhitourism.gov.in/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "❄️", title: "Nahr-i-Bihisht", front: "Natural Cooling", back: "A marble water channel flowed across royal pavilions to naturally cool the palace rooms in summer." },
      { icon: "🎨", title: "Original Color", front: "White Limestone", back: "Parts of the inner fort were originally white lime plaster before red sandstone restoration." },
      { icon: "🇮🇳", title: "Freedom Symbol", front: "15 August 1947", back: "Every Prime Minister addresses the nation from its Lahori Gate ramparts." }
    ]
  },
  {
    key: "khajuraho",
    name: "Khajuraho Group of Monuments",
    state: "Chhatarpur, Madhya Pradesh",
    era: "Chandela Dynasty (950–1050 CE)",
    lat: 24.8318,
    lng: 79.9199,
    timings: "Sunrise to Sunset Daily",
    ticketIndian: "₹40",
    ticketForeign: "₹600",
    highlight: "UNESCO Site • Khajuraho Dance Festival (Feb) & Nagara Architecture",
    summary: "Renowned for breathtaking sandstone Nagara-style temples adorned with intricate celestial sculptures celebrating life, spirituality, and cosmic harmony.",
    officialUrl: "https://www.mptourism.com/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "🧱", title: "Zero Mortar", front: "Interlocking Stones", back: "Massive sandstone blocks stay locked solely by gravity and mortise-tenon joints." },
      { icon: "⛰️", title: "Shikhara Rhythm", front: "Mount Meru Form", back: "84 miniature spires rise around the central tower like Himalayan peaks." },
      { icon: "💃", title: "10% Myth Bust", front: "Cosmic Balance", back: "Nearly 90% of carvings depict daily life, musicians, gods, and celestial dancers." }
    ]
  },
  {
    key: "amber fort",
    name: "Amber Fort (Amer Palace)",
    state: "Jaipur, Rajasthan",
    era: "Kachwaha Rajput Era (1592 CE)",
    lat: 26.9855,
    lng: 75.8513,
    timings: "8:00 AM – 5:30 PM (Evening Light Show 6:30 PM+)",
    ticketIndian: "₹100 (Students ₹20)",
    ticketForeign: "₹550",
    highlight: "UNESCO Hill Fort • Sheesh Mahal (Palace of Mirrors)",
    summary: "Overlooking Maota Lake, Amber Fort fuses Rajput valor with intricate Mughal artistry, famous for its glittering Sheesh Mahal and subterranean escape tunnels.",
    officialUrl: "https://www.tourism.rajasthan.gov.in/",
    asiUrl: "https://asi.nic.in/",
    secrets: [
      { icon: "🪞", title: "Single Candle Magic", front: "Sheesh Mahal", back: "Thousands of Belgian convex mirrors reflect a single candle flame into a starry night sky." },
      { icon: "🌬️", title: "Sukh Niwas AC", front: "Ancient Cooling", back: "Water cascaded over perforated screens inside Sukh Niwas to chill desert breezes." },
      { icon: "🕳️", title: "Secret Tunnel", front: "Jaigarh Link", back: "A 2-km fortified underground passage connects Amber Palace safely to Jaigarh Fort." }
    ]
  },
  {
    key: "golden temple",
    name: "Sri Harmandir Sahib (Golden Temple)",
    state: "Amritsar, Punjab",
    era: "Sikh Heritage (1589–1604 CE)",
    lat: 31.6200,
    lng: 74.8765,
    timings: "Open 24 Hours Daily",
    ticketIndian: "Free Entry (All Faiths Welcome)",
    ticketForeign: "Free Entry (All Faiths Welcome)",
    highlight: "World's Largest Free Community Kitchen (Langar) • Amrit Sarovar",
    summary: "Founded by Guru Arjan Dev Ji with four doors welcoming all directions and faiths, its upper floors are gilded in pure gold amidst the sacred Amrit Sarovar.",
    officialUrl: "https://punjabtourism.punjab.gov.in/",
    asiUrl: "https://www.sgpc.net/",
    secrets: [
      { icon: "🚪", title: "Four Entrances", front: "Universal Equality", back: "Doors on all four sides signify openness to every caste, creed, and corner of the world." },
      { icon: "🍲", title: "Langar Seva", front: "100,000+ Meals Daily", back: "Voluntary community kitchen serves hot vegetarian meals 24x7 without discrimination." },
      { icon: "✨", title: "400kg Gold", front: "Maharaja Ranjit Singh", back: "Covered in pure gold plates during the 19th-century Sikh Empire renaissance." }
    ]
  },
  {
    key: "statue of unity",
    name: "Statue of Unity",
    state: "Kevadia (Ekta Nagar), Gujarat",
    era: "Modern India (2018 CE)",
    lat: 21.8380,
    lng: 73.7191,
    timings: "8:00 AM – 6:00 PM (Closed on Mondays)",
    ticketIndian: "₹150 (Viewing Gallery ₹380)",
    ticketForeign: "₹150 (Viewing Gallery ₹1,030)",
    highlight: "World's Tallest Statue (182m) • Laser Projection Show",
    summary: "Dedicated to Sardar Vallabhbhai Patel, architect of united India, this 182-meter monument stands beside Sardar Sarovar Dam with a high-speed elevator viewing gallery.",
    officialUrl: "https://soutickets.in/",
    asiUrl: "https://www.gujarattourism.com/",
    secrets: [
      { icon: "🏗️", title: "182 Meters High", front: "Symbolic Height", back: "182 meters honors the 182 assembly constituencies of Gujarat." },
      { icon: "♻️", title: "Iron Collection", front: "Farmer Tools", back: "Steel collected from farmers' tools across India formed part of the foundation." },
      { icon: "💨", title: "Wind Engineering", front: "180 km/h Safe", back: "Tuned mass dampers inside let it withstand earthquakes and severe cyclones." }
    ]
  }
];

// 3. Interactive History Timeline Eras
const TIMELINE_ERAS = [
  {
    period: "3300 BCE – 1300 BCE",
    title: "Indus Valley Civilization",
    region: "Harappa, Mohenjo-daro, Dholavira, Rakhigarhi",
    architecture: "Grid-planned brick cities, Great Bath, covered underground drainage, multi-story granaries, and Dholavira's giant water reservoirs.",
    artCulture: "Steatite unicorn seals, bronze Dancing Girl sculpture, terracotta toys, beaded jewelry, and undeciphered Indus script.",
    events: "World's earliest standardized weights, maritime trade from Lothal dockyard to Mesopotamia, and peaceful urban governance.",
    artifactIcon: "🏺",
    artifactTitle: "Dholavira Signboard & Lothal Dock",
    artifactSecret: "Dholavira used 16 cascading stone reservoirs to harvest monsoon water in arid Kutch—an ancient climate-resilience marvel."
  },
  {
    period: "1500 BCE – 500 BCE",
    title: "Vedic & Mahajanapada Era",
    region: "Sapta Sindhu, Kashi, Magadha, Kosala",
    architecture: "Fortified mud-brick and timber capitals (Rajagriha, Kaushambi), geometric Sulba-Sutra fire altars, and early stupa mounds.",
    artCulture: "Composition of the Rigveda, Upanishads, early Sanskrit grammar, Painted Grey Ware pottery, and Panchamarga silver coins.",
    events: "Rise of 16 Mahajanapadas, teachings of Gautam Buddha & Mahavira, and world's earliest republics like Vaishali.",
    artifactIcon: "📜",
    artifactTitle: "Sulba Sutra Geometry",
    artifactSecret: "Baudhayana's Sulba Sutra stated the Pythagorean theorem centuries before Pythagoras for designing sacred Vedic altars."
  },
  {
    period: "321 BCE – 185 BCE",
    title: "Mauryan & Ashokan Empire",
    region: "Pataliputra (Patna), Sanchi, Kalinga, Taxila",
    architecture: "80-pillared wooden palace at Pataliputra, polished Chunar sandstone Ashoka Pillars, Barabar rock-cut caves, and Sanchi Stupa core.",
    artCulture: "Lion Capital of Sarnath (India's National Emblem), Yakshi of Didarganj, Brahmi script inscriptions across the subcontinent.",
    events: "Kautilya's Arthashastra, Emperor Ashoka's Dhamma transformation after Kalinga, and global Buddhist cultural missions.",
    artifactIcon: "🦁",
    artifactTitle: "Mauryan Mirror Polish",
    artifactSecret: "Barabar Caves & Ashokan pillars still shine with a glass-like 'Mauryan Polish' on hard granite whose exact technique remains astonishing."
  },
  {
    period: "320 CE – 550 CE",
    title: "Gupta Golden Age",
    region: "Magadha, Ujjain, Deogarh, Nalanda",
    architecture: "Birth of structural Shikhara temples (Dashavatara Temple Deogarh), early Ajanta fresco caves, and grand Nalanda University campus.",
    artCulture: "Kalidasa's literature, Ajanta mural mastery, classical dance codification, and decimal/zero mathematical breakthroughs by Aryabhata.",
    events: "Rust-free Mehrauli Iron Pillar forged, Sushruta & Charaka medical compilations, and flourishing Silk Road scholarship.",
    artifactIcon: "🪙",
    artifactTitle: "Rustless Iron Pillar (Delhi)",
    artifactSecret: "Forged ~1,600 years ago, high phosphorus content creates a protective passive film so it still hasn't rusted in Delhi's monsoons!"
  },
  {
    period: "600 CE – 1200 CE",
    title: "Temple Architecture Era",
    region: "Thanjavur, Khajuraho, Konark, Mahabalipuram",
    architecture: "Towering Dravidian Vimanas (Brihadisvara Temple), monolithic Rathas, Nagara sandstone shrines, and Chand Baori stepwells.",
    artCulture: "Chola lost-wax Nataraja bronzes, Bharatanatyam & Odissi temple traditions, Sangam & Bhakti poetry.",
    events: "Chola maritime expeditions across Southeast Asia, Ellora Kailasa excavation, and intricate regional temple guilds.",
    artifactIcon: "🛕",
    artifactTitle: "80-Ton Capstone of Thanjavur",
    artifactSecret: "Chola engineers hauled an 80-ton granite capstone to the 66m summit of Brihadisvara Temple using a 6-km inclined earthen ramp."
  },
  {
    period: "1206 CE – 1526 CE",
    title: "Sultanate & Vijayanagara",
    region: "Delhi, Hampi, Warangal, Chittorgarh",
    architecture: "Qutb Minar victory tower, Indo-Islamic arches and domes, Vijayanagara's Vittala musical pillars, and massive Rajput hill forts.",
    artCulture: "Amir Khusrau's Hindustani music & sitar evolution, Vijayanagara Telugu/Kannada renaissance, and miniature painting.",
    events: "Rise of Vijayanagara Empire under Krishnadevaraya, Golconda diamond trade, and flourishing Bhakti-Sufi synthesis.",
    artifactIcon: "🏰",
    artifactTitle: "Kumbhalgarh's 36 km Wall",
    artifactSecret: "Built in 15th-century Mewar, Kumbhalgarh Fort boasts the second-longest continuous wall on Earth after the Great Wall of China."
  },
  {
    period: "1526 CE – 1818 CE",
    title: "Mughal & Maratha Heritage",
    region: "Agra, Delhi, Raigad, Pune, Amritsar",
    architecture: "Taj Mahal, Fatehpur Sikri, Red Fort, Raigad mountain citadel, Golden Temple gilding, and Jantar Mantar observatories.",
    artCulture: "Mughal miniature ateliers, Tansen's classical ragas, Maratha Powada ballads, Pashmina & Banarasi weaving peaks.",
    events: "Chhatrapati Shivaji Maharaj's Hindavi Swarajya & coastal naval forts, and Maharaja Sawai Jai Singh's astronomical cities.",
    artifactIcon: "🔭",
    artifactTitle: "Samrat Yantra Sundial",
    artifactSecret: "Jaipur's 27-meter Jantar Mantar sundial measures local solar time accurately within 2 seconds using pure masonry geometry!"
  },
  {
    period: "1857 CE – Present",
    title: "Freedom & Modern India",
    region: "New Delhi, Sabarmati, Kolkata, Bengaluru",
    architecture: "Victoria Memorial, Lutyens' Parliament & Kartavya Path, Chandigarh modernist grid, Statue of Unity, and Chenab Rail Bridge.",
    artCulture: "Tagore's Santiniketan, Raja Ravi Varma art, Indian Constitution calligraphy, cinema, and global yoga/digital renaissance.",
    events: "1857 First War of Independence, 1947 Freedom, Chandrayaan-3 lunar South Pole landing, and 42+ UNESCO sites preserved.",
    artifactIcon: "🚀",
    artifactTitle: "From Charkha to Chandrayaan",
    artifactSecret: "India seamlessly bridges 5,000-year-old astronomical heritage with frugal space engineering—reaching Mars and the Moon's South Pole."
  }
];

// 4. City Coordinates for Haversine Distance Calculation
const ORIGIN_CITIES = [
  { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
  { name: "Lucknow", lat: 26.8467, lng: 80.9462 },
  { name: "Bhubaneswar", lat: 20.2961, lng: 85.8245 },
  { name: "Patna", lat: 25.5941, lng: 85.1376 },
  { name: "Bhopal", lat: 23.2599, lng: 77.4126 },
  { name: "Guwahati", lat: 26.1445, lng: 91.7362 },
  { name: "Amritsar", lat: 31.6340, lng: 74.8723 }
];

// App State
let currentLang = "en";
let currentEraIdx = 0;
let geminiApiKey = "";
let chatHistory = [];
let el = {};

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function t(key) {
  const dict = TRANSLATIONS[currentLang] || {};
  return dict[key] || TRANSLATIONS.en[key] || key;
}

function getLangObj() {
  return LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];
}

function cacheDomElements() {
  el = {
    langSelect: document.getElementById("languageSelect"),
    apiModalBtn: document.getElementById("apiModalBtn"),
    apiStatusDot: document.getElementById("apiStatusDot"),
    apiStatusText: document.getElementById("apiStatusText"),
    heritageSearchForm: document.getElementById("heritageSearchForm"),
    heritageSearchInput: document.getElementById("heritageSearchInput"),
    quickHeritageChips: document.getElementById("quickHeritageChips"),
    explorerStatusBadge: document.getElementById("explorerStatusBadge"),
    explorerResult: document.getElementById("explorerResult"),
    flipCardsRow: document.getElementById("flipCardsRow"),
    timelineSlider: document.getElementById("timelineSlider"),
    sliderEraLabel: document.getElementById("sliderEraLabel"),
    timelineTabs: document.getElementById("timelineTabs"),
    timelineStage: document.getElementById("timelineStage"),
    prevEraBtn: document.getElementById("prevEraBtn"),
    nextEraBtn: document.getElementById("nextEraBtn"),
    originCity: document.getElementById("originCity"),
    destSite: document.getElementById("destSite"),
    tripDistance: document.getElementById("tripDistance"),
    tripDays: document.getElementById("tripDays"),
    tripTravelers: document.getElementById("tripTravelers"),
    transportMode: document.getElementById("transportMode"),
    plannerForm: document.getElementById("plannerForm"),
    plannerOutput: document.getElementById("plannerOutput"),
    chatQuickPrompts: document.getElementById("chatQuickPrompts"),
    chatMessages: document.getElementById("chatMessages"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    apiModal: document.getElementById("apiModal"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    geminiKeyInput: document.getElementById("geminiKeyInput"),
    saveApiKeyBtn: document.getElementById("saveApiKeyBtn"),
    clearApiKeyBtn: document.getElementById("clearApiKeyBtn"),
    apiModalMsg: document.getElementById("apiModalMsg")
  };
}

function init() {
  cacheDomElements();
  geminiApiKey = safeGet("bharat_kaal_gemini_key", "");

  try { populateLanguages(); } catch (e) { console.error(e); }
  try { applyLanguage(safeGet("bharat_kaal_lang", "en")); } catch (e) { console.error(e); }
  try { updateApiStatusUI(); } catch (e) { console.error(e); }
  try { initExplorer(); } catch (e) { console.error(e); }
  try { initTimeline(); } catch (e) { console.error(e); }
  try { initPlanner(); } catch (e) { console.error(e); }
  try { initChat(); } catch (e) { console.error(e); }
  try { initModal(); } catch (e) { console.error(e); }
  try { initNavHighlight(); } catch (e) { console.error(e); }
}

// ---------------------------------------------------------
// LANGUAGE SYSTEM (23 LANGUAGES)
// ---------------------------------------------------------
function populateLanguages() {
  if (!el.langSelect) return;
  el.langSelect.innerHTML = LANGUAGES.map(
    (lang) => `<option value="${lang.code}">${escapeHTML(lang.native)} (${escapeHTML(lang.name)})</option>`
  ).join("");

  el.langSelect.addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });
}

function applyLanguage(code) {
  currentLang = LANGUAGES.some((l) => l.code === code) ? code : "en";
  safeSet("bharat_kaal_lang", currentLang);
  if (el.langSelect) el.langSelect.value = currentLang;

  const langObj = getLangObj();
  document.documentElement.lang = langObj.code;
  document.documentElement.dir = langObj.dir;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    node.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    node.setAttribute("placeholder", t(key));
  });

  if (chatHistory.length <= 1) {
    chatHistory = [{ role: "ai", text: t("welcomeChat"), sources: [] }];
    renderChatMessages();
  }
}

// ---------------------------------------------------------
// API KEY & LIVE SEARCH ENGINE (GEMINI GROUNDING + WIKIPEDIA)
// ---------------------------------------------------------
function updateApiStatusUI() {
  if (!el.apiStatusDot || !el.apiStatusText || !el.explorerStatusBadge) return;
  if (geminiApiKey) {
    el.apiStatusDot.classList.add("online");
    el.apiStatusText.textContent = "Google Search Grounded";
    el.explorerStatusBadge.textContent = "Active • Gemini AI + Google Search Grounding";
  } else {
    el.apiStatusDot.classList.remove("online");
    el.apiStatusText.textContent = t("liveSetup");
    el.explorerStatusBadge.textContent = "Active • Free Live Wikipedia + ASI Archive";
  }
}

function initModal() {
  if (!el.apiModalBtn || !el.apiModal) return;

  el.apiModalBtn.addEventListener("click", () => {
    el.geminiKeyInput.value = geminiApiKey;
    el.apiModalMsg.textContent = "";
    el.apiModal.hidden = false;
  });

  el.closeModalBtn.addEventListener("click", () => {
    el.apiModal.hidden = true;
  });

  el.apiModal.addEventListener("click", (e) => {
    if (e.target === el.apiModal) el.apiModal.hidden = true;
  });

  el.saveApiKeyBtn.addEventListener("click", () => {
    const val = el.geminiKeyInput.value.trim();
    if (!val) {
      el.apiModalMsg.textContent = "Please enter a valid Gemini API key or choose Free Wiki Mode.";
      return;
    }
    geminiApiKey = val;
    safeSet("bharat_kaal_gemini_key", geminiApiKey);
    updateApiStatusUI();
    el.apiModalMsg.textContent = "Live Google Search Grounding Activated!";
    setTimeout(() => { el.apiModal.hidden = true; }, 700);
  });

  el.clearApiKeyBtn.addEventListener("click", () => {
    geminiApiKey = "";
    safeRemove("bharat_kaal_gemini_key");
    el.geminiKeyInput.value = "";
    updateApiStatusUI();
    el.apiModalMsg.textContent = "Switched to Free Live Wikipedia + ASI Archive mode.";
    setTimeout(() => { el.apiModal.hidden = true; }, 700);
  });
}

async function callGeminiWithGrounding(prompt, expectJson = false) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiApiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }]
    })
  });

  if (!res.ok) {
    throw new Error(`Gemini API Error (${res.status})`);
  }

  const data = await res.json();
  const candidate = data?.candidates?.[0];
  const rawText = (candidate?.content?.parts || []).map((p) => p.text || "").join("\n").trim();

  const chunks = candidate?.groundingMetadata?.groundingChunks || [];
  const sources = chunks
    .filter((c) => c.web && c.web.uri)
    .map((c) => ({ title: c.web.title || "Verified Web Source", uri: c.web.uri }))
    .slice(0, 5);

  if (!expectJson) {
    return { text: rawText, sources };
  }

  const cleaned = rawText.replace(/```json|```/gi, "").trim();
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : cleaned);
  return { data: parsed, sources };
}

async function fetchWikipediaLive(query) {
  const langWiki = getLangObj().wiki || "en";
  const tryLangs = langWiki === "en" ? ["en"] : [langWiki, "en"];

  for (const wLang of tryLangs) {
    try {
      const searchUrl = `https://${wLang}.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=1&namespace=0&format=json&origin=*`;
      const sRes = await fetch(searchUrl);
      const sData = await sRes.json();
      const title = sData?.[1]?.[0];
      if (!title) continue;

      const sumUrl = `https://${wLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
      const sumRes = await fetch(sumUrl);
      if (!sumRes.ok) continue;
      const sum = await sumRes.json();

      if (sum && sum.extract) {
        return {
          title: sum.title,
          summary: sum.extract,
          url: sum.content_urls?.desktop?.page || `https://${wLang}.wikipedia.org/wiki/${encodeURIComponent(title)}`,
          wikiLang: wLang
        };
      }
    } catch (_) {}
  }
  return null;
}

// ---------------------------------------------------------
// MODULE 1: LIVE HERITAGE EXPLORER
// ---------------------------------------------------------
function initExplorer() {
  const chips = [
    "Taj Mahal",
    "Hampi",
    "Konark Sun Temple",
    "Ellora Caves",
    "Red Fort",
    "Khajuraho",
    "Amber Fort",
    "Golden Temple",
    "Statue of Unity"
  ];

  el.quickHeritageChips.innerHTML = chips
    .map((c) => `<button type="button" class="chip-btn" data-query="${escapeHTML(c)}">${escapeHTML(c)}</button>`)
    .join("");

  el.quickHeritageChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip-btn");
    if (!btn) return;
    el.heritageSearchInput.value = btn.dataset.query;
    searchHeritage(btn.dataset.query);
  });

  el.heritageSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = el.heritageSearchInput.value.trim();
    if (q) searchHeritage(q);
  });

  renderHeritageCard(
    HERITAGE_DB[0],
    [
      { title: "Official Taj Mahal Portal", uri: HERITAGE_DB[0].officialUrl },
      { title: "Archaeological Survey of India (ASI)", uri: HERITAGE_DB[0].asiUrl }
    ],
    "Curated ASI Archive (Click Explore for Live Web Search)"
  );
}

async function searchHeritage(query) {
  el.explorerResult.innerHTML = `
    <div class="royal-panel" style="text-align:center;padding:2rem;">
      <div class="loader-dots" style="justify-content:center;margin-bottom:0.6rem;"><span></span><span></span><span></span></div>
      <p>Searching live records for <strong>${escapeHTML(query)}</strong> in ${escapeHTML(getLangObj().native)}...</p>
    </div>
  `;

  const qLower = query.toLowerCase();
  const curatedMatch = HERITAGE_DB.find(
    (h) => qLower.includes(h.key) || h.name.toLowerCase().includes(qLower) || h.state.toLowerCase().includes(qLower)
  );

  if (geminiApiKey) {
    try {
      const langName = getLangObj().name;
      const prompt = `Search live official tourism & ASI information about Indian heritage site or state "${query}". Respond strictly in ${langName} language as valid JSON with keys:
      {"name":"...","state":"...","era":"...","summary":"3-4 lines historical overview","timings":"today opening & closing hours","ticketIndian":"entry fee for Indian citizens","ticketForeign":"entry fee for foreigners","highlight":"latest ASI update, UNESCO status or cultural festival","officialUrl":"official tourism website URL","secrets":[{"icon":"🏛️","title":"...","front":"short 3-word hook","back":"2-line architectural secret"},{"icon":"✨","title":"...","front":"...","back":"..."},{"icon":"📜","title":"...","front":"...","back":"..."}]}`;

      const { data, sources } = await callGeminiWithGrounding(prompt, true);
      const mergedSecrets = Array.isArray(data.secrets) && data.secrets.length === 3
        ? data.secrets
        : (curatedMatch?.secrets || HERITAGE_DB[0].secrets);

      const finalItem = {
        name: data.name || query,
        state: data.state || "India",
        era: data.era || "Indian Heritage",
        summary: data.summary || "Historical site of India.",
        timings: data.timings || "Sunrise to Sunset (Check local ASI counter)",
        ticketIndian: data.ticketIndian || "₹40 – ₹50 (Standard ASI)",
        ticketForeign: data.ticketForeign || "₹600",
        highlight: data.highlight || "Verified via Live Google Search Grounding",
        officialUrl: data.officialUrl || "https://asi.nic.in/",
        asiUrl: "https://www.incredibleindia.gov.in/",
        secrets: mergedSecrets
      };

      renderHeritageCard(
        finalItem,
        [...sources, { title: "Official Tourism / ASI", uri: finalItem.officialUrl }],
        "Live Google Search Grounding"
      );
      return;
    } catch (err) {
      el.explorerStatusBadge.textContent = `Fallback to Live Wiki (${err.message})`;
    }
  }

  const wikiData = await fetchWikipediaLive(`${query} India heritage monument`);
  if (wikiData || curatedMatch) {
    const item = {
      name: curatedMatch?.name || wikiData?.title || query,
      state: curatedMatch?.state || "India",
      era: curatedMatch?.era || "Historical Heritage of India",
      summary: wikiData?.summary || curatedMatch?.summary || "Rich cultural monument of India.",
      timings: curatedMatch?.timings || "Typically Sunrise to Sunset (6:00 AM – 6:00 PM)",
      ticketIndian: curatedMatch?.ticketIndian || "₹40 – ₹50 (Typical ASI Monument Fee)",
      ticketForeign: curatedMatch?.ticketForeign || "₹600 (Typical ASI Foreign Visitor Fee)",
      highlight: curatedMatch?.highlight || "Explore official ASI & State Tourism portals for today's cultural events",
      officialUrl: curatedMatch?.officialUrl || "https://www.incredibleindia.gov.in/",
      asiUrl: curatedMatch?.asiUrl || "https://asi.nic.in/",
      secrets: curatedMatch?.secrets || [
        { icon: "🏛️", title: "Heritage Craft", front: "Traditional Craftsmanship", back: "Built using regional stone, lime mortar, and time-tested Vastu geometry." },
        { icon: "🧭", title: "Best Visit Time", front: "Golden Hour", back: "Visit right after sunrise or before sunset for cooler weather and dramatic shadows." },
        { icon: "📍", title: "ASI Preservation", front: "Protected Monument", back: "Check asi.nic.in or state tourism portals for audio guides and evening light shows." }
      ]
    };

    const sources = [];
    if (wikiData?.url) sources.push({ title: `Wikipedia (${wikiData.wikiLang.toUpperCase()})`, uri: wikiData.url });
    sources.push({ title: "ASI Official Portal", uri: item.asiUrl });
    sources.push({ title: "Official Tourism", uri: item.officialUrl });

    renderHeritageCard(item, sources, "Live Wikipedia + Official ASI Archive");
  } else {
    el.explorerResult.innerHTML = `
      <div class="royal-panel">
        <p>Could not fetch live details right now. Please check your internet connection or try searching monuments like <strong>Taj Mahal, Hampi, Konark, or Ellora</strong>.</p>
      </div>
    `;
  }
}

function renderHeritageCard(item, sources, modeLabel) {
  el.explorerStatusBadge.textContent = modeLabel;

  const sourceLinksHtml = (sources || [])
    .map(
      (s) => `<a href="${escapeHTML(s.uri)}" target="_blank" rel="noopener noreferrer" class="source-pill">&#128279; ${escapeHTML(s.title)}</a>`
    )
    .join("");

  el.explorerResult.innerHTML = `
    <article class="royal-panel heritage-card">
      <div class="heritage-main">
        <h3>${escapeHTML(item.name)}</h3>
        <div class="heritage-meta">
          <span class="meta-pill">&#128205; ${escapeHTML(item.state)}</span>
          <span class="meta-pill">&#9203; ${escapeHTML(item.era)}</span>
        </div>
        <p class="heritage-summary">${escapeHTML(item.summary)}</p>
        <div class="source-links-box">${sourceLinksHtml}</div>
      </div>

      <div class="live-facts-grid">
        <div class="fact-box">
          <small>Opening Hours</small>
          <strong>${escapeHTML(item.timings)}</strong>
        </div>
        <div class="fact-box">
          <small>Ticket (Indian)</small>
          <strong>${escapeHTML(item.ticketIndian)}</strong>
        </div>
        <div class="fact-box">
          <small>Ticket (Foreigner)</small>
          <strong>${escapeHTML(item.ticketForeign)}</strong>
        </div>
        <div class="fact-box">
          <small>Live &amp; Cultural Highlight</small>
          <strong>${escapeHTML(item.highlight)}</strong>
        </div>
      </div>
    </article>
  `;

  el.flipCardsRow.innerHTML = (item.secrets || [])
    .map(
      (sec) => `
      <div class="flip-card" tabindex="0" role="button" aria-label="Flip card for ${escapeHTML(sec.title)}">
        <div class="flip-card-inner">
          <div class="flip-card-front">
            <span class="flip-icon">${escapeHTML(sec.icon)}</span>
            <div>
              <h4>${escapeHTML(sec.title)}</h4>
              <p style="color:var(--text-muted);font-size:0.9rem;">${escapeHTML(sec.front)}</p>
            </div>
            <span class="flip-hint">Hover / Tap to Reveal &#8635;</span>
          </div>
          <div class="flip-card-back">
            <h4>${escapeHTML(sec.title)}</h4>
            <p>${escapeHTML(sec.back)}</p>
            <span class="flip-hint">${escapeHTML(item.name)}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  el.flipCardsRow.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("flipped");
      }
    });
  });
}

// ---------------------------------------------------------
// MODULE 2: INTERACTIVE HISTORY TIMELINE
// ---------------------------------------------------------
function initTimeline() {
  el.timelineTabs.innerHTML = TIMELINE_ERAS.map(
    (era, idx) => `<button type="button" class="era-tab ${idx === 0 ? "active" : ""}" data-idx="${idx}">${escapeHTML(era.title)}</button>`
  ).join("");

  el.timelineTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".era-tab");
    if (!tab) return;
    setTimelineEra(Number(tab.dataset.idx));
  });

  el.timelineSlider.addEventListener("input", (e) => {
    setTimelineEra(Number(e.target.value));
  });

  el.prevEraBtn.addEventListener("click", () => {
    setTimelineEra(Math.max(0, currentEraIdx - 1));
  });

  el.nextEraBtn.addEventListener("click", () => {
    setTimelineEra(Math.min(TIMELINE_ERAS.length - 1, currentEraIdx + 1));
  });

  setTimelineEra(0);
}

function setTimelineEra(index) {
  currentEraIdx = index;
  const era = TIMELINE_ERAS[index];
  el.timelineSlider.value = String(index);
  el.sliderEraLabel.textContent = `${era.period} • ${era.title}`;

  el.timelineTabs.querySelectorAll(".era-tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
  });

  el.timelineStage.innerHTML = `
    <div class="royal-panel">
      <div class="heritage-meta">
        <span class="meta-pill">&#128197; ${escapeHTML(era.period)}</span>
        <span class="meta-pill">&#127757; ${escapeHTML(era.region)}</span>
      </div>
      <h3 style="font-family:var(--font-display);font-size:1.7rem;color:var(--gold-bright);margin-bottom:0.6rem;">
        ${escapeHTML(era.title)}
      </h3>

      <div class="era-grid">
        <div class="era-box">
          <h4>&#127963;&#65039; Architecture &amp; Engineering</h4>
          <p>${escapeHTML(era.architecture)}</p>
        </div>
        <div class="era-box">
          <h4>&#127912; Art, Science &amp; Culture</h4>
          <p>${escapeHTML(era.artCulture)}</p>
        </div>
        <div class="era-box">
          <h4>&#9876;&#65039; Key Historical Turning Points</h4>
          <p>${escapeHTML(era.events)}</p>
        </div>
      </div>

      <div style="margin-top:1.3rem;">
        <div class="flip-card" style="height:170px;" tabindex="0" role="button">
          <div class="flip-card-inner">
            <div class="flip-card-front" style="flex-direction:row;align-items:center;">
              <div style="display:flex;align-items:center;gap:1rem;">
                <span class="flip-icon">${escapeHTML(era.artifactIcon)}</span>
                <div>
                  <h4>Era Time-Capsule: ${escapeHTML(era.artifactTitle)}</h4>
                  <p style="color:var(--text-muted);font-size:0.88rem;">Tap or hover to unlock hidden engineering secret</p>
                </div>
              </div>
              <span class="flip-hint">Flip &#8635;</span>
            </div>
            <div class="flip-card-back">
              <h4>${escapeHTML(era.artifactTitle)}</h4>
              <p>${escapeHTML(era.artifactSecret)}</p>
              <span class="flip-hint">${escapeHTML(era.period)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const eraCard = el.timelineStage.querySelector(".flip-card");
  if (eraCard) {
    eraCard.addEventListener("click", () => eraCard.classList.toggle("flipped"));
  }
}

// ---------------------------------------------------------
// MODULE 3: SMART TRIP BUDGET & ROUTE PLANNER (OFFLINE JS)
// ---------------------------------------------------------
function initPlanner() {
  el.originCity.innerHTML = ORIGIN_CITIES.map(
    (c, i) => `<option value="${i}">${escapeHTML(c.name)}</option>`
  ).join("");

  el.destSite.innerHTML = HERITAGE_DB.map(
    (d, i) => `<option value="${i}">${escapeHTML(d.name)} (${escapeHTML(d.state)})</option>`
  ).join("");

  const syncDistanceAndCalc = () => {
    const city = ORIGIN_CITIES[Number(el.originCity.value)] || ORIGIN_CITIES[0];
    const dest = HERITAGE_DB[Number(el.destSite.value)] || HERITAGE_DB[0];
    const km = calcHaversineKm(city.lat, city.lng, dest.lat, dest.lng);
    el.tripDistance.value = String(Math.max(25, Math.round(km * 1.25)));
    calculateTripBudget();
  };

  el.originCity.addEventListener("change", syncDistanceAndCalc);
  el.destSite.addEventListener("change", syncDistanceAndCalc);
  el.plannerForm.addEventListener("input", calculateTripBudget);
  el.plannerForm.addEventListener("change", calculateTripBudget);

  syncDistanceAndCalc();
}

function calcHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calculateTripBudget() {
  const dist = Math.max(10, Number(el.tripDistance.value) || 200);
  const days = Math.max(1, Number(el.tripDays.value) || 1);
  const people = Math.max(1, Number(el.tripTravelers.value) || 1);
  const mode = el.transportMode.value;
  const tier = document.querySelector('input[name="budgetTier"]:checked')?.value || "standard";

  const dest = HERITAGE_DB[Number(el.destSite.value)] || HERITAGE_DB[0];
  const city = ORIGIN_CITIES[Number(el.originCity.value)] || ORIGIN_CITIES[0];

  let travelCost = 0;
  let speedKmh = 60;
  if (mode === "train") {
    const rate = tier === "luxury" ? 3.4 : tier === "standard" ? 1.8 : 0.85;
    travelCost = dist * 2 * rate * people;
    speedKmh = 68;
  } else if (mode === "bus") {
    const rate = tier === "luxury" ? 2.4 : tier === "standard" ? 1.6 : 1.1;
    travelCost = dist * 2 * rate * people;
    speedKmh = 52;
  } else if (mode === "car") {
    const perKm = tier === "luxury" ? 22 : 14;
    const cars = Math.ceil(people / 4);
    travelCost = (dist * 2 * perKm + dist * 2.5) * cars;
    speedKmh = 58;
  } else if (mode === "flight") {
    const baseFare = Math.max(3800, dist * 5.2) * (tier === "luxury" ? 1.65 : 1);
    travelCost = (baseFare * 2 + 1200) * people;
    speedKmh = 520;
  }

  const rooms = Math.ceil(people / 2);
  const nightRate = tier === "luxury" ? 9500 : tier === "standard" ? 3200 : 1100;
  const stayCost = Math.max(0, days - 1) * rooms * nightRate + (days === 1 ? rooms * nightRate * 0.4 : 0);

  const dailyFoodPerPerson = tier === "luxury" ? 2400 : tier === "standard" ? 950 : 450;
  const foodCost = days * people * dailyFoodPerPerson;

  const ticketPerPerson = 150 * Math.min(days, 3);
  const guideCost = tier === "budget" ? 0 : (tier === "luxury" ? 2500 : 900) * Math.min(days, 2);
  const ticketTotal = ticketPerPerson * people + guideCost;

  const totalCost = Math.round(travelCost + stayCost + foodCost + ticketTotal);
  const perPerson = Math.round(totalCost / people);
  const estHours = (dist / speedKmh + (mode === "flight" ? 2.5 : 0)).toFixed(1);

  const fmt = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const pct = (part) => Math.max(4, Math.round((part / Math.max(1, totalCost)) * 100));

  el.plannerOutput.innerHTML = `
    <div class="budget-total-hero">
      <small>Total Estimated Heritage Trip Cost</small>
      <h3>${fmt(totalCost)}</h3>
      <p style="color:var(--text-muted);font-size:0.88rem;">
        <strong>${fmt(perPerson)}</strong> per person • ~${estHours} hrs one-way (${dist} km)
      </p>
    </div>

    <div class="breakdown-item">
      <div class="breakdown-head"><span>&#128646; Travel (${escapeHTML(mode.toUpperCase())})</span><strong>${fmt(travelCost)}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct(travelCost)}%"></div></div>
    </div>

    <div class="breakdown-item">
      <div class="breakdown-head"><span>&#127976; Accommodation (${rooms} room${rooms > 1 ? "s" : ""})</span><strong>${fmt(stayCost)}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct(stayCost)}%"></div></div>
    </div>

    <div class="breakdown-item">
      <div class="breakdown-head"><span>&#127858; Food &amp; Local Transport</span><strong>${fmt(foodCost)}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct(foodCost)}%"></div></div>
    </div>

    <div class="breakdown-item">
      <div class="breakdown-head"><span>&#127915; ASI Tickets &amp; Heritage Guide</span><strong>${fmt(ticketTotal)}</strong></div>
      <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct(ticketTotal)}%"></div></div>
    </div>

    <div class="route-tip-box">
      <strong>&#129517; Smart Route (${escapeHTML(city.name)} &#8594; ${escapeHTML(dest.name)}):</strong><br/>
      ${dist > 700 && mode === "car"
        ? "Distance exceeds 700 km—consider overnight train or domestic flight to save energy for monument exploration."
        : `Arrive early morning to catch ${escapeHTML(dest.name)} during golden hour. Book ASI e-tickets online to skip queues!`}
    </div>
  `;
}

// ---------------------------------------------------------
// MODULE 4: AI ITIHAS MITRA (HISTORIAN Q&A)
// ---------------------------------------------------------
const CURATED_MYSTERIES = [
  {
    keywords: ["kailasa", "ellora", "cave 16", "rashtrakuta", "कैलाश", "एलोरा"],
    answer: "The Kailasa Temple (Cave 16) at Ellora was commissioned by Rashtrakuta King Krishna I (8th century CE). Unlike normal buildings constructed brick-by-brick from bottom up, artisans carved it TOP-DOWN out of a single volcanic basalt cliff—removing roughly 200,000+ tons of rock with chisels and hammers!"
  },
  {
    keywords: ["iron pillar", "rust", "mehrauli", "delhi", "लौह स्तंभ"],
    answer: "The 1,600-year-old Iron Pillar of Delhi (Mehrauli), erected during Chandragupta II's reign, resists rust because ancient Indian metallurgists forged wrought iron with high phosphorus (~0.25%) and low sulfur/manganese, forming a crystalline iron-hydrogen-phosphate passive protective layer."
  },
  {
    keywords: ["bhangarh", "fort", "haunted", "bhoot", "भानगढ़"],
    answer: "Built in 1573 CE by Raja Bhagwant Das for his son Madho Singh I in Alwar, Rajasthan, Bhangarh Fort's sunset-to-sunrise entry restriction by the ASI is primarily due to wildlife (Sariska Tiger Reserve border), lack of night lighting, and crumbling medieval ruins—though local folklore of Guru Balu Nath and Tantrik Singhia keeps its legend alive!"
  },
  {
    keywords: ["rakhigarhi", "asi", "indus", "harappa", "dholavira", "राखीगढ़ी", "सिंधु"],
    answer: "Recent ASI & Deccan College excavations at Rakhigarhi (Haryana) and Dholavira (Gujarat) revealed a 5,000-year-old Harappan jewelry factory, planned drainage systems, multi-room brick homes, and ancient DNA evidence highlighting indigenous continuity in South Asia."
  },
  {
    keywords: ["konark", "magnet", "sundial", "sun temple", "कोणार्क"],
    answer: "Each of the 24 carved stone wheels of the Konark Sun Temple (1250 CE) acts as an accurate sundial! The spokes cast shadows on the rim allowing visitors to calculate exact time of day, while legends speak of a massive crown magnet once stabilizing the iron shrine."
  }
];

function initChat() {
  const prompts = [
    "Mystery of Kailasa Temple Ellora",
    "Why Iron Pillar of Delhi never rusts?",
    "Truth behind Bhangarh Fort",
    "Latest ASI Rakhigarhi discoveries",
    "How Konark Sun Temple sundial works"
  ];

  el.chatQuickPrompts.innerHTML = prompts
    .map((p) => `<button type="button" class="chip-btn" data-prompt="${escapeHTML(p)}">${escapeHTML(p)}</button>`)
    .join("");

  el.chatQuickPrompts.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip-btn");
    if (!btn) return;
    handleChatQuery(btn.dataset.prompt);
  });

  el.chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = el.chatInput.value.trim();
    if (!q) return;
    el.chatInput.value = "";
    handleChatQuery(q);
  });

  chatHistory = [{ role: "ai", text: t("welcomeChat"), sources: [] }];
  renderChatMessages();
}

async function handleChatQuery(question) {
  chatHistory.push({ role: "user", text: question, sources: [] });
  chatHistory.push({ role: "ai", loading: true, text: "", sources: [] });
  renderChatMessages();

  let replyText = "";
  let replySources = [];

  if (geminiApiKey) {
    try {
      const langName = getLangObj().name;
      const prompt = `You are Acharya Itihas Mitra, an authoritative Indian Historian & Archaeologist. Answer the user's question accurately using Google Search Grounding for historical facts or latest ASI news. Respond clearly in ${langName} language (max 180 words).\n\nQuestion: ${question}`;
      const res = await callGeminiWithGrounding(prompt, false);
      replyText = res.text;
      replySources = res.sources;
    } catch (_) {}
  }

  if (!replyText) {
    const qLow = question.toLowerCase();
    const matched = CURATED_MYSTERIES.find((m) => m.keywords.some((kw) => qLow.includes(kw)));

    const stopWords = new Set(["what", "why", "how", "is", "the", "of", "in", "about", "tell", "me", "mystery", "behind", "truth", "latest", "kya", "hai", "kaise"]);
    const cleanQuery = qLow
      .replace(/[?!.,;:"'()\[\]]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stopWords.has(w))
      .slice(0, 4)
      .join(" ") || question;

    const wiki = await fetchWikipediaLive(cleanQuery);

    if (matched && wiki) {
      replyText = `${matched.answer}\n\nLive Web Context (${wiki.title}): ${wiki.summary}`;
      replySources = [
        { title: `Wikipedia (${wiki.wikiLang.toUpperCase()})`, uri: wiki.url },
        { title: "ASI Official Portal", uri: "https://asi.nic.in/" }
      ];
    } else if (matched) {
      replyText = matched.answer;
      replySources = [{ title: "ASI Official Portal", uri: "https://asi.nic.in/" }];
    } else if (wiki) {
      replyText = `${wiki.title}: ${wiki.summary}`;
      replySources = [{ title: `Wikipedia (${wiki.wikiLang.toUpperCase()})`, uri: wiki.url }];
    } else {
      replyText = "That is an intriguing historical question! Please check your internet connection or add a free Gemini API key in 'Live Search Mode' above for real-time Google Search Grounding across all historical mysteries.";
    }
  }

  chatHistory.pop();
  chatHistory.push({ role: "ai", text: replyText, sources: replySources });
  renderChatMessages();
}

function renderChatMessages() {
  if (!el.chatMessages) return;
  el.chatMessages.innerHTML = chatHistory
    .map((msg) => {
      if (msg.loading) {
        return `
          <div class="msg-row ai">
            <div class="msg-bubble">
              <div class="loader-dots"><span></span><span></span><span></span></div>
            </div>
          </div>
        `;
      }

      const srcHtml = (msg.sources || []).length
        ? `<div class="source-links-box" style="margin-top:0.5rem;">${msg.sources
            .map((s) => `<a href="${escapeHTML(s.uri)}" target="_blank" rel="noopener noreferrer" class="source-pill">&#128279; ${escapeHTML(s.title)}</a>`)
            .join("")}</div>`
        : "";

      return `
        <div class="msg-row ${msg.role}">
          <div class="msg-bubble">${escapeHTML(msg.text)}</div>
          ${srcHtml}
        </div>
      `;
    })
    .join("");

  el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
}

// Smooth Scroll + Active Nav Link Highlight
function initNavHighlight() {
  const links = document.querySelectorAll(".nav-link");
  const sections = ["explorer", "timeline", "planner", "itihas-mitra"].map((id) => document.getElementById(id));

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href").slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  window.addEventListener("scroll", () => {
    const pos = window.scrollY + 140;
    sections.forEach((sec, idx) => {
      if (!sec) return;
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        links.forEach((l) => l.classList.remove("active"));
        if (links[idx]) links[idx].classList.add("active");
      }
    });
  }, { passive: true });
}

// Reliable Boot (works even if DOM already loaded)
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}