"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "te" | "hi"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translation dictionary
const translations = {
  en: {
    // App name and common
    appName: "Gconnect",
    getStarted: "Get Started",
    next: "Next",
    previous: "Previous",
    login: "Login",
    signup: "Signup",
    submit: "Submit",
    back: "Back",
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    view: "View",
    share: "Share",
    like: "Like",
    comment: "Comment",
    send: "Send",

    // Intro slides
    introSlide1Title: "Welcome to Gconnect",
    introSlide1Text: "Join the eco-friendly revolution and make a difference in your community",
    introSlide2Title: "Smart Waste Management",
    introSlide2Text: "Learn proper waste segregation with wet and dry dustbins",
    introSlide3Title: "Community Connect",
    introSlide3Text: "Connect with your neighbors and build a sustainable future together",

    // Role selection
    selectRole: "Select Your Role",
    student: "Student",
    citizen: "Citizen",
    worker: "Worker",
    studentDesc: "Access educational resources and participate in eco-friendly initiatives",
    citizenDesc: "Engage with your community and contribute to environmental sustainability",
    workerDesc: "Manage waste collection and maintain community cleanliness",

    // Forms
    aadhaar: "Aadhaar Number",
    collegeName: "College Name",
    course: "Course",
    branch: "Branch",
    email: "Email",
    phone: "Phone Number",
    password: "Password",
    confirmPassword: "Confirm Password",
    workId: "Work ID",
    address: "Address",
    name: "Name",
    doorNumber: "Door Number",
    street: "Street",
    pincode: "Pincode",
    companyName: "Company Name",
    designation: "Designation",
    employeeId: "Employee ID",

    // Dashboard
    colony: "Colony",
    apartment: "Apartment",
    company: "Company",
    chats: "Chats",
    updates: "Updates",
    complaints: "Complaints",
    warnings: "Warnings",
    addMembers: "Add Members",
    penaltyAmounts: "Penalty Amounts",
    companyDetails: "Company Details",
    segregationWarnings: "Segregation Warnings",

    // Menu items
    about: "About",
    customerSupport: "Customer Support",
    account: "Account",
    tutorial: "Tutorial",
    certification: "Certification",
    logout: "Logout",

    // Dashboard features
    scrapShopNearMe: "ScrapShop Near Me",
    voiceAssistance: "Voice Assistance",
    imageAnalysis: "Image Analysis",
    newsFeed: "News Feed",
    listening: "Listening...",
    analyzeWaste: "Analyze Waste",
    uploadImage: "Upload Image",

    // Upload page
    innovativeIdeas: "Innovative Ideas",
    cleaningActivities: "Cleaning Activities",
    uploadPhoto: "Upload Photo",
    description: "Description",
    selectCategory: "Select Category",
    submitted: "Submitted",
    pending: "Pending",
    approved: "Approved",

    // News feed
    cityWideNews: "City-wide Environmental News",
    communityUpdates: "Community Updates",
    wasteSegregation: "Waste Segregation Achievement",
    cleanupDrive: "Community Cleanup Drive",
    compostingTechnique: "Innovative Composting Technique",
    likes: "likes",
    comments: "comments",
    shares: "shares",
    writeComment: "Write a comment...",

    // Login pages
    colonyLogin: "Colony Login",
    apartmentLogin: "Apartment Login",
    companyLogin: "Company Login",
    enterCredentials: "Enter your credentials to access",
    oneTimeLogin: "One-time login required",

    // Error messages
    required: "This field is required",
    invalidEmail: "Please enter a valid email",
    passwordMismatch: "Passwords do not match",
    loginFailed: "Login failed. Please try again",

    // Success messages
    loginSuccess: "Login successful!",
    dataSubmitted: "Data submitted successfully",
    memberAdded: "Member added successfully",
    companyAdded: "Company added successfully",
  },
  te: {
    // App name and common
    appName: "జికనెక్ట్",
    getStarted: "ప్రారంభించండి",
    next: "తదుపరి",
    previous: "మునుపటి",
    login: "లాగిన్",
    signup: "సైన్అప్",
    submit: "సమర్పించు",
    back: "వెనుకకు",
    save: "సేవ్",
    cancel: "రద్దు",
    edit: "సవరించు",
    delete: "తొలగించు",
    view: "చూడండి",
    share: "షేర్",
    like: "లైక్",
    comment: "కామెంట్",
    send: "పంపు",

    // Intro slides
    introSlide1Title: "జికనెక్ట్‌కు స్వాగతం",
    introSlide1Text: "పర్యావరణ అనుకూల విప్లవంలో చేరండి మరియు మీ సమాజంలో మార్పు తీసుకురండి",
    introSlide2Title: "స్మార్ట్ వేస్ట్ మేనేజ్‌మెంట్",
    introSlide2Text: "తడి మరియు పొడి డస్ట్‌బిన్‌లతో సరైన వ్యర్థాల విభజనను నేర్చుకోండి",
    introSlide3Title: "కమ్యూనిటీ కనెక్ట్",
    introSlide3Text: "మీ పొరుగువారితో కనెక్ట్ అవ్వండి మరియు కలిసి స్థిరమైన భవిష్యత్తును నిర్మించండి",

    // Role selection
    selectRole: "మీ పాత్రను ఎంచుకోండి",
    student: "విద్యార్థి",
    citizen: "పౌరుడు",
    worker: "కార్మికుడు",
    studentDesc: "విద్యా వనరులను యాక్సెస్ చేయండి మరియు పర్యావరణ అనుకూల కార్యక్రమాలలో పాల్గొనండి",
    citizenDesc: "మీ సమాజంతో నిమగ్నమై పర్యావరణ స్థిరత్వానికి దోహదపడండి",
    workerDesc: "వ్యర్థాల సేకరణను నిర్వహించండి మరియు సమాజ పరిశుభ్రతను కాపాడండి",

    // Forms
    aadhaar: "ఆధార్ నంబర్",
    collegeName: "కళాశాల పేరు",
    course: "కోర్సు",
    branch: "శాఖ",
    email: "ఇమెయిల్",
    phone: "ఫోన్ నంబర్",
    password: "పాస్‌వర్డ్",
    confirmPassword: "పాస్‌వర్డ్ నిర్ధారించండి",
    workId: "వర్క్ ID",
    address: "చిరునామా",
    name: "పేరు",
    doorNumber: "డోర్ నంబర్",
    street: "వీధి",
    pincode: "పిన్‌కోడ్",
    companyName: "కంపెనీ పేరు",
    designation: "హోదా",
    employeeId: "ఉద్యోగి ID",

    // Dashboard
    colony: "కాలనీ",
    apartment: "అపార్ట్‌మెంట్",
    company: "కంపెనీ",
    chats: "చాట్‌లు",
    updates: "అప్‌డేట్‌లు",
    complaints: "ఫిర్యాదులు",
    warnings: "హెచ్చరికలు",
    addMembers: "సభ్యులను జోడించండి",
    penaltyAmounts: "జరిమానా మొత్తాలు",
    companyDetails: "కంపెనీ వివరాలు",
    segregationWarnings: "విభజన హెచ్చరికలు",

    // Menu items
    about: "గురించి",
    customerSupport: "కస్టమర్ సపోర్ట్",
    account: "ఖాతా",
    tutorial: "ట్యుటోరియల్",
    certification: "సర్టిఫికేషన్",
    logout: "లాగౌట్",

    // Dashboard features
    scrapShopNearMe: "నా దగ్గర స్క్రాప్‌షాప్",
    voiceAssistance: "వాయిస్ అసిస్టెన్స్",
    imageAnalysis: "ఇమేజ్ అనాలిసిస్",
    newsFeed: "న్యూస్ ఫీడ్",
    listening: "వింటున్నాను...",
    analyzeWaste: "వ్యర్థాలను విశ్లేషించండి",
    uploadImage: "ఇమేజ్ అప్‌లోడ్ చేయండి",

    // Upload page
    innovativeIdeas: "వినూత్న ఆలోచనలు",
    cleaningActivities: "శుభ్రపరిచే కార్యకలాపాలు",
    uploadPhoto: "ఫోటో అప్‌లోడ్ చేయండి",
    description: "వివరణ",
    selectCategory: "వర్గాన్ని ఎంచుకోండి",
    submitted: "సమర్పించబడింది",
    pending: "పెండింగ్",
    approved: "ఆమోదించబడింది",

    // News feed
    cityWideNews: "నగర వ్యాప్త పర్యావరణ వార్తలు",
    communityUpdates: "కమ్యూనిటీ అప్డేట్లు",
    wasteSegregation: "వ్యర్థాల విభజన విజయం",
    cleanupDrive: "కమ్యూనిటీ క్లీనప్ డ్రైవ్",
    compostingTechnique: "వినూత్న కంపోస్టింగ్ టెక్నిక్",
    likes: "లైక్‌లు",
    comments: "కామెంట్‌లు",
    shares: "షేర్‌లు",
    writeComment: "కామెంట్ రాయండి...",

    // Login pages
    colonyLogin: "కాలనీ లాగిన్",
    apartmentLogin: "అపార్ట్‌మెంట్ లాగిన్",
    companyLogin: "కంపెనీ లాగిన్",
    enterCredentials: "యాక్సెస్ చేయడానికి మీ క్రెడెన్షియల్స్ నమోదు చేయండి",
    oneTimeLogin: "వన్-టైమ్ లాగిన్ అవసరం",

    // Error messages
    required: "ఈ ఫీల్డ్ అవసరం",
    invalidEmail: "దయచేసి చెల్లుబాటు అయ్యే ఇమెయిల్ నమోదు చేయండి",
    passwordMismatch: "పాస్‌వర్డ్‌లు సరిపోలలేదు",
    loginFailed: "లాగిన్ విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి",

    // Success messages
    loginSuccess: "లాగిన్ విజయవంతం!",
    dataSubmitted: "డేటా విజయవంతంగా సమర్పించబడింది",
    memberAdded: "సభ్యుడు విజయవంతంగా జోడించబడ్డాడు",
    companyAdded: "కంపెనీ విజయవంతంగా జోడించబడింది",
  },
  hi: {
    // App name and common
    appName: "जीकनेक्ट",
    getStarted: "शुरू करें",
    next: "अगला",
    previous: "पिछला",
    login: "लॉगिन",
    signup: "साइनअप",
    submit: "जमा करें",
    back: "वापस",
    save: "सेव",
    cancel: "रद्द करें",
    edit: "संपादित करें",
    delete: "हटाएं",
    view: "देखें",
    share: "शेयर",
    like: "लाइक",
    comment: "कमेंट",
    send: "भेजें",

    // Intro slides
    introSlide1Title: "जीकनेक्ट में आपका स्वागत है",
    introSlide1Text: "पर्यावरण-अनुकूल क्रांति में शामिल हों और अपने समुदाय में बदलाव लाएं",
    introSlide2Title: "स्मार्ट वेस्ट मैनेजमेंट",
    introSlide2Text: "गीले और सूखे डस्टबिन के साथ उचित कचरा पृथक्करण सीखें",
    introSlide3Title: "कम्युनिटी कनेक्ट",
    introSlide3Text: "अपने पड़ोसियों से जुड़ें और मिलकर एक स्थायी भविष्य बनाएं",

    // Role selection
    selectRole: "अपनी भूमिका चुनें",
    student: "छात्र",
    citizen: "नागरिक",
    worker: "कार्यकर्ता",
    studentDesc: "शैक्षिक संसाधनों तक पहुंचें और पर्यावरण-अनुकूल पहलों में भाग लें",
    citizenDesc: "अपने समुदाय के साथ जुड़ें और पर्यावरणीय स्थिरता में योगदान दें",
    workerDesc: "कचरा संग्रह का प्रबंधन करें और सामुदायिक स्वच्छता बनाए रखें",

    // Forms
    aadhaar: "आधार नंबर",
    collegeName: "कॉलेज का नाम",
    course: "कोर्स",
    branch: "शाखा",
    email: "ईमेल",
    phone: "फोन नंबर",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    workId: "वर्क आईडी",
    address: "पता",
    name: "नाम",
    doorNumber: "दरवाजा नंबर",
    street: "गली",
    pincode: "पिनकोड",
    companyName: "कंपनी का नाम",
    designation: "पदनाम",
    employeeId: "कर्मचारी आईडी",

    // Dashboard
    colony: "कॉलोनी",
    apartment: "अपार्टमेंट",
    company: "कंपनी",
    chats: "चैट्स",
    updates: "अपडेट्स",
    complaints: "शिकायतें",
    warnings: "चेतावनियां",
    addMembers: "सदस्य जोड़ें",
    penaltyAmounts: "जुर्माना राशि",
    companyDetails: "कंपनी विवरण",
    segregationWarnings: "पृथक्करण चेतावनियां",

    // Menu items
    about: "के बारे में",
    customerSupport: "ग्राहक सहायता",
    account: "खाता",
    tutorial: "ट्यूटोरियल",
    certification: "प्रमाणन",
    logout: "लॉगआउट",

    // Dashboard features
    scrapShopNearMe: "मेरे पास स्क्रैपशॉप",
    voiceAssistance: "वॉयस असिस्टेंस",
    imageAnalysis: "इमेज एनालिसिस",
    newsFeed: "न्यूज फीड",
    listening: "सुन रहा हूं...",
    analyzeWaste: "कचरे का विश्लेषण करें",
    uploadImage: "इमेज अपलोड करें",

    // Upload page
    innovativeIdeas: "नवाचार विचार",
    cleaningActivities: "सफाई गतिविधियां",
    uploadPhoto: "फोटो अपलोड करें",
    description: "विवरण",
    selectCategory: "श्रेणी चुनें",
    submitted: "जमा किया गया",
    pending: "लंबित",
    approved: "अनुमोदित",

    // News feed
    cityWideNews: "शहर व्यापी पर्यावरणीय समाचार",
    communityUpdates: "सामुदायिक अपडेट",
    wasteSegregation: "कचरा पृथक्करण उपलब्धि",
    cleanupDrive: "सामुदायिक सफाई अभियान",
    compostingTechnique: "नवाचार कंपोस्टिंग तकनीक",
    likes: "लाइक्स",
    comments: "कमेंट्स",
    shares: "शेयर्स",
    writeComment: "एक कमेंट लिखें...",

    // Login pages
    colonyLogin: "कॉलोनी लॉगिन",
    apartmentLogin: "अपार्टमेंट लॉगिन",
    companyLogin: "कंपनी लॉगिन",
    enterCredentials: "एक्सेस के लिए अपनी क्रेडेंशियल्स दर्ज करें",
    oneTimeLogin: "वन-टाइम लॉगिन आवश्यक",

    // Error messages
    required: "यह फील्ड आवश्यक है",
    invalidEmail: "कृपया एक वैध ईमेल दर्ज करें",
    passwordMismatch: "पासवर्ड मेल नहीं खाते",
    loginFailed: "लॉगिन असफल। कृपया पुनः प्रयास करें",

    // Success messages
    loginSuccess: "लॉगिन सफल!",
    dataSubmitted: "डेटा सफलतापूर्वक जमा किया गया",
    memberAdded: "सदस्य सफलतापूर्वक जोड़ा गया",
    companyAdded: "कंपनी सफलतापूर्वक जोड़ी गई",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
