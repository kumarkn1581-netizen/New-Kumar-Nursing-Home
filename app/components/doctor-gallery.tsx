"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { doctorPhotoSrc, doctors, type DoctorPhoto } from "../lib/doctor-photos";
import type { Language } from "../lib/locale";
import type { siteCopy } from "../lib/site-copy";
import { Icon } from "./icons";

type GalleryProps = {
  lang: Language;
  text: (typeof siteCopy)["en"]["doctors"];
};

export function DoctorGallery({ lang, text }: GalleryProps) {
  const [selection, setSelection] = useState<{ doctorIndex: number; photoIndex: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const open = selection !== null;

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
  }, [open]);

  const active = selection && doctors[selection.doctorIndex];
  const photo = active && selection ? active.photos[selection.photoIndex] : null;

  function advance(direction: number) {
    setSelection((current) => {
      if (!current) return null;
      const count = doctors[current.doctorIndex].photos.length;
      return { ...current, photoIndex: (current.photoIndex + direction + count) % count };
    });
  }

  function photoLabel(name: string, image: DoctorPhoto) {
    return text.openPhoto + " · " + name + " · " + image.caption[lang];
  }

  return (
    <>
      <nav className="doctor-jump" aria-label={text.directory}>
        {doctors.map((doctor) => <a href={"#doctor-" + doctor.id} key={doctor.id}>{doctor.name[lang]}</a>)}
      </nav>
      <div className="doctor-profiles">
        {doctors.map((doctor, doctorIndex) => {
          const [cover, ...extra] = doctor.photos;
          const name = doctor.name[lang];
          const specialty = doctor.specialty ? text.specialties[doctor.specialty] : undefined;
          const work: string | undefined = doctor.work?.[lang] ?? specialty?.work;
          const qualifications = typeof doctor.qualifications === "string" ? doctor.qualifications : doctor.qualifications[lang];
          const sectionId = "doctor-" + doctor.id;
          return (
            <section className={cover ? "doctor-profile" : "doctor-profile doctor-profile--text-only"} id={sectionId} key={doctor.id} aria-labelledby={sectionId + "-name"} data-scroll-reveal="">
              {cover ? (
                <button className="doctor-cover" type="button" aria-label={photoLabel(name, cover)}
                  onClick={(event) => { opener.current = event.currentTarget; setSelection({ doctorIndex, photoIndex: 0 }); }}>
                  <Image src={doctorPhotoSrc(cover)} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1224px) 43vw, 495px" style={{ objectPosition: cover.position }} />
                  <span className="doctor-enlarge"><Icon name="expand" size={20} /></span>
                </button>
              ) : (
                <div className="doctor-profile-symbol" aria-hidden="true"><span className="icon-tile"><Icon name="doctor" size={30} /></span></div>
              )}
              <div className="doctor-profile-info">
                {specialty?.role && <p className="doctor-specialty">{specialty.role}</p>}
                <h3 id={sectionId + "-name"}>{name}</h3>
                <p className="doctor-qualification">
                  {qualifications}
                  {doctor.additionalCredentials && <><br />{doctor.additionalCredentials}</>}
                </p>
                {work && <p className="doctor-work">{work}</p>}
                {doctor.credentials && (
                  <dl className="doctor-credentials">
                    {doctor.credentials.map(({ label, value }) => (
                      <div key={label}>
                        <dt>{text.credentialLabels[label]}</dt>
                        <dd>{typeof value === "string" ? value : value[lang]}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {extra.length > 0 && (
                  <div className="doctor-thumbnails">
                    {extra.map((image, index) => (
                      <button className="doctor-thumbnail" type="button" key={image.file} aria-label={photoLabel(name, image)}
                        onClick={(event) => { opener.current = event.currentTarget; setSelection({ doctorIndex, photoIndex: index + 1 }); }}>
                        <Image src={doctorPhotoSrc(image)} alt="" fill sizes="(max-width: 440px) 68px, 87px" style={{ objectPosition: image.position }} />
                        <span className="doctor-thumbnail-icon"><Icon name="expand" size={12} /></span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <dialog ref={dialog} className="doctor-viewer" aria-labelledby="doctor-viewer-name"
        onClose={() => { setSelection(null); opener.current?.focus({ preventScroll: true }); }}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (!active || active.photos.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            advance(event.key === "ArrowRight" ? 1 : -1);
          }
        }}>
        {active && photo && selection && (
          <div className="doctor-viewer-inner">
            <div className="doctor-viewer-heading">
              <h3 id="doctor-viewer-name">{active.name[lang]}</h3>
              <button type="button" ref={closeButton} aria-label={text.close} onClick={() => dialog.current?.close()}><Icon name="close" size={22} /></button>
            </div>
            <div className="doctor-viewer-image">
              <Image src={doctorPhotoSrc(photo)} alt={active.name[lang] + " · " + photo.caption[lang]} fill sizes="(max-width: 760px) 94vw, 760px" />
            </div>
            <div className="doctor-viewer-footer">
              <p aria-live="polite">{photo.caption[lang]}</p>
              {active.photos.length > 1 && (
                <div className="doctor-viewer-controls">
                  <button type="button" aria-label={text.prev} onClick={() => advance(-1)}><Icon name="left" size={20} /></button>
                  <span>{selection.photoIndex + 1} / {active.photos.length}</span>
                  <button type="button" aria-label={text.next} onClick={() => advance(1)}><Icon name="chevron" size={20} /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
