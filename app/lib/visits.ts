import { languages, type Language } from "./locale";

export const visitTypes = ["First visit", "Follow-up visit", "General enquiry"] as const;
export const visitTimes = ["Any time", "Morning", "Afternoon"] as const;

export type VisitType = (typeof visitTypes)[number];
export type VisitTime = (typeof visitTimes)[number];
export type AppointmentDetails = {
  name: string;
  phone: string;
  visitType: VisitType;
  date: string;
  time: VisitTime;
};

export const indiaDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function readAppointmentDetails(form: FormData) {
  const name = String(form.get("name") ?? "").trim();
  const rawPhone = String(form.get("phone") ?? "");
  const phone = rawPhone.replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966))
    .replace(/[\s()-]/g, "")
    .replace(/^(?:\+91|0)(?=\d{10}$)/, "");
  const visitType = visitTypes.find((type) => type === form.get("visitType"));
  const time = visitTimes.find((option) => option === form.get("time"));
  const date = String(form.get("date") ?? "");

  if (name.length < 2 || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) return { field: "name", error: "name" } as const;
  if (rawPhone.length > 22 || !/^[6-9]\d{9}$/.test(phone)) return { field: "phone", error: "phone" } as const;
  if (!visitType || !time) return { field: visitType ? "time" : "visitType", error: "options" } as const;

  const timestamp = Date.parse(date + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < indiaDate.format(new Date()) ||
      !Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) {
    return { field: "date", error: "date" } as const;
  }

  return { details: { name, phone, visitType, date, time } };
}

const displayDateOptions: Intl.DateTimeFormatOptions = {
  timeZone: "UTC",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
};
const displayDate = {
  en: new Intl.DateTimeFormat(languages.en.locale, displayDateOptions),
  hi: new Intl.DateTimeFormat(languages.hi.locale, displayDateOptions),
};

export function formatVisitDate(date: string, lang: Language = "en") {
  return displayDate[lang].format(new Date(date + "T00:00:00Z"));
}

const mapQuery = "New Kumar Nursing Home, Main Road, Naubatpur, Patna, Bihar 801109";
const primaryPhone = { number: "+919304220722", label: "+91 93042 20722" };

export const clinic = {
  name: "New Kumar Nursing Home",
  address: "Main Road, Naubatpur, Patna, Bihar 801109",
  email: "kumarkn1581@gmail.com",
  phones: [
    primaryPhone,
    { number: "+919835465995", label: "+91 98354 65995" },
  ],
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery),
  mapEmbed: "https://maps.google.com/maps?z=16&output=embed&q=" + encodeURIComponent(mapQuery),
  whatsapp: "https://wa.me/" + primaryPhone.number.slice(1),
  facebook: "https://www.facebook.com/p/New-kumar-nursing-home-naubatpur-100064175525266/",
};
