export type LanguageCode = 'en' | 'te' | 'hi'

export interface TranslationDictionary {
  landingTitle: string
  landingSubtitle: string
  getStarted: string
  explore: string
  login: string
  register: string
  welcomeBack: string
  createAccount: string
  setUpFarm: string
  useMyLocation: string
  analyzeCrop: string
  uploadSubtitle: string
  analysisResults: string
  aiAssistant: string
  voiceUnsupported: string
  weatherUnavailable: string
  locationDenied: string
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    landingTitle: 'Smart Farming Starts with Smart Decisions.',
    landingSubtitle:
      'AgriSmart uses AI, weather, soil, and crop information to help farmers make better farming decisions.',
    getStarted: 'Get Started',
    explore: 'Explore AgriSmart',
    login: 'Login',
    register: 'Register',
    welcomeBack: 'Welcome Back',
    createAccount: 'Create Your AgriSmart Account',
    setUpFarm: 'Set Up Your Farm',
    useMyLocation: 'Use My Location',
    analyzeCrop: 'Analyze Your Crop',
    uploadSubtitle: 'Upload a clear photo of your crop or leaf to check its health.',
    analysisResults: 'AI Crop Analysis Results',
    aiAssistant: 'AgriSmart AI Assistant 🤖',
    voiceUnsupported: 'Voice input is not supported by this browser. Please use text input.',
    weatherUnavailable: 'Weather information is temporarily unavailable. Please try again later.',
    locationDenied: 'Location access was denied. Please enter your farm location manually.',
  },
  te: {
    landingTitle: 'స్మార్ట్ వ్యవసాయం స్మార్ట్ నిర్ణయాలతో మొదలవుతుంది.',
    landingSubtitle:
      'AgriSmart AI, వాతావరణం, మట్టి మరియు పంట సమాచారాన్ని ఉపయోగించి వ్యవసాయదారులకు ఉత్తమ నిర్ణయాలు తీసుకోవడానికి సహాయపడుతుంది.',
    getStarted: 'ప్రారంభించండి',
    explore: 'AgriSmart ని అన్వేషించండి',
    login: 'లాగిన్',
    register: 'నమోదు',
    welcomeBack: 'తిరిగి స్వాగతం',
    createAccount: 'మీ AgriSmart ఖాతాను సృష్టించండి',
    setUpFarm: 'మీ వ్యవసాయాన్ని ఏర్పాటు చేయండి',
    useMyLocation: 'నా స్థానాన్ని ఉపయోగించండి',
    analyzeCrop: 'మీ పంటను విశ్లేషించండి',
    uploadSubtitle: 'మీ పంట లేదా ఆకుపచ్చ పత్రాన్ని స్పష్టంగా అప్‌లోడ్ చేయండి.',
    analysisResults: 'AI పంట విశ్లేషణ ఫలితాలు',
    aiAssistant: 'AgriSmart AI సహాయకుడు 🤖',
    voiceUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ మద్దతు లేదు. దయచేసి టెక్స్ట్ ఇన్‌పుట్ ఉపయోగించండి.',
    weatherUnavailable: 'వాతావరణ సమాచారం తాత్కాలికంగా అందుబాటులో లేదు. దయచేసి తర్వాత మళ్లీ ప్రయత్నించండి.',
    locationDenied: 'స్థాన ప్రాప్యత తిరస్కరించబడింది. దయచేసి మీ వ్యవసాయ స్థలాన్ని మాన్యువల్గా నమోదు చేయండి.',
  },
  hi: {
    landingTitle: 'स्मार्ट खेती स्मार्ट निर्णयों से शुरू होती है।',
    landingSubtitle:
      'AgriSmart AI, मौसम, मिट्टी और फसल की जानकारी का उपयोग करके किसानों को बेहतर निर्णय लेने में मदद करता है।',
    getStarted: 'शुरू करें',
    explore: 'AgriSmart का अन्वेषण करें',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    welcomeBack: 'वापसी पर स्वागत है',
    createAccount: 'अपना AgriSmart खाता बनाएं',
    setUpFarm: 'अपनी खेत की सेटिंग करें',
    useMyLocation: 'मेरा स्थान उपयोग करें',
    analyzeCrop: 'अपनी फसल का विश्लेषण करें',
    uploadSubtitle: 'अपनी फसल या पत्ती की स्पष्ट तस्वीर अपलोड करें।',
    analysisResults: 'AI फसल विश्लेषण परिणाम',
    aiAssistant: 'AgriSmart AI सहायक 🤖',
    voiceUnsupported: 'इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया टेक्स्ट इनपुट का उपयोग करें।',
    weatherUnavailable: 'मौसम की जानकारी अभी अस्थायी रूप से उपलब्ध नहीं है। कृपया बाद में फिर से कोशिश करें।',
    locationDenied: 'स्थान एक्सेस अस्वीकृत किया गया। कृपया अपना खेत स्थान मैन्युअल रूप से दर्ज करें।',
  },
}

export function getTranslation(language: LanguageCode): TranslationDictionary {
  return translations[language]
}
