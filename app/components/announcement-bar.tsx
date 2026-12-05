import type { Language } from "../lib/locale";
import { siteCopy } from "../lib/site-copy";
import { clinic } from "../lib/visits";
import { Icon } from "./icons";

export function AnnouncementBar({ lang }: { lang: Language }) {
  const { announcement, location } = siteCopy[lang];
  const items = [
    ["clock", announcement.facility],
    ["calendar", announcement.opd],
    ["phone", announcement.tokens],
    ["pin", location.announcement],
  ] as const;

  return (
    <aside className="announcement" aria-label={announcement.region}>
      <div className="container announcement-inner">
        <span className="announcement-label">{announcement.label}</span>
        <div className="announcement-viewport" tabIndex={0} role="group" aria-label={announcement.label}>
          <div className="announcement-track">
            {[false, true].map((copy) => (
              <ul className="announcement-sequence" key={String(copy)} aria-hidden={copy || undefined}>
                {items.map(([icon, label]) => <li key={icon}><Icon name={icon} size={16} /> {label}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <a className="announcement-phone" href={"tel:" + clinic.phones[0].number}><Icon name="phone" size={15} /> {clinic.phones[0].label}</a>
      </div>
    </aside>
  );
}
