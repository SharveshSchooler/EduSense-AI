import React, { createContext, useContext, useState, ReactNode } from "react";

export type RegionalLanguageCode =
  | "en"
  | "hi"
  | "ta"
  | "te"
  | "kn"
  | "mr"
  | "bn"
  | "gu"
  | "ml"
  | "pa"
  | "or"
  | "es"
  | "fr";

export interface LanguageOption {
  code: RegionalLanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  scriptHint: string;
}

export const REGIONAL_LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧", scriptHint: "Default" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", scriptHint: "हिंदी भाषा" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳", scriptHint: "தமிழ் மொழி" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳", scriptHint: "తెలుగు భాష" },
  { code: "kn", name: "Kannada", nativeName: "கன்னட / ಕನ್ನಡ", flag: "🇮🇳", scriptHint: "కన్నడ భాషే" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳", scriptHint: "मराठी भाषा" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇮🇳", scriptHint: "বাংলা ভাষা" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳", scriptHint: "ગુજરાતી ભાષા" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳", scriptHint: "മലയാളം ഭാഷ" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", flag: "🇮🇳", scriptHint: "ਪੰਜਾਬੀ ਭਾਸ਼ਾ" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", flag: "🇮🇳", scriptHint: "ଓଡ଼ିଆ ଭାଷା" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", scriptHint: "Idioma español" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", scriptHint: "Langue française" },
];

