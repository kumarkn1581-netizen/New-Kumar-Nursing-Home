import type { ReactNode } from "react";
import { languages } from "../lib/locale";
import "../globals.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <html lang={languages.en.locale}><body>{children}</body></html>;
}
