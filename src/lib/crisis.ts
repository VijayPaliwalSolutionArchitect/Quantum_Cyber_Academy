/**
 * Crisis Support Hotline Directory & Off-Platform Contact / Grooming Signal Detection (MOD-01, MOD-05).
 * NEVER auto-accuses a user — routes suspicious signals to the SAFEGUARD human review queue.
 */
export interface HotlineInfo {
  market: string;
  lines: string[];
}

export const CRISIS_HOTLINES: Record<string, HotlineInfo> = {
  GB: {
    market: "United Kingdom",
    lines: ["Childline (under 19): 0800 1111", "Samaritans: 116 123", "Emergency: 999"],
  },
  US: {
    market: "United States",
    lines: ["988 Suicide & Crisis Lifeline: Call or text 988", "Emergency: 911"],
  },
  AU: {
    market: "Australia",
    lines: ["Kids Helpline (5–25): 1800 55 1800", "Lifeline: 13 11 14", "Emergency: 000"],
  },
  IN: {
    market: "India",
    lines: ["Tele-MANAS: 14416 or 1-800-891-4416", "Childline: 1098", "Emergency: 112"],
  },
};

const CRISIS_TERMS = [
  "self-harm",
  "suicide",
  "kill myself",
  "hurt myself",
  "end my life",
  "abuse at home",
  "want to die",
];

export function detectCrisis(text: string, marketCode = "GB"): {
  detected: boolean;
  hotlines: HotlineInfo;
} {
  const lower = text.toLowerCase();
  const detected = CRISIS_TERMS.some((t) => lower.includes(t));
  return {
    detected,
    hotlines: CRISIS_HOTLINES[marketCode] ?? CRISIS_HOTLINES.GB,
  };
}

export interface ContactFlagResult {
  flagged: boolean;
  reasons: string[];
  redactedText: string;
}

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE_RE = /(?:\+?\d[\d\s\-().]{7,}\d)/g;
const HANDLE_RE = /(?:whatsapp|telegram|snapchat|instagram|discord)\s*(?:me\s*)?(?:[:@]|at|on)?\s*@?[a-z0-9_.-]{3,}/gi;
const SECRECY_RE = /(?:don'?t tell (?:your )?(?:parents|mom|mum|dad)|keep this (?:a )?secret|meet me privately)/gi;

export function scanForUnsafeContact(text: string): ContactFlagResult {
  const reasons: string[] = [];
  let redacted = text;

  if (text.match(EMAIL_RE)) {
    reasons.push("EMAIL");
    redacted = redacted.replace(EMAIL_RE, "[email blocked]");
  }
  if (text.match(PHONE_RE)) {
    reasons.push("PHONE");
    redacted = redacted.replace(PHONE_RE, "[phone blocked]");
  }
  if (text.match(HANDLE_RE)) {
    reasons.push("SOCIAL_HANDLE");
    redacted = redacted.replace(HANDLE_RE, "[off-platform handle blocked]");
  }
  if (text.match(SECRECY_RE)) {
    reasons.push("GROOMING_SIGNAL");
  }

  return {
    flagged: reasons.length > 0,
    reasons: Array.from(new Set(reasons)),
    redactedText: redacted,
  };
}