// Core UI translation keys dictionary for regional support
export const TRANSLATIONS: Record<RegionalLanguageCode, Record<string, string>> = {
  en: {
    overview: "Overview",
    innovationHub: "🚀 AI Innovation Hub",
    studentHub: "Student Hub",
    practicals: "Practicals",
    teacherConsole: "Teacher Console",
    parentPortal: "Parent Portal",
    aiTutor: "PIXO AI Tutor",
    studyPlanner: "Study Planner",
    googleTasks: "Google Tasks",
    studentView: "Student View",
    teacherView: "Teacher View",
    parentView: "Parent View",
    selectLanguage: "Select Regional Language",
    treeGrowthTitle: "Study Tree Growth",
    studyTimeLabel: "Study Time",
    liveSession: "Live Study Session",
    waterTree: "Water Tree (+15 mins)",
    aiTutorSubtitle: "Ask questions in your regional language!",
    welcomeMsg: "Welcome to EduSense AI Learning System",
  },
  hi: {
    overview: "अवलोकन (Overview)",
    innovationHub: "🚀 एआई इनोवेशन हब",
    studentHub: "छात्र हब (Student)",
    practicals: "प्रैक्टिकल्स लैब",
    teacherConsole: "शिक्षक कंसोल",
    parentPortal: "अभिभावक पोर्टल",
    aiTutor: "पिक्सो एआई ट्यूटर",
    studyPlanner: "अध्ययन योजनाकार",
    googleTasks: "गूगल टास्क",
    studentView: "छात्र दृश्य",
    teacherView: "शिक्षक दृश्य",
    parentView: "अभिभावक दृश्य",
    selectLanguage: "क्षेत्रीय भाषा चुनें (Regional Language)",
    treeGrowthTitle: "अध्ययन वृक्ष वृद्धि",
    studyTimeLabel: "अध्ययन का समय",
    liveSession: "लाइव अध्ययन सत्र",
    waterTree: "वृक्ष में पानी डालें (+15 मिनट)",
    aiTutorSubtitle: "अपनी क्षेत्रीय भाषा में प्रश्न पूछें!",
    welcomeMsg: "EduSense एआई लर्निंग सिस्टम में आपका स्वागत है",
  },
  ta: {
    overview: "மேலோட்டம்",
    innovationHub: "🚀 AI கண்டுபிடிப்பு மையம்",
    studentHub: "மாணவர் மையம்",
    practicals: "செயல்முறைக்கூடம்",
    teacherConsole: "ஆசிரியர் தளம்",
    parentPortal: "பெற்றோர் தளம்",
    aiTutor: "பிக்சோ AI ஆசிரியர்",
    studyPlanner: "படிப்பு திட்டமிடுபவர்",
    googleTasks: "கூகிள் பணிகள்",
    studentView: "மாணவர் பார்வை",
    teacherView: "ஆசிரியர் பார்வை",
    parentView: "பெற்றோர் பார்வை",
    selectLanguage: "பிராந்திய மொழியைத் தேர்ந்தெடுக்கவும்",
    treeGrowthTitle: "படிப்பு மர வளர்ச்சி",
    studyTimeLabel: "படிப்பு நேரம்",
    liveSession: "நேரடி படிப்பு அமர்வு",
    waterTree: "மரத்திற்கு நீர் பாய்ச்சவும்",
    aiTutorSubtitle: "உங்கள் தாய்மொழியில் கேள்விகள் கேட்கலாம்!",
    welcomeMsg: "EduSense AI கற்றல் அமைப்பிற்கு நல்வரவு",
  },
  te: {
    overview: "అవలోకనం",
    innovationHub: "🚀 AI ఆవిష్కరణల హబ్",
    studentHub: "విద్యార్థి హబ్",
    practicals: "ప్రాక్టికల్స్ ల్యాబ్",
    teacherConsole: "ఉపాధ్యాయుల కన్సోల్",
    parentPortal: "తల్లిదండ్రుల పోర్టల్",
    aiTutor: "పిక్సో AI ట్యూటర్",
    studyPlanner: "స్టడీ ప్లానర్",
    googleTasks: "గూగుల్ టాస్క్‌లు",
    studentView: "విద్యార్థి వీక్షణ",
    teacherView: "ఉపాధ్యాయుల వీక్షణ",
    parentView: "తల్లిదండ్రుల వీక్షణ",
    selectLanguage: "ప్రాంతీయ భాషను ఎంచుకోండి",
    treeGrowthTitle: "స్టడీ ట్రీ పెరుగుదల",
    studyTimeLabel: "చదువుకునే సమయం",
    liveSession: "లైవ్ స్టడీ సెషన్",
    waterTree: "చెట్టుకు నీళ్ళు పోయండి",
    aiTutorSubtitle: "మీ ప్రాంతీయ భాషలో ప్రశ్నలు అడగండి!",
    welcomeMsg: "EduSense AI నేర్చుకునే వ్యవస్థకు స్వాగతం",
  },
  kn: {
    overview: "ಅವಲೋಕನ",
    innovationHub: "🚀 AI ಇನ್ನೋವೇಶನ್ ಹಬ್",
    studentHub: "ವಿದ್ಯಾರ್ಥಿ ಹಬ್",
    practicals: "ಪ್ರಾಕ್ಟಿಕಲ್ಸ್ ಲ್ಯಾಬ್",
    teacherConsole: "ಶಿಕ್ಷಕರ ಕನ್ಸೋಲ್",
    parentPortal: "ಪೋಷಕರ ಪೋರ್ಟಲ್",
    aiTutor: "ಪಿಕ್ಸೋ AI ಟ್ಯೂಟರ್",
    studyPlanner: "ಅಧ್ಯಯನ ಯೋಜಕ",
    googleTasks: "ಗೂಗಲ್ ಟಾಸ್ಕ್",
    studentView: "ವಿದ್ಯಾರ್ಥಿ ವೀಕ್ಷಣೆ",
    teacherView: "ಶಿಕ್ಷಕರ ವೀಕ್ಷಣೆ",
    parentView: "ಪೋಷಕರ ವೀಕ್ಷಣೆ",
    selectLanguage: "ಪ್ರಾದೇಶಿಕ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    treeGrowthTitle: "ಅಧ್ಯಯನ ವೃಕ್ಷ ಬೆಳೆವಣಿಗೆ",
    studyTimeLabel: "ಅಧ್ಯಯನ ಸಮಯ",
    liveSession: "ಲೈವ್ ಅಧ್ಯಯನ ಸತ್ರ",
    waterTree: "ಮರಕ್ಕೆ ನೀರು ಹಾಕಿ",
    aiTutorSubtitle: "ನಿಮ್ಮ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಯಲ್ಲಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ!",
    welcomeMsg: "EduSense AI ಕಲಿಕಾ ವ್ಯವಸ್ಥೆಗೆ ಸುಸ್ವಾಗತ",
  },
  mr: {
    overview: "आढावा (Overview)",
    innovationHub: "🚀 एआय इनोव्हेशन हब",
    studentHub: "विद्यार्थी हब",
    practicals: "प्रात्यक्षिक लॅब",
    teacherConsole: "शिक्षक कन्सोल",
    parentPortal: "पालक पोर्टल",
    aiTutor: "पिक्सो एआय ट्यूटर",
    studyPlanner: "अभ्यास नियोजक",
    googleTasks: "गूगल टास्क",
    studentView: "विद्यार्थी व्ह्यू",
    teacherView: "शिक्षक व्ह्यू",
    parentView: "पालक व्ह्यू",
    selectLanguage: "प्रादेशिक भाषा निवडा",
    treeGrowthTitle: "अभ्यास वृक्ष वाढ",
    studyTimeLabel: "अभ्यासाची वेळ",
    liveSession: "थेट अभ्यास सत्र",
    waterTree: "झाडाला पाणी घाला",
    aiTutorSubtitle: "तुमच्या प्रादेशिक भाषेत प्रश्न विचारा!",
    welcomeMsg: "EduSense AI शिक्षण प्रणालीमध्ये आपले स्वागत आहे",
  },
  bn: {
    overview: "সংক্ষিপ্ত বিবরণ",
    innovationHub: "🚀 এআই ইনোভেশন হাব",
    studentHub: "ছাত্র হাব",
    practicals: "প্র্যাকটিক্যালস ল্যাব",
    teacherConsole: "শিক্ষক কনসোল",
    parentPortal: "অভিভাবক পোর্টালে",
    aiTutor: "পিক্সো এআই টিউটর",
    studyPlanner: "পড়ার প্যানার",
    googleTasks: "গুগল টাস্ক",
    studentView: "ছাত্র ভিউ",
    teacherView: "শিক্ষক ভিউ",
    parentView: "অভিভাবক ভিউ",
    selectLanguage: "আঞ্চলিক ভাষা নির্বাচন করুন",
    treeGrowthTitle: "স্টাডি ট্রি গ্রোথ",
    studyTimeLabel: "পড়াশোনার সময়",
    liveSession: "লাইভ স্টাডি সেশন",
    waterTree: "গাছে জল দিন",
    aiTutorSubtitle: "আপনার আঞ্চলিক ভাষায় প্রশ্ন জিজ্ঞাসা করুন!",
    welcomeMsg: "EduSense AI লার্নিং সিস্টেমে স্বাগতম",
  },
  gu: {
    overview: "ઝાંખી",
    innovationHub: "🚀 AI ઇનોવેશન હબ",
    studentHub: "વિદ્યાર્થી હબ",
    practicals: "પ્રાયોગિક લેબ",
    teacherConsole: "શિક્ષક કન્સોલ",
    parentPortal: "વાલી પોર્ટલ",
    aiTutor: "પિક્સો AI ટ્યુટર",
    studyPlanner: "અભ્યાસ આયોજક",
    googleTasks: "ગૂગલ ટાસ્ક",
    studentView: "વિદ્યાર્થી વ્યુ",
    teacherView: "શિક્ષક વ્યુ",
    parentView: "વાલી વ્યુ",
    selectLanguage: "પ્રાદેશિક ભાષા પસંદ કરો",
    treeGrowthTitle: "અભ્યાસ વૃક્ષ વૃદ્ધિ",
    studyTimeLabel: "અભ્યાસનો સમય",
    liveSession: "લાઇવ અભ્યાસ સત્ર",
    waterTree: "વૃક્ષને પાણી આપો",
    aiTutorSubtitle: "તમારી પ્રાદેશિક ભાષામાં પ્રશ્નો પૂછો!",
    welcomeMsg: "EduSense AI લર્નિંગ સિસ્ટમમાં આપનું સ્વાગત છે",
  },
  ml: {
    overview: "അവലോകനം",
    innovationHub: "🚀 AI ഇന്നൊവേഷൻ ഹബ്",
    studentHub: "വിദ്യാർത്ഥി ഹബ്",
    practicals: "പ്രാക്ടിക്കൽസ് ലാബ്",
    teacherConsole: "അധ്യാപക കൺസോൾ",
    parentPortal: "രക്ഷിതാക്കളുടെ പോർട്ടൽ",
    aiTutor: "പിക്സോ AI ട്യൂട്ടർ",
    studyPlanner: "പഠന പ്ലാനർ",
    googleTasks: "ഗൂഗിൾ ടാസ്ക്കുകൾ",
    studentView: "വിദ്യാർത്ഥി കാഴ്ച",
    teacherView: "അധ്യാപക കാഴ്ച",
    parentView: "രക്ഷിതാവിന്റെ കാഴ്ച",
    selectLanguage: "പ്രാദേശിക ഭാഷ തിരഞ്ഞെടുക്കുക",
    treeGrowthTitle: "പഠന വൃക്ഷ വളർച്ച",
    studyTimeLabel: "പഠന സമയം",
    liveSession: "ലൈവ് പഠന സെഷൻ",
    waterTree: "മരത്തിന് വെള്ളമൊഴിക്കുക",
    aiTutorSubtitle: "നിങ്ങളുടെ പ്രാദേശിക ഭാഷയിൽ ചോദ്യങ്ങൾ ചോദിക്കുക!",
    welcomeMsg: "EduSense AI ലേണിംഗ് സിസ്റ്റത്തിലേക്ക് സ്വാഗതം",
  },
  pa: {
    overview: "ਸੰਖੇਪ",
    innovationHub: "🚀 AI ਇਨੋਵੇਸ਼ਨ ਹੱਬ",
    studentHub: "ਵਿਦਿਆਰਥੀ ਹੱਬ",
    practicals: "ਪ੍ਰੈਕਟੀਕਲ ਲੈਬ",
    teacherConsole: "ਅਧਿਆਪਕ ਕੰਸੋਲ",
    parentPortal: "ਮਾਪੇ ਪੋਰਟਲ",
    aiTutor: "ਪਿਕਸੋ AI ਟਿਊਟਰ",
    studyPlanner: "ਪੜ੍ਹਾਈ ਪਲਾਨਰ",
    googleTasks: "ਗੂਗਲ ਟਾਸਕ",
    studentView: "ਵਿਦਿਆਰਥੀ ਵਿਊ",
    teacherView: "ਅਧਿਆਪਕ ਵਿਊ",
    parentView: "ਮਾਪੇ ਵਿਊ",
    selectLanguage: "ਖੇਤਰੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    treeGrowthTitle: "ਪੜ੍ਹਾਈ ਰੁੱਖ ਵਾਧਾ",
    studyTimeLabel: "ਪੜ੍ਹਾਈ ਦਾ ਸਮਾਂ",
    liveSession: "ਲਾਈਵ ਪੜ੍ਹਾਈ ਸੈਸ਼ਨ",
    waterTree: "ਰੁੱਖ ਨੂੰ ਪਾਣੀ ਦਿਓ",
    aiTutorSubtitle: "ਆਪਣੀ ਖੇਤਰੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਵਾਲ ਪੁੱਛੋ!",
    welcomeMsg: "EduSense AI ਲਰਨਿੰਗ ਸਿਸਟਮ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ",
  },
  or: {
    overview: "ସଂକ୍ଷିପ୍ତ ସୂଚନା",
    innovationHub: "🚀 AI ଇନୋଭେସନ୍ ହବ୍",
    studentHub: "ଛାତ୍ର ହବ୍",
    practicals: "ପ୍ରାକ୍ଟିକାଲ୍ସ ଲ୍ୟାବ୍",
    teacherConsole: "ଶିକ୍ଷକ କନସୋଲ୍",
    parentPortal: "ଅଭିଭାବକ ପୋର୍ଟାଲ୍",
    aiTutor: "ପିକ୍ସୋ AI ଟ୍ୟୁଟର",
    studyPlanner: "ପାଠପଢ଼ା ପ୍ଲାନର୍",
    googleTasks: "ଗୁଗଲ୍ ଟାସ୍କ",
    studentView: "ଛାତ୍ର ଭ୍ୟୁ",
    teacherView: "ଶିକ୍ଷକ ଭ୍ୟୁ",
    parentView: "ଅଭିଭାବକ ଭ୍ୟୁ",
    selectLanguage: "ଆଞ୍ଚଳିକ ଭାଷା ଚୟନ କରନ୍ତୁ",
    treeGrowthTitle: "ପାଠପଢ଼ା ବୃକ୍ଷ ବୃଦ୍ଧି",
    studyTimeLabel: "ପାଠପଢ଼ା ସମୟ",
    liveSession: "ଲାଇଭ୍ ପାଠପଢ଼ା ସେସନ୍",
    waterTree: "ଗଛରେ ପାଣି ଦିଅନ୍ତୁ",
    aiTutorSubtitle: "ଆପଣଙ୍କ ଆଞ୍ଚଳିକ ଭାଷାରେ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ!",
    welcomeMsg: "EduSense AI ଶିକ୍ଷା ବ୍ୟବସ୍ଥାକୁ ସ୍ୱାଗତ",
  },
  es: {
    overview: "Resumen",
    innovationHub: "🚀 Centro de Innovación IA",
    studentHub: "Portal de Estudiantes",
    practicals: "Laboratorio Práctico",
    teacherConsole: "Consola de Profesores",
    parentPortal: "Portal de Padres",
    aiTutor: "Tutor PIXO IA",
    studyPlanner: "Planificador de Estudio",
    googleTasks: "Tareas de Google",
    studentView: "Vista Estudiante",
    teacherView: "Vista Profesor",
    parentView: "Vista Padres",
    selectLanguage: "Seleccionar Idioma Regional",
    treeGrowthTitle: "Crecimiento del Árbol",
    studyTimeLabel: "Tiempo de Estudio",
    liveSession: "Sesión en Vivo",
    waterTree: "Regar Árbol (+15 min)",
    aiTutorSubtitle: "¡Haz preguntas en tu idioma regional!",
    welcomeMsg: "Bienvenido al Sistema de Aprendizaje EduSense IA",
  },
  fr: {
    overview: "Aperçu",
    innovationHub: "🚀 Centre d'Innovation IA",
    studentHub: "Espace Étudiant",
    practicals: "Laboratoire Pratique",
    teacherConsole: "Console Enseignant",
    parentPortal: "Portail Parents",
    aiTutor: "Tuteur PIXO IA",
    studyPlanner: "Planificateur d'Études",
    googleTasks: "Tâches Google",
    studentView: "Vue Étudiant",
    teacherView: "Vue Enseignant",
    parentView: "Vue Parents",
    selectLanguage: "Choisir la Langue Régionale",
    treeGrowthTitle: "Croissance de l'Arbre",
    studyTimeLabel: "Temps d'Étude",
    liveSession: "Session d'Étude en Direct",
    waterTree: "Arroser l'Arbre (+15 min)",
    aiTutorSubtitle: "Posez des questions dans votre langue régionale !",
    welcomeMsg: "Bienvenue dans le système d'apprentissage EduSense IA",
  },
};

interface LanguageContextType {
  currentLanguage: RegionalLanguageCode;
  setLanguage: (code: RegionalLanguageCode) => void;
  selectedOption: LanguageOption;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<RegionalLanguageCode>("en");

  const setLanguage = (code: RegionalLanguageCode) => {
    setCurrentLanguage(code);
  };

  const selectedOption =
    REGIONAL_LANGUAGES.find((l) => l.code === currentLanguage) || REGIONAL_LANGUAGES[0];

  const t = (key: string): string => {
    const langDict = TRANSLATIONS[currentLanguage] || TRANSLATIONS["en"];
    return langDict[key] || TRANSLATIONS["en"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, selectedOption, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
