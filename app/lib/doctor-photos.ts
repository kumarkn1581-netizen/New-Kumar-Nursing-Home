import type { Language } from "./locale";

type Localized = Record<Language, string>;

export type DoctorPhoto = {
  file: string;
  caption: Localized;
  position?: string;
};

type Credential = {
  label: "role" | "expertise" | "training" | "academicPosition" | "achievement" | "registration";
  value: Localized | string;
};

type Doctor = {
  id: string;
  name: Localized;
  specialty?: "obgyn" | "surgery" | "anaesthesia" | "pediatrics";
  qualifications: Localized | string;
  additionalCredentials?: string;
  credentials?: Credential[];
  work?: Localized;
  photos: DoctorPhoto[];
};

export const doctors: Doctor[] = [
  {
    id: "birendra-kumar",
    name: { en: "Dr. Birendra Kumar", hi: "डॉ. बिरेन्द्र कुमार" },
    specialty: "surgery",
    qualifications: "M.B.B.S. (Pat), M.S.",
    work: {
      en: "General surgical consultations, obstetrics and gynaecology-related surgical consultations, and laparoscopic surgery.",
      hi: "सामान्य शल्य चिकित्सा और प्रसूति एवं स्त्री रोग से जुड़ी सर्जरी के लिए परामर्श, तथा लैप्रोस्कोपिक सर्जरी।",
    },
    credentials: [
      { label: "role", value: { en: "Consultant Surgeon (Obs/Gynae)", hi: "परामर्शदाता सर्जन (प्रसूति एवं स्त्री रोग)" } },
      { label: "expertise", value: { en: "Laparoscopic Surgeon", hi: "लैप्रोस्कोपिक सर्जन" } },
      { label: "training", value: { en: "Trained at AIIMS", hi: "एम्स में प्रशिक्षित" } },
      { label: "registration", value: "22244/BMC" },
    ],
    photos: [
      { file: "birendra-kumar-desk-portrait", caption: { en: "Desk portrait", hi: "अपने कक्ष में" }, position: "center 40%" },
      { file: "birendra-kumar-consultation", caption: { en: "Consultation", hi: "मरीज़ के परामर्श के दौरान" }, position: "60% center" },
    ],
  },
  {
    id: "sushma-kumari",
    name: { en: "Dr. Sushma Kumari", hi: "डॉ. सुषमा कुमारी" },
    qualifications: "M.B.B.S. (Pat), Hons.",
    additionalCredentials: "DNB-1",
    credentials: [{ label: "registration", value: "25111/BMC" }],
    photos: [{ file: "sushma-kumari-desk-portrait", caption: { en: "Desk portrait", hi: "अपने कक्ष में" }, position: "center 39%" }],
  },
  {
    id: "jahnavi-singh",
    name: { en: "Dr. Jahnavi Singh", hi: "डॉ. जाह्नवी सिंह" },
    specialty: "obgyn",
    qualifications: "M.B.B.S., M.S. (Obs./Gynae.)",
    work: {
      en: "Obstetrics and gynaecology consultations, including pregnancy and women’s reproductive health, with ultrasound services.",
      hi: "गर्भावस्था और महिलाओं के प्रजनन स्वास्थ्य सहित प्रसूति एवं स्त्री रोग से जुड़े परामर्श तथा अल्ट्रासाउंड सेवाएँ।",
    },
    credentials: [
      { label: "role", value: { en: "Consultant Obstetrician / Gynaecologist", hi: "परामर्शदाता प्रसूति एवं स्त्री रोग विशेषज्ञ" } },
      { label: "expertise", value: { en: "Laparoscopic surgery", hi: "लैप्रोस्कोपिक सर्जरी" } },
      { label: "academicPosition", value: { en: "Assistant Professor, NSMCH, Bihta, Patna", hi: "सहायक प्राध्यापक, एनएसएमसीएच, बिहटा, पटना" } },
      { label: "registration", value: "57064/BMC" },
    ],
    photos: [
      { file: "jahnavi-singh-ultrasound-closeup", caption: { en: "Ultrasound close-up", hi: "अल्ट्रासाउंड के पास" }, position: "70% center" },
      { file: "jahnavi-singh-ultrasound-portrait", caption: { en: "Ultrasound portrait", hi: "अल्ट्रासाउंड कक्ष में" } },
      { file: "jahnavi-singh-ultrasound-side-view", caption: { en: "Ultrasound side view", hi: "अल्ट्रासाउंड मशीन के साथ" } },
      { file: "jahnavi-singh-clinic-room", caption: { en: "Clinic room", hi: "जाँच कक्ष में" }, position: "64% center" },
    ],
  },
  {
    id: "abhinav-prakash",
    name: { en: "Dr. Abhinav Prakash", hi: "डॉ. अभिनव प्रकाश" },
    specialty: "surgery",
    qualifications: "M.B.B.S., M.S.",
    additionalCredentials: "MCh. CTVS",
    work: {
      en: "Expertise in general surgery and cardiothoracic and vascular surgery (CTVS).",
      hi: "सामान्य शल्य चिकित्सा तथा हृदय, वक्ष एवं रक्तवाहिका शल्य चिकित्सा (CTVS) में विशेषज्ञता।",
    },
    credentials: [
      { label: "role", value: { en: "Surgeon CTVS, IGIMS Patna", hi: "CTVS सर्जन, आईजीआईएमएस पटना" } },
      { label: "achievement", value: { en: "Gold Medalist", hi: "स्वर्ण पदक विजेता" } },
    ],
    photos: [
      { file: "abhinav-prakash-blue-scrubs", caption: { en: "Portrait in blue scrubs", hi: "नीले मेडिकल परिधान में" }, position: "center 24%" },
    ],
  },
  {
    id: "Subodh-Kumar",
    name: { en: "Dr. Subodh Kumar", hi: "डॉ. सुबोध कुमार" },
    specialty: "pediatrics",
    qualifications: "M.B.B.S., D.C.H. (PEDS.)",
    additionalCredentials: "P.M.C.H. (Patna) PGPN (BOSTON)",
    credentials: [{ label: "registration", value: "43223" }],
    photos: [
      { file: "subodh-blue-scrubs", caption: { en: "Portrait in White scrubs", hi: "सफ़ेद मेडिकल परिधान में" }, position: "center 4%" },
    ],
  },
  {
    id: "jp-singh",
    name: { en: "Dr. J. P. Singh", hi: "डॉ. जे. पी. सिंह" },
    specialty: "anaesthesia",
    qualifications: { en: "MBBS, MD", hi: "एमबीबीएस, एमडी" },
    photos: [],
  },
  {
    id: "manish-kumar",
    name: { en: "Dr. Manish Kumar", hi: "डॉ. मनीष कुमार" },
    specialty: "anaesthesia",
    qualifications: { en: "MBBS, MD", hi: "एमबीबीएस, एमडी" },
    photos: [{ file: "manish-kumar-hospital-portrait", caption: { en: "Hospital portrait", hi: "अस्पताल में" }, position: "center 27%" }],
  },
];

export function doctorPhotoSrc(photo: DoctorPhoto) {
  return "/images/doctors/" + photo.file + ".webp";
}
