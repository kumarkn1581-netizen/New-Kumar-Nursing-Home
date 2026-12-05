import Image from "next/image";
import type { Language } from "../lib/locale";
import { clinicStructuredData } from "../lib/seo";
import { siteCopy } from "../lib/site-copy";
import { clinic } from "../lib/visits";
import { AnnouncementBar } from "./announcement-bar";
import { ClinicLocation, Doctors, HoursAndServices, PatientAreas, Recognition } from "./clinic-details";
import { Icon, type IconName } from "./icons";
import { ScrollRevealMain } from "./scroll-reveal-main";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import { VisitPlanning } from "./visit-planning";

export function PublicHome({ lang }: { lang: Language }) {
  const { home, common, nav, location, faq, visit } = siteCopy[lang];
  const actions: { icon: IconName; title: string; caption: string; href: string }[] = [
    { icon: "calendar", title: common.request, caption: home.date, href: "#appointments" },
    { icon: "clock", title: home.checkHours, caption: home.afternoon, href: "#hours-and-services" },
    { icon: "pin", title: home.find, caption: location.street, href: "#contact" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicStructuredData(lang)).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip-link">{home.skip}</a>
      <AnnouncementBar lang={lang} />
      <SiteNav lang={lang} text={nav} bookLabel={common.book} />

      <ScrollRevealMain>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-visual">
            <Image className="hero-image" src="/images/care-hero.webp" fill sizes="100vw" alt={home.heroAlt} fetchPriority="high" />
          </div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-location"><Icon name="pin" size={17} /> {home.location}</div>
              <h1 id="hero-title">{home.heroLine}<br /><em>{home.heroAccent}</em></h1>
              <p>{home.intro}</p>
              <div className="hero-buttons">
                <a className="button button-mint" href="#appointments"><Icon name="calendar" size={19} /> {common.book}</a>
                <a className="button button-outline" href={"tel:" + clinic.phones[0].number}><Icon name="phone" size={18} /> {common.callReception}</a>
              </div>
            </div>
          </div>
        </section>

        <nav className="quick-actions container" aria-label={home.quick} data-scroll-reveal="">
          {actions.map(({ icon, title, caption, href }) => (
            <a className="quick-action" key={href} href={href}>
              <span className="icon-tile"><Icon name={icon} /></span>
              <span className="quick-action-copy"><strong>{title}</strong><span>{caption}</span></span>
              <Icon name="chevron" size={18} />
            </a>
          ))}
        </nav>

        <HoursAndServices lang={lang} />
        <Doctors lang={lang} />
        <PatientAreas lang={lang} />
        <VisitPlanning lang={lang} text={visit} />
        <Recognition lang={lang} />
        <ClinicLocation lang={lang} />

        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="container faq-inner" data-scroll-reveal="">
            <div><p className="eyebrow">{faq.label}</p><h2 id="faq-heading">{faq.title}</h2></div>
            <div className="faq-list">
              {faq.items.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}<Icon name="plus" size={20} /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </ScrollRevealMain>

      <SiteFooter lang={lang} />

      <a className="floating-whatsapp" href={clinic.whatsapp} target="_blank" rel="noreferrer" aria-label={home.whatsappLabel}>
        <Icon name="whatsapp" size={26} /><span>{common.whatsapp}</span>
      </a>
    </>
  );
}
