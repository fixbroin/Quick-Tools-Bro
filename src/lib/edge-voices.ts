export interface EdgeVoice {
  shortName: string;
  displayName: string;
  gender: 'Female' | 'Male' | string;
  locale: string;
  languageName: string;
  isIndian: boolean;
  tag?: string;
}

export const LOCALE_NAMES: Record<string, string> = {
  'en-IN': 'English (India)',
  'hi-IN': 'Hindi (India)',
  'te-IN': 'Telugu (India)',
  'ta-IN': 'Tamil (India)',
  'kn-IN': 'Kannada (India)',
  'ml-IN': 'Malayalam (India)',
  'mr-IN': 'Marathi (India)',
  'gu-IN': 'Gujarati (India)',
  'bn-IN': 'Bengali (India)',
  'ur-IN': 'Urdu (India)',
  'en-US': 'English (US)',
  'en-GB': 'English (UK)',
  'en-AU': 'English (Australia)',
  'en-CA': 'English (Canada)',
};

export const SAMPLE_TEXT_BY_LOCALE: Record<string, string> = {
  'en-IN': 'Hello! Welcome to UseBro Text to Speech. You can convert any script into natural Indian English studio audio and download it as an MP3.',
  'hi-IN': 'नमस्ते! यूज़ब्रो टेक्स्ट टू स्पीच में आपका स्वागत है। आप किसी भी हिंदी टेक्स्ट को प्राकृतिक आवाज़ में बदल सकते हैं और एमपी3 डाउनलोड कर सकते हैं।',
  'te-IN': 'నమస్కారం! యూజ్‌బ్రో టెక్స్ట్ టు స్పీచ్‌కు స్వాగతం. మీరు ఏదైనా తెలుగు టెక్స్ట్‌ని సహజమైన వాయిస్‌లోకి మార్చి ఎంపీ3గా డౌన్‌లోడ్ చేసుకోవచ్చు.',
  'ta-IN': 'வணக்கம்! யூஸ்ப்ரோ உரை-க்கு-பேச்சு கருவிக்கு வரவேற்கிறோம். எந்த தமிழ் உரையையும் இயல்பான குரலாக மாற்றி எம்பி3 கோப்பாக பதிவிறக்கலாம்.',
  'kn-IN': 'ನಮಸ್ಕಾರ! ಯೂಸ್‌ಬ್ರೋ ಟೆಕ್ಸ್ಟ್ ಟು ಸ್ಪೀಚ್‌ಗೆ ಸ್ವಾಗತ. ನೀವು ಯಾವುದೇ ಕನ್ನಡ ಪಠ್ಯವನ್ನು ನೈಸರ್ಗಿಕ ಧ್ವನಿಗೆ ಬದಲಾಯಿಸಿ ಎಂಪಿ3 ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
  'ml-IN': 'നമസ്കാരം! യൂസ്‌ബ്രോ ടെക്സ്റ്റ് ടു സ്പീച്ചിലേക്ക് സ്വാഗതം. നിങ്ങൾക്ക് ഏത് മലയാളം ടെക്സ്റ്റും സ്വാഭാവിക ശബ്ദമാക്കി എംപി3 ആയി ഡൗൺലോഡ് ചെയ്യാം.',
  'mr-IN': 'नमस्कार! युझब्रो टेक्स्ट टू स्पीचमध्ये तुमचे स्वागत आहे. तुम्ही कोणताही मराठी मजकूर नैसर्गिक आवाजात बदलून एमपी३ डाउनलोड करू शकता.',
  'gu-IN': 'નમસ્તે! યુઝબ્રો ટેક્સ્ટ ટુ સ્પીચમાં તમારું સ્વાગત છે. તમે કોઈપણ ગુજરાતી લખાણને કુદરતી અવાજમાં બદલીને એમપી3 ડાઉનલોડ કરી શકો છો.',
  'bn-IN': 'নমস্কার! ইউজব্রো টেক্সট টু স্পিচে আপনাকে স্বাগতম। আপনি যেকোনো বাংলা লেখাকে স্বাভাবিক কণ্ঠে রূপান্তর করে এমপি৩ ডাউনলোড করতে পারবেন।',
  'ur-IN': 'السلام علیکم! یوز برو ٹیکسٹ ٹو اسپیچ میں خوش آمدید۔ آپ کسی بھی اردو متن کو قدرتی آواز میں تبدیل کر کے ایم پی تھری ڈاؤن لوڈ کر سکتے ہیں۔',
  'en-US': 'Hello! Welcome to UseBro AI Voice Studio. Type any script here, customize the speed and pitch, and download crystal-clear MP3 audio.',
  'en-GB': 'Hello and welcome to UseBro AI Voice Studio. Listen to natural British neural voices and export your audio as a high-quality MP3.',
};

