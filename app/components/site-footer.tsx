import Link from "next/link";
import { languages, policyLabels, publicNavigation, type Language } from "../lib/locale";
import { pagePath, type Policy } from "../lib/public-routes";
import { siteCopy } from "../lib/site-copy";
import { clinic } from "../lib/visits";
import { Brand, Icon } from "./icons";

export function SiteFooter({ lang, policy }: { lang: Language; policy?: Policy }) {
  const { common, nav, location } = siteCopy[lang];
  const homePath = policy ? languages[lang].path : "";

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div><Brand lang={lang} /><p>{location.street}, {location.postal}</p></div>
        <nav aria-label={nav.footer}>
          {publicNavigation.map(({ href, key }) => <a href={homePath + href} key={href}>{nav[key]}</a>)}
          <a className="footer-facebook" href={clinic.facebook} target="_blank" rel="noreferrer"><Icon name="facebook" size={17} /> {common.facebook}</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {location.name}</span>
        <nav aria-label={lang === "hi" ? "वेबसाइट की नीतियाँ" : "Website policies"}>
          {(["privacy", "terms"] as const).map((item) => (
            <Link key={item} href={pagePath(lang, item)} aria-current={item === policy ? "page" : undefined}>{policyLabels[lang][item]}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
