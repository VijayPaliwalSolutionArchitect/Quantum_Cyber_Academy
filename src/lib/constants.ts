export type CurrencyCode = "GBP" | "USD" | "AUD" | "INR";
export type UserRole = "STUDENT" | "TUTOR" | "ADMIN";
export type AudienceType = "SCHOOL" | "UNIVERSITY" | "PROFESSIONAL";
export type AgeGroup = "AGE_10_13" | "AGE_14_17" | "ADULT_18_PLUS";
export type CourseStatus = "DRAFT" | "UPCOMING" | "PUBLISHED" | "ARCHIVED";
export type EnquiryStage =
  | "NEW"
  | "CONTACTED"
  | "DISCOVERY_BOOKED"
  | "PROPOSAL"
  | "ENROLLED"
  | "QUALIFIED"
  | "CONSULTATION"
  | "CONVERTED"
  | "LOST";

export const SITE = {
  name: "Quantum Cyber Academy",
  shortName: "QCA",
  tagline: "Think Deeper. Learn Smarter. Build the Future.",
  operator: "SHIVAM ITCS",
  relationship: "Independent academy, operated by SHIVAM ITCS.",
  defaultUrl: process.env.APP_URL || "http://localhost:3000",
  contactEmail: "hello@quantumcyberacademy.example",
};

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; label: string; locale: string }
> = {
  GBP: { symbol: "£", label: "GBP (£)", locale: "en-GB" },
  USD: { symbol: "$", label: "USD ($)", locale: "en-US" },
  AUD: { symbol: "A$", label: "AUD (A$)", locale: "en-AU" },
  INR: { symbol: "₹", label: "INR (₹)", locale: "en-IN" },
};

export const COMMON_TIMEZONES = [
  { value: "Europe/London", label: "UK — London (GMT/BST)" },
  { value: "America/New_York", label: "USA — Eastern (ET)" },
  { value: "America/Chicago", label: "USA — Central (CT)" },
  { value: "America/Los_Angeles", label: "USA — Pacific (PT)" },
  { value: "Australia/Sydney", label: "Australia — Sydney (AEST/AEDT)" },
  { value: "Australia/Melbourne", label: "Australia — Melbourne (AEST/AEDT)" },
  { value: "Australia/Perth", label: "Australia — Perth (AWST)" },
  { value: "Asia/Kolkata", label: "India — IST" },
  { value: "Asia/Singapore", label: "Singapore — SGT" },
  { value: "UTC", label: "UTC" },
];

export const CURRICULUM_LABELS: Record<string, string> = {
  UK_KS2_KS3: "UK · KS2 / KS3",
  UK_GCSE: "UK · GCSE",
  UK_ALEVEL: "UK · A-Level",
  US_MIDDLE: "USA · Middle School",
  US_HIGH: "USA · High School",
  US_AP: "USA · AP / College",
  AU_Y5_Y10: "AU · Years 5–10",
  AU_HSC: "AU · HSC",
  AU_VCE: "AU · VCE",
  AU_ATAR: "AU · ATAR",
  FOUNDATION_5_8: "Foundation · Classes 5–8",
  FOUNDATION_9_10: "Academic · Classes 9–10",
  GLOBAL: "Global / Open",
};

export const AUDIENCE_LABELS: Record<string, string> = {
  SCHOOL: "School Students",
  UNIVERSITY: "University Students",
  PROFESSIONAL: "Professionals",
};

export const LEVEL_LABELS: Record<string, string> = {
  SCHOOL: "School",
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
  ALL_LEVELS: "All Levels",
};

export const FORMAT_LABELS: Record<string, string> = {
  RECORDED: "Recorded",
  LIVE: "Live",
  RECORDED_LIVE: "Recorded + Live",
  COHORT: "Cohort",
  MENTORING: "Live Mentoring",
};

export const ENQUIRY_STAGES: EnquiryStage[] = [
  "NEW",
  "CONTACTED",
  "DISCOVERY_BOOKED",
  "PROPOSAL",
  "ENROLLED",
  "LOST",
];
