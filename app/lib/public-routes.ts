import { languages, type Language } from "./locale";

const policySlugs = {
  privacy: "privacy-policy",
  terms: "terms-and-conditions",
} as const;

export type Policy = keyof typeof policySlugs;
export const publicPages = ["home", "privacy", "terms"] as const;
type PublicPage = (typeof publicPages)[number];

export function pagePath(lang: Language, page: PublicPage) {
  if (page === "home") return languages[lang].path;
  const prefix = lang === "en" ? "" : languages[lang].path;
  return `${prefix}/${policySlugs[page]}`;
}