// All 21 official Indian Microsoft Edge Neural voices + popular international fallback voices
export const FALLBACK_EDGE_VOICES: EdgeVoice[] = [
  // Indian English
  { shortName: 'en-IN-NeerjaExpressiveNeural', displayName: 'Neerja (Expressive)', gender: 'Female', locale: 'en-IN', languageName: 'English (India)', isIndian: true, tag: 'Expressive' },
  { shortName: 'en-IN-NeerjaNeural', displayName: 'Neerja', gender: 'Female', locale: 'en-IN', languageName: 'English (India)', isIndian: true },
  { shortName: 'en-IN-PrabhatNeural', displayName: 'Prabhat', gender: 'Male', locale: 'en-IN', languageName: 'English (India)', isIndian: true },
  // Hindi
  { shortName: 'hi-IN-SwaraNeural', displayName: 'Swara', gender: 'Female', locale: 'hi-IN', languageName: 'Hindi (India)', isIndian: true },
  { shortName: 'hi-IN-MadhurNeural', displayName: 'Madhur', gender: 'Male', locale: 'hi-IN', languageName: 'Hindi (India)', isIndian: true },
  // Telugu
  { shortName: 'te-IN-ShrutiNeural', displayName: 'Shruti', gender: 'Female', locale: 'te-IN', languageName: 'Telugu (India)', isIndian: true },
  { shortName: 'te-IN-MohanNeural', displayName: 'Mohan', gender: 'Male', locale: 'te-IN', languageName: 'Telugu (India)', isIndian: true },
  // Tamil
  { shortName: 'ta-IN-PallaviNeural', displayName: 'Pallavi', gender: 'Female', locale: 'ta-IN', languageName: 'Tamil (India)', isIndian: true },
  { shortName: 'ta-IN-ValluvarNeural', displayName: 'Valluvar', gender: 'Male', locale: 'ta-IN', languageName: 'Tamil (India)', isIndian: true },
  // Kannada
  { shortName: 'kn-IN-SapnaNeural', displayName: 'Sapna', gender: 'Female', locale: 'kn-IN', languageName: 'Kannada (India)', isIndian: true },
  { shortName: 'kn-IN-GaganNeural', displayName: 'Gagan', gender: 'Male', locale: 'kn-IN', languageName: 'Kannada (India)', isIndian: true },
  // Malayalam
  { shortName: 'ml-IN-SobhanaNeural', displayName: 'Sobhana', gender: 'Female', locale: 'ml-IN', languageName: 'Malayalam (India)', isIndian: true },
  { shortName: 'ml-IN-MidhunNeural', displayName: 'Midhun', gender: 'Male', locale: 'ml-IN', languageName: 'Malayalam (India)', isIndian: true },
  // Marathi
  { shortName: 'mr-IN-AarohiNeural', displayName: 'Aarohi', gender: 'Female', locale: 'mr-IN', languageName: 'Marathi (India)', isIndian: true },
  { shortName: 'mr-IN-ManoharNeural', displayName: 'Manohar', gender: 'Male', locale: 'mr-IN', languageName: 'Marathi (India)', isIndian: true },
  // Gujarati
  { shortName: 'gu-IN-DhwaniNeural', displayName: 'Dhwani', gender: 'Female', locale: 'gu-IN', languageName: 'Gujarati (India)', isIndian: true },
  { shortName: 'gu-IN-NiranjanNeural', displayName: 'Niranjan', gender: 'Male', locale: 'gu-IN', languageName: 'Gujarati (India)', isIndian: true },
  // Bengali
  { shortName: 'bn-IN-TanishaaNeural', displayName: 'Tanishaa', gender: 'Female', locale: 'bn-IN', languageName: 'Bengali (India)', isIndian: true },
  { shortName: 'bn-IN-BashkarNeural', displayName: 'Bashkar', gender: 'Male', locale: 'bn-IN', languageName: 'Bengali (India)', isIndian: true },
  // Urdu
  { shortName: 'ur-IN-GulNeural', displayName: 'Gul', gender: 'Female', locale: 'ur-IN', languageName: 'Urdu (India)', isIndian: true },
  { shortName: 'ur-IN-SalmanNeural', displayName: 'Salman', gender: 'Male', locale: 'ur-IN', languageName: 'Urdu (India)', isIndian: true },
  // Top Global English Voices
  { shortName: 'en-US-AriaNeural', displayName: 'Aria (US)', gender: 'Female', locale: 'en-US', languageName: 'English (US)', isIndian: false },
  { shortName: 'en-US-GuyNeural', displayName: 'Guy (US)', gender: 'Male', locale: 'en-US', languageName: 'English (US)', isIndian: false },
  { shortName: 'en-US-JennyNeural', displayName: 'Jenny (US)', gender: 'Female', locale: 'en-US', languageName: 'English (US)', isIndian: false },
  { shortName: 'en-US-AndrewMultilingualNeural', displayName: 'Andrew Multilingual (US)', gender: 'Male', locale: 'en-US', languageName: 'English (US)', isIndian: false, tag: 'Multilingual' },
  { shortName: 'en-US-AvaMultilingualNeural', displayName: 'Ava Multilingual (US)', gender: 'Female', locale: 'en-US', languageName: 'English (US)', isIndian: false, tag: 'Multilingual' },
  { shortName: 'en-GB-SoniaNeural', displayName: 'Sonia (UK)', gender: 'Female', locale: 'en-GB', languageName: 'English (UK)', isIndian: false },
  { shortName: 'en-GB-RyanNeural', displayName: 'Ryan (UK)', gender: 'Male', locale: 'en-GB', languageName: 'English (UK)', isIndian: false },
  { shortName: 'en-AU-NatashaNeural', displayName: 'Natasha (AU)', gender: 'Female', locale: 'en-AU', languageName: 'English (Australia)', isIndian: false },
];

