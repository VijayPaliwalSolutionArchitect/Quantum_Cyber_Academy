export type LocaleCode = "en-GB" | "en-US" | "en-AU" | "en-IN" | "hi-IN";

export const SUPPORTED_LOCALES: Array<{
  code: LocaleCode;
  label: string;
  market: string;
  currency: "GBP" | "USD" | "AUD" | "INR";
  timezone: string;
  rtl: boolean;
}> = [
  { code: "en-GB", label: "English (UK)", market: "GB", currency: "GBP", timezone: "Europe/London", rtl: false },
  { code: "en-US", label: "English (US)", market: "US", currency: "USD", timezone: "America/New_York", rtl: false },
  { code: "en-AU", label: "English (AU)", market: "AU", currency: "AUD", timezone: "Australia/Sydney", rtl: false },
  { code: "en-IN", label: "English (IN)", market: "IN", currency: "INR", timezone: "Asia/Kolkata", rtl: false },
  { code: "hi-IN", label: "हिन्दी (IN)", market: "IN", currency: "INR", timezone: "Asia/Kolkata", rtl: false },
];

/**
 * Brand glossary lock: these canonical terms must never be machine-altered during translation.
 */
export const GLOSSARY_LOCK = [
  "Quantum Cyber Academy",
  "SHIVAM ITCS",
  "Vijay Paliwal",
  "Ajay Paliwal",
];

const MESSAGES: Record<LocaleCode, Record<string, string>> = {
  "en-GB": {
    "hero.eyebrow": "Learn Beyond the Boundaries",
    "nav.courses": "Courses",
    "nav.labs": "Labs",
    "nav.tuition": "Live Tuition",
    "nav.mentors": "Mentors",
    "nav.resources": "Resources",
    "curriculum.math": "Mathematics (KS3 / GCSE / A-Level)",
    "science.boundary": "Distinguish empirical scientific evidence from open philosophical argument.",
  },
  "en-US": {
    "hero.eyebrow": "Learn Beyond the Boundaries",
    "nav.courses": "Courses",
    "nav.labs": "Labs",
    "nav.tuition": "Live Tutoring",
    "nav.mentors": "Mentors",
    "nav.resources": "Resources",
    "curriculum.math": "Mathematics (Middle / High / AP / IB)",
    "science.boundary": "Distinguish empirical scientific evidence from open philosophical argument.",
  },
  "en-AU": {
    "hero.eyebrow": "Learn Beyond the Boundaries",
    "nav.courses": "Courses",
    "nav.labs": "Labs",
    "nav.tuition": "Live Tuition",
    "nav.mentors": "Mentors",
    "nav.resources": "Resources",
    "curriculum.math": "Mathematics (Years 5–10 / HSC / VCE / ATAR)",
    "science.boundary": "Distinguish empirical scientific evidence from open philosophical argument.",
  },
  "en-IN": {
    "hero.eyebrow": "Learn Beyond the Boundaries",
    "nav.courses": "Courses",
    "nav.labs": "Labs",
    "nav.tuition": "Live Classes",
    "nav.mentors": "Mentors",
    "nav.resources": "Resources",
    "curriculum.math": "Mathematics (CBSE / ICSE / JEE Foundations)",
    "science.boundary": "Distinguish empirical scientific evidence from open philosophical argument.",
  },
  "hi-IN": {
    "hero.eyebrow": "सीमाओं से परे सीखें",
    "nav.courses": "कोर्स",
    "nav.labs": "लैब्स",
    "nav.tuition": "लाइव कक्षाएं",
    "nav.mentors": "मेंटर",
    "nav.resources": "संसाधन",
    "curriculum.math": "गणित (CBSE / ICSE / फाउंडेशन)",
    "science.boundary": "वैज्ञानिक प्रमाण और दार्शनिक परिकल्पना के बीच स्पष्ट अंतर रखें।",
  },
};

export function t(locale: LocaleCode, key: string): string {
  return MESSAGES[locale]?.[key] ?? MESSAGES["en-GB"][key] ?? key;
}

export function formatMarketNumber(value: number, locale: LocaleCode): string {
  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch {
    return String(value);
  }
}

export function verifyGlossaryLock(source: string, translated: string): string[] {
  const missing: string[] = [];
  for (const term of GLOSSARY_LOCK) {
    if (source.includes(term) && !translated.includes(term)) {
      missing.push(term);
    }
  }
  return missing;
}
