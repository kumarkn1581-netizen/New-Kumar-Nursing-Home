"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendAppointmentEmail } from "../lib/appointment-email";
import { policyLabels, type Language } from "../lib/locale";
import { pagePath } from "../lib/public-routes";
import type { VisitCopy } from "../lib/site-copy";
import { clinic, formatVisitDate, indiaDate, readAppointmentDetails, visitTimes, visitTypes, type VisitType } from "../lib/visits";
import { Icon, type IconName } from "./icons";

const visitIcons: Record<VisitType, IconName> = {
  "First visit": "clipboard",
  "Follow-up visit": "followUp",
  "General enquiry": "message",
};

export function VisitPlanning({ lang, text }: { lang: Language; text: VisitCopy }) {
  const [visitType, setVisitType] = useState<VisitType | "">("");
  const [confirmation, setConfirmation] = useState<{ id: string; date: string }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const appointmentId = useRef<string | null>(null);
  const confirmationHeading = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);

  useEffect(() => {
    if (confirmation) confirmationHeading.current?.focus();
  }, [confirmation]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const invalid = form.querySelector<HTMLInputElement | HTMLSelectElement>("input:invalid, select:invalid");
    if (invalid) {
      setError(invalid.validity.valueMissing ? text.errors.required : invalid.name === "date" ? text.errors.date : text.errors.name);
      invalid.focus();
      return;
    }

    const result = readAppointmentDetails(new FormData(form));
    if (result.error) {
      setError(text.errors[result.error]);
      form.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${result.field}"]`)?.focus();
      return;
    }

    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      // An unchanged retry keeps the same ID if the first delivery was accepted before a timeout.
      const id = appointmentId.current ??= `NK-${crypto.randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase()}`;
      if (!(await sendAppointmentEmail(id, result.details))) {
        setError(text.errors.send);
        return;
      }
      setConfirmation({ id, date: result.details.date });
    } catch {
      setError(text.errors.send);
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  function chooseVisit(type: VisitType) {
    if (submitting.current) return;
    appointmentId.current = null;
    setConfirmation(undefined);
    setError("");
    setVisitType(type);
  }

  const steps = [
    { icon: "calendar", title: text.dateStep, detail: text.dateStepText },
    { icon: "phone", title: text.callStep, detail: text.callStepText },
  ] as const;

  return (
    <>
      <section className="visit-section container" id="plan-your-visit" aria-labelledby="visit-heading">
        <div className="section-intro" data-scroll-reveal="">
          <div><p className="eyebrow">{text.plan}</p><h2 id="visit-heading">{text.heading} <em>{text.accent}</em></h2></div>
          <p>{text.intro}</p>
        </div>
        <div className="visit-grid">
          {visitTypes.map((type) => {
            const { label, description, action } = text.options[type];
            return (
              <article className="visit-card" key={type} data-scroll-reveal="">
                <span className="icon-tile"><Icon name={visitIcons[type]} /></span>
                <h3>{label}</h3>
                <p>{description}</p>
                {type === "General enquiry"
                  ? <a href={"tel:" + clinic.phones[0].number}>{action}</a>
                  : <a href="#appointments" onClick={() => chooseVisit(type)}>{action}</a>}
              </article>
            );
          })}
        </div>
      </section>

      <section className="appointment-section" id="appointments" aria-labelledby="appointment-heading">
        <div className="container appointment-layout">
          <div className="appointment-intro" data-scroll-reveal="">
            <p className="eyebrow">{text.appointments}</p>
            <h2 id="appointment-heading">{text.appointmentHeading} <em>{text.appointmentAccent}</em></h2>
            <div className="appointment-steps">
              {steps.map(({ icon, title, detail }) => (
                <div className="appointment-step" key={icon}>
                  <span><Icon name={icon} size={21} /></span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </div>
              ))}
            </div>
            <div className="appointment-call">
              <span>{text.bookByPhone}</span>
              <a href={"tel:" + clinic.phones[0].number}>{clinic.phones[0].label}</a>
            </div>
          </div>

          <div className="appointment-card" data-scroll-reveal="">
            {confirmation ? (
              <div className="confirmation">
                <span className="icon-tile"><Icon name="check" size={27} /></span>
                <h3 ref={confirmationHeading} tabIndex={-1}>{text.sent}</h3>
                <p>{text.sentBefore} <strong>{formatVisitDate(confirmation.date, lang)}</strong>{lang === "hi" ? "। " : ". "}{text.nextStep}</p>
                <p className="confirmation-reference">{text.appointmentId} <strong>{confirmation.id}</strong></p>
                <button className="button button-secondary" type="button" onClick={() => { appointmentId.current = null; setVisitType(""); setConfirmation(undefined); }}>{text.another}</button>
              </div>
            ) : (
              <form method="post" noValidate onSubmit={submit} onChange={() => { appointmentId.current = null; if (error) setError(""); }}>
                <h3>{text.details}</h3>
                <p className="form-intro">{text.required}</p>
                <p className="form-privacy">{text.privacyNotice} <Link href={pagePath(lang, "privacy")}>{policyLabels[lang].privacy}</Link></p>
                <fieldset disabled={busy} className="form-grid">
                  <label>{text.name}<input required name="name" autoComplete="name" placeholder={text.namePlaceholder} minLength={2} maxLength={80} /></label>
                  <label>{text.mobile}<input required name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={text.mobileExample} maxLength={22} aria-describedby="phone-format" /></label>
                  <span className="sr-only" id="phone-format">{text.phoneHint}</span>
                  <label className="full-field">{text.visitType}
                    <span className="select-wrap">
                      <select required name="visitType" value={visitType} onChange={(event) => setVisitType(event.target.value as VisitType)}>
                        <option value="" disabled>{text.selectVisit}</option>
                        {visitTypes.map((type) => <option value={type} key={type}>{text.options[type].label}</option>)}
                      </select>
                      <Icon name="down" size={16} />
                    </span>
                  </label>
                  <label>{text.preferredDate}<input required name="date" type="date" onFocus={(event) => { event.currentTarget.min = indiaDate.format(new Date()); }} /></label>
                  <label>{text.preferredTime}
                    <span className="select-wrap">
                      <select name="time" defaultValue="Any time">
                        {visitTimes.map((time) => <option value={time} key={time}>{text.times[time]}</option>)}
                      </select>
                      <Icon name="down" size={16} />
                    </span>
                  </label>
                </fieldset>
                {error && <p role="alert" className="form-error">{error}</p>}
                <button disabled={busy} className="button button-primary submit-button" type="submit"><Icon name="calendar" size={19} /> {busy ? text.sending : text.send}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
