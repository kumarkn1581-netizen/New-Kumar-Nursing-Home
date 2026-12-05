import Link from "next/link";
import type { ReactNode } from "react";
import { languages, type Language } from "../lib/locale";

const paths = {
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  diagnostics: <><path d="M3 12h4l2.7-6 4.1 12 2.4-6H21"/><path d="M4 5h3m10 14h3"/></>,
  doctor: <><circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2m-9-3h4m-2-2v4"/></>,
  accessibility: <><circle cx="11" cy="4" r="1.5"/><path d="M11 8v6h5l3 5 2-1m-10-8h5m-8 1a5 5 0 1 0 7 7"/></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/></>,
  award: <><circle cx="12" cy="9" r="5"/><path d="m8.5 13-2 8 5.5-3 5.5 3-2-8"/></>,
  whatsapp: <path fill="currentColor" stroke="none" d="M12.04 2a9.92 9.92 0 0 0-8.58 14.9L2.05 22l5.22-1.37A9.95 9.95 0 1 0 12.04 2Zm0 18.2a8.18 8.18 0 0 1-4.19-1.15l-.3-.18-3.1.82.83-3.02-.2-.31a8.23 8.23 0 1 1 6.96 3.84Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.8-.22-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.24a7.46 7.46 0 0 1-1.38-1.72c-.15-.25-.02-.38.1-.51l.37-.43c.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43l-.48-.01c-.17 0-.44.06-.67.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.39 1.01 2.56.13.16 1.75 2.66 4.24 3.74.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.08 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z"/>,
  pin: <><path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.8-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-7.8A2 2 0 0 1 5.7 3h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.9l-1.2 1.2a14 14 0 0 0 5.1 5.1l1.2-1.2a2 2 0 0 1 1.9-.5l2.8.4a2 2 0 0 1 1.7 2.5Z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 6 2 2 4-4"/></>,
  heart: <path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4l1.4 1.4L12 22l7.4-7.6 1.4-1.4a5.2 5.2 0 0 0 0-7.4Z"/>,
  clipboard: <><rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/></>,
  followUp: <><path d="M3 12a9 9 0 1 1 2.6 6.4M3 12V6m0 6h6m3-5v5l3 2"/></>,
  message: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.3 9.3 0 0 1-3.8-.8L3 21l1.8-4.4A8 8 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  left: <path d="m15 18-6-6 6-6"/>,
  expand: <path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  facebook: <path d="M15.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8H19V2.4a19 19 0 0 0-2.7-.2c-2.7 0-4.5 1.6-4.5 4.6v2.7H9V13h2.8v9"/>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function Brand({ lang = "en" }: { lang?: Language }) {
  const language = languages[lang];
  return (
    <Link className="brand" href={language.path} aria-label={language.home}>
      <span className="brand-icon" aria-hidden="true">
        <svg width="31" height="31" viewBox="0 0 32 32" fill="none">
          <path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7V6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M10 16h3l1.6-3 2.5 6 1.6-3H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="brand-text"><strong>{language.brand[0]}</strong><span>{language.brand[1]}</span></span>
    </Link>
  );
}