export function formatEdgeVoiceName(shortName: string, friendlyName?: string): { displayName: string; tag?: string } {
  // e.g. "en-IN-NeerjaExpressiveNeural" -> "Neerja (Expressive)"
  const parts = shortName.split('-');
  const raw = parts.slice(2).join('-').replace(/Neural$/, '');
  if (raw.endsWith('Expressive')) {
    return { displayName: `${raw.replace(/Expressive$/, '')} (Expressive)`, tag: 'Expressive' };
  }
  if (raw.endsWith('Multilingual')) {
    return { displayName: `${raw.replace(/Multilingual$/, '')} (Multilingual)`, tag: 'Multilingual' };
  }
  if (friendlyName && friendlyName.includes('Preview')) {
    return { displayName: raw, tag: 'Preview' };
  }
  return { displayName: raw || shortName };
}

export function getLocaleLabel(locale: string, friendlyName?: string): string {
  if (LOCALE_NAMES[locale]) return LOCALE_NAMES[locale];
  if (friendlyName && friendlyName.includes(' - ')) {
    return friendlyName.split(' - ').slice(1).join(' - ').replace(/\s*\(Preview\)\s*/i, '').trim();
  }
  return locale;
}

export function toEdgeRateString(rateMultiplier: number): string {
  const clamped = Math.max(0.5, Math.min(2.0, rateMultiplier));
  const pct = Math.round((clamped - 1) * 100);
  return `${pct >= 0 ? '+' : ''}${pct}%`;
}

export function toEdgePitchString(pitchMultiplier: number): string {
  // Map 0.5..1.5 (or 0.5..2.0) smoothly to -50Hz..+50Hz
  const clamped = Math.max(0.5, Math.min(2.0, pitchMultiplier));
  const hz = Math.round((clamped - 1) * 50);
  return `${hz >= 0 ? '+' : ''}${hz}Hz`;
}
