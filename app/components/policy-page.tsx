import type { Metadata } from "next";
import Link from "next/link";
import { languages, policyLabels, type Language } from "../lib/locale";
import { policyCopy } from "../lib/policy-copy";
import { pagePath, type Policy } from "../lib/public-routes";
import { pageAlternates } from "../lib/seo";
import { siteCopy } from "../lib/site-copy";
import { clinic } from "../lib/visits";
import { Brand, Icon } from "./icons";
import { SiteFooter } from "./site-footer";

export function policyMetadata(lang: Language, policy: Policy): Metadata {
  return {
    title: `${policyLabels[lang][policy]} | ${siteCopy[lang].location.name}`,
    description: policyCopy[lang][policy].intro,
    alternates: pageAlternates(lang, policy),
  };
}

export function PolicyPage({ lang, policy }: { lang: Language; policy: Policy }) {
  const { intro, sections, contact } = policyCopy[lang][policy];
  const { home, nav, location } = siteCopy[lang];
  const phone = clinic.phones[0];

  return (
    <>
      <a href="#main" className="skip-link">{home.skip}</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand lang={lang} />
          <div className="language-switch" role="group" aria-label={nav.language}>
            {(["en", "hi"] as const).map((option) => (
              <Link
                key={option}
                href={pagePath(option, policy)}
                lang={languages[option].locale}
                hrefLang={languages[option].locale}
                aria-current={option === lang ? "page" : undefined}
              >
                {languages[option].label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main id="main">
        <div className="policy-hero">
          <div className="container policy-width">
            <Link className="policy-home" href={languages[lang].path}><Icon name="left" size={16} />{lang === "hi" ? "मुख्य पृष्ठ" : "Back to home"}</Link>
            <h1>{policyLabels[lang][policy]}</h1>
            <p>{intro}</p>
          </div>
        </div>

        <div className="container policy-width policy-content">
          {sections.map(({ heading, text }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
          <section className="policy-contact">
            <h2>{contact}</h2>
            <address>
              <p>{location.name}<br />{location.street}, {location.postal}</p>
              <a href={"mailto:" + clinic.email}><Icon name="mail" size={17} />{clinic.email}</a>
              <a href={"tel:" + phone.number}><Icon name="phone" size={17} />{phone.label}</a>
            </address>
          </section>
        </div>
      </main>
      <SiteFooter lang={lang} policy={policy} />
    </>
  );
}
