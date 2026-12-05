import Image from "next/image";
import type { Language } from "../lib/locale";
import { siteCopy } from "../lib/site-copy";
import { clinic } from "../lib/visits";
import { DoctorGallery } from "./doctor-gallery";
import { Icon } from "./icons";

const serviceIcons = [
  ["consultations", "heart"],
  ["diagnostics", "diagnostics"],
  ["access", "accessibility"],
  ["payments", "card"],
] as const;

export function HoursAndServices({ lang }: { lang: Language }) {
  const { hours, nav, common } = siteCopy[lang];
  return (
    <section className="hours-section container" id="hours-and-services" aria-labelledby="hours-title">
      <div className="section-intro" data-scroll-reveal="">
        <div><p className="eyebrow">{nav.hours}</p><h2 id="hours-title">{hours.heading} <em>{hours.accent}</em></h2></div>
        <p>{hours.intro}</p>
      </div>
      <div className="hours-layout">
        <div className="hours-card" data-scroll-reveal="">
          <div className="hours-block">
            <span className="icon-tile"><Icon name="clock" size={22} /></span>
            <div><h3>{hours.facility}</h3><p className="hours-value">{hours.open}</p><p className="hours-day">{hours.week}</p></div>
          </div>
          <div className="hours-block">
            <span className="icon-tile"><Icon name="calendar" size={22} /></span>
            <div><h3>{hours.opd}</h3><p className="hours-value">{hours.workingDays}</p><p className="hours-day">{hours.schedule}</p></div>
          </div>
          <div className="hours-token">
            <p>{hours.tokens}</p>
            <div className="hours-actions">
              <a className="button button-mint" href={"tel:" + clinic.phones[0].number}><Icon name="phone" size={17} /> {hours.call}</a>
              <a className="button button-outline" href={clinic.whatsapp} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={19} /> {common.whatsapp}</a>
            </div>
          </div>
        </div>
        <div className="hours-services" data-scroll-reveal="">
          <article className="hours-photo-note">
            <Image src="/images/opd-care.webp" alt={hours.photoAlt} width={206} height={206} />
            <div><h3>{hours.photoHeading}</h3><p>{hours.photoText}</p></div>
          </article>
          <div className="service-grid">
            {serviceIcons.map(([key, icon]) => {
              const [title, description] = hours[key];
              return (
                <article className="service-card" key={key}>
                  <span className="icon-tile"><Icon name={icon} /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Doctors({ lang }: { lang: Language }) {
  const { doctors, common, home, hours } = siteCopy[lang];
  return (
    <section className="doctors-section" id="doctors" aria-labelledby="doctors-title">
      <div className="container">
        <div className="doctors-lead" data-scroll-reveal="">
          <div>
            <p className="eyebrow">{doctors.label}</p>
            <h2 id="doctors-title">{doctors.heading} <em>{doctors.accent}</em></h2>
          </div>
          <div>
            <p className="doctors-description">{doctors.intro}</p>
            <div className="doctors-actions">
              <a className="button button-primary" href="#appointments"><Icon name="calendar" size={18} /> {common.request}</a>
              <a className="button button-secondary" href={"tel:" + clinic.phones[0].number} aria-label={common.callReception + " " + clinic.phones[0].label}>
                <Icon name="phone" size={17} /> {clinic.phones[0].label}
              </a>
            </div>
          </div>
        </div>

        <DoctorGallery lang={lang} text={doctors} />

        <div className="doctor-consultation" data-scroll-reveal="">
          <div className="consultation-feature">
            <Image src="/images/consultation-room-enhanced.webp" alt={doctors.photoAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1224px) 55vw, 610px" />
          </div>
          <div className="doctor-consultation-copy">
            <span className="icon-tile"><Icon name="doctor" size={24} /></span>
            <h3>{doctors.consultation}</h3>
            <p>{hours.photoText}</p>
            <a className="button button-mint" href="#hours-and-services"><Icon name="clock" size={18} /> {home.checkHours}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PatientAreas({ lang }: { lang: Language }) {
  const { patients, nav } = siteCopy[lang];
  return (
    <section className="patient-section" id="patient-areas" aria-labelledby="patient-area-title">
      <div className="container">
        <div className="section-intro" data-scroll-reveal="">
          <div><p className="eyebrow">{nav.patients}</p><h2 id="patient-area-title">{patients.heading} <em>{patients.accent}</em></h2></div>
          <p>{patients.intro}</p>
        </div>
        <div className="patient-area-grid">
          <figure className="patient-area-card" data-scroll-reveal="">
            <div className="patient-area-photo">
              <Image src="/images/patient-reception-area.webp" alt={patients.receptionAlt} fill sizes="(max-width: 760px) 100vw, 570px" />
            </div>
            <figcaption>
              <span className="icon-tile"><Icon name="clipboard" size={22} /></span>
              <div><h3>{patients.reception}</h3><p>{patients.receptionText}</p></div>
            </figcaption>
          </figure>
          <figure className="patient-area-card" data-scroll-reveal="">
            <div className="patient-area-photo">
              <Image src="/images/patient-waiting-area.webp" alt={patients.waitingAlt} fill sizes="(max-width: 760px) 100vw, 570px" />
            </div>
            <figcaption>
              <span className="icon-tile"><Icon name="clock" size={22} /></span>
              <div><h3>{patients.waiting}</h3><p>{patients.waitingText}</p></div>
            </figcaption>
          </figure>
        </div>
        <p className="patient-photo-note">{patients.photoNote}</p>
      </div>
    </section>
  );
}

export function Recognition({ lang }: { lang: Language }) {
  const { recognition } = siteCopy[lang];
  return (
    <section className="container recognition-section" id="recognition" aria-labelledby="recognition-title">
      <div className="section-intro" data-scroll-reveal="">
        <div><p className="eyebrow">{recognition.label}</p><h2 id="recognition-title">{recognition.heading} <em>{recognition.accent}</em></h2></div>
        <p>{recognition.intro}</p>
      </div>
      <div className="recognition-grid">
        <figure className="recognition-photo" data-scroll-reveal="">
          <Image src="/images/aarogya-ceremony.webp" alt={recognition.stageAlt} width={1280} height={960} sizes="(max-width: 760px) 100vw, 570px" />
          <figcaption>{recognition.stage}</figcaption>
        </figure>
        <figure className="recognition-photo" data-scroll-reveal="">
          <Image src="/images/aarogya-award.webp" alt={recognition.awardAlt} width={960} height={720} sizes="(max-width: 760px) 100vw, 570px" />
          <figcaption>{recognition.award}</figcaption>
        </figure>
      </div>
      <figure className="clinic-moment">
        <Image src="/images/clinic-moment.webp" alt={recognition.celebrationAlt} width={206} height={206} />
        <figcaption><strong>{recognition.celebration}</strong><span>{recognition.album}</span></figcaption>
      </figure>
    </section>
  );
}

export function ClinicLocation({ lang }: { lang: Language }) {
  const { location, common } = siteCopy[lang];
  const [primary, alternate] = clinic.phones;
  const methods = [
    { icon: "phone", title: location.primary, detail: primary.label, href: "tel:" + primary.number },
    { icon: "phone", title: location.alternate, detail: alternate.label, href: "tel:" + alternate.number },
    { icon: "whatsapp", title: location.whatsapp, detail: primary.label, href: clinic.whatsapp },
    { icon: "mail", title: location.email, detail: clinic.email, href: "mailto:" + clinic.email },
  ] as const;
  return (
    <section className="container location-section" id="contact" aria-labelledby="location-heading">
      <div className="section-intro" data-scroll-reveal="">
        <div><p className="eyebrow">{location.label}</p><h2 id="location-heading">{location.heading} <em>{location.accent}</em></h2></div>
        <p>{location.intro}</p>
      </div>
      <ul className="contact-methods" aria-label={location.contactMethods} data-scroll-reveal="">
        {methods.map(({ icon, title, detail, href }) => (
          <li key={href}>
            <a className="contact-method" href={href} target={icon === "whatsapp" ? "_blank" : undefined} rel={icon === "whatsapp" ? "noreferrer" : undefined}>
              <span className="icon-tile"><Icon name={icon} size={21} /></span>
              <span><span>{title}</span><strong>{detail}</strong></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="location-layout" data-scroll-reveal="">
        <div className="location-card">
          <figure className="location-image">
            <Image src="/images/nursing-home-exterior.webp" alt={location.photoAlt} fill sizes="(max-width: 760px) 100vw, 570px" />
            <figcaption className="location-caption">{location.photoNote}</figcaption>
          </figure>
          <div className="location-content">
            <div className="contact-item">
              <span className="icon-tile"><Icon name="pin" /></span>
              <div><h3>{location.name}</h3><address>{location.street}<br />{location.postal}</address></div>
            </div>
          </div>
        </div>
        <div className="location-card">
          <div className="map-visual"><iframe title={location.mapAlt} src={lang === "hi" ? clinic.mapEmbed + "&hl=hi" : clinic.mapEmbed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
          <div className="map-footer">
            <div><strong>{location.street}</strong><p>{location.postal}</p></div>
            <a className="button button-primary" href={clinic.maps} target="_blank" rel="noreferrer"><Icon name="pin" size={18} /> {location.openMap}</a>
          </div>
        </div>
      </div>
      <aside className="transport-card" aria-labelledby="transport-title">
        <Image src="/images/ambulance.webp" alt={location.ambulanceAlt} width={206} height={206} />
        <div><h3 id="transport-title">{location.ambulance}</h3><p>{location.ambulanceIntro}</p></div>
        <a className="button button-secondary" href={"tel:" + clinic.phones[0].number}><Icon name="phone" size={18} /> {common.callReception}</a>
      </aside>
    </section>
  );
}
