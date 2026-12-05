import type { Language } from "./locale";

type Localized = Record<Language, string>;

export type DoctorPhoto = {
  file: string;
  caption: Localized;
  position?: string;
};

type Doctor = {
  id: string;
  name: Localized;
  specialty: "obgyn" | "surgery" | "anaesthesia" | "pediatrics";
  degree: "md" | "dnb" | "ms" | "dch";
  additionalCredentials?: string;
  photos: DoctorPhoto[];
};

export const doctors: Doctor[] = [
  {
    id: "birendra-kumar",
    name: { en: "Dr. Birendra Kumar", hi: "डॉ. बिरेन्द्र कुमार" },
    specialty: "obgyn",
    degree: "md",
    photos: [
      { file: "birendra-kumar-desk-portrait", caption: { en: "Desk portrait", hi: "अपने कक्ष में" }, position: "center 40%" },
      { file: "birendra-kumar-consultation", caption: { en: "Consultation", hi: "मरीज़ के परामर्श के दौरान" }, position: "60% center" },
    ],
  },
  {
    id: "sushma-kumari",
    name: { en: "Dr. Sushma Kumari", hi: "डॉ. सुषमा कुमारी" },
    specialty: "obgyn",
    degree: "dnb",
    photos: [{ file: "sushma-kumari-desk-portrait", caption: { en: "Desk portrait", hi: "अपने कक्ष में" }, position: "center 39%" }],
  },
  {
    id: "jahnavi-singh",
    name: { en: "Dr. Jahnavi Singh", hi: "डॉ. जाह्नवी सिंह" },
    specialty: "obgyn",
    degree: "md",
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
    degree: "ms",
    photos: [
      { file: "abhinav-prakash-blue-scrubs", caption: { en: "Portrait in blue scrubs", hi: "नीले मेडिकल परिधान में" }, position: "center 24%" },
    ],
  },
  {
    id: "Subodh-Kumar",
    name: { en: "Dr. Subodh Kumar", hi: "डॉ. सुबोध कुमार" },
    specialty: "pediatrics",
    degree: "dch",
    additionalCredentials: "P.M.C.H. (Patna) PGPN (BOSTON)",
    photos: [
      { file: "subodh-blue-scrubs", caption: { en: "Portrait in White scrubs", hi: "सफ़ेद मेडिकल परिधान में" }, position: "center 4%" },
    ],
  },
  {
    id: "jp-singh",
    name: { en: "Dr. J. P. Singh", hi: "डॉ. जे. पी. सिंह" },
    specialty: "anaesthesia",
    degree: "md",
    photos: [],
  },
  {
    id: "manish-kumar",
    name: { en: "Dr. Manish Kumar", hi: "डॉ. मनीष कुमार" },
    specialty: "anaesthesia",
    degree: "md",
    photos: [{ file: "manish-kumar-hospital-portrait", caption: { en: "Hospital portrait", hi: "अस्पताल में" }, position: "center 27%" }],
  },
];

export function doctorPhotoSrc(photo: DoctorPhoto) {
  return "/images/doctors/" + photo.file + ".webp";
}
