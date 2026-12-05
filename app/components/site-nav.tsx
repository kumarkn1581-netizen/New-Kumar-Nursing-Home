"use client";

import { useState } from "react";
import { languages, publicNavigation, type Language } from "../lib/locale";
import type { NavigationCopy } from "../lib/site-copy";
import { Brand, Icon } from "./icons";

export function SiteNav({ lang, text, bookLabel }: { lang: Language; text: NavigationCopy; bookLabel: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" id="home">
      <div className="container header-inner">
        <Brand lang={lang} />
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label={text.main}>
          {publicNavigation.map(({ href, key }) => <a key={href} href={href} onClick={() => setOpen(false)}>{text[key]}</a>)}
        </nav>
        <div className="header-tools">
          <div className="language-switch" role="group" aria-label={text.language}>
            {(["en", "hi"] as const).map((option) => (
              <a
                key={option}
                href={languages[option].path}
                lang={languages[option].locale}
                hrefLang={languages[option].locale}
                aria-current={option === lang ? "page" : undefined}
                onClick={(event) => { event.currentTarget.hash = window.location.hash; }}
              >
                {languages[option].label}
              </a>
            ))}
          </div>
          <a href="#appointments" className="button button-primary header-booking"><Icon name="calendar" size={18} /> {bookLabel}</a>
          <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-controls="site-nav" aria-expanded={open} aria-label={open ? text.close : text.open}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
