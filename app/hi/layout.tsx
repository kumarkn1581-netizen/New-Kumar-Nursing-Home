import type { ReactNode } from "react";
import { languages } from "../lib/locale";
import "../globals.css";

export default function HindiLayout({ children }: { children: ReactNode }) {
  return <html lang={languages.hi.locale}><body>{children}</body></html>;
}
