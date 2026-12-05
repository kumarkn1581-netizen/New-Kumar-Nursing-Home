export type Language = "en" | "hi";

export const languages = {
  en: { label: "English", locale: "en-IN", path: "/", brand: ["New Kumar", "Nursing Home"], home: "New Kumar Nursing Home, home" },
  hi: { label: "हिन्दी", locale: "hi-IN", path: "/hi", brand: ["न्यू कुमार", "नर्सिंग होम"], home: "न्यू कुमार नर्सिंग होम, मुख्य पृष्ठ" },
} as const;

export const publicNavigation = [
  { href: "#hours-and-services", key: "hours" },
  { href: "#doctors", key: "doctors" },
  { href: "#patient-areas", key: "patients" },
  { href: "#appointments", key: "appointments" },
  { href: "#recognition", key: "events" },
  { href: "#contact", key: "contact" },
] as const;

export const policyLabels = {
  en: { privacy: "Privacy Policy", terms: "Terms & Conditions" },
  hi: { privacy: "गोपनीयता नीति", terms: "नियम और शर्तें" },
} as const;
