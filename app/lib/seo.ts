
import type { Metadata } from "next";
import { languages, type Language } from "./locale";
import { pagePath, type Policy } from "./public-routes";
import { siteCopy } from "./site-copy";
import { clinic } from "./visits";

const PRODUCTION_ORIGIN = "https://newkumarnursinghome.com";

function getSiteOrigin(): string | undefined {
  const configuredUrl = process.env.SITE_URL?.trim();

  // Use localhost during development and the production domain otherwise.
  if (!configuredUrl) {
    if (process.env.NODE_ENV === "development") {
      return `http://127.0.0.1:${process.env.PORT || 3000}`;
    }

    return PRODUCTION_ORIGIN;
  }

  let url: URL;

  try {
    url = new URL(configuredUrl);
  } catch {
    throw new Error(
      "Invalid SITE_URL. Use a complete URL, such as https://newkumarnursinghome.com."
    );
  }

  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      "SITE_URL must be a public HTTP(S) origin, including the scheme and without a path or credentials."
    );
  }

  return url.origin;
}

export const siteOrigin = getSiteOrigin();

export function pageAlternates(
  lang: Language,
  page: "home" | Policy
): Metadata["alternates"] {
  if (!siteOrigin) return undefined;

  const english = new URL(pagePath("en", page), siteOrigin).href;
  const hindi = new URL(pagePath("hi", page), siteOrigin).href;

  return {
    canonical: lang === "hi" ? hindi : english,
    languages: {
      [languages.en.locale]: english,
      [languages.hi.locale]: hindi,
      "x-default": english,
    },
  };
}

const homeSeo = {
  en: {
    title: "New Kumar Nursing Home | Naubatpur, Patna",
    description:
      "Find New Kumar Nursing Home on Main Road, Naubatpur, Patna. Check OPD hours, meet the doctors and request an appointment online.",
    keywords: [
      clinic.name,
      "nursing home in Naubatpur",
      "private nursing home in Patna",
      "Naubatpur OPD hours",
      "doctor appointment in Naubatpur",
      "gynaecology in Naubatpur",
      "general surgery in Naubatpur",
    ],
  },
  hi: {
    title: "न्यू कुमार नर्सिंग होम | नौबतपुर, पटना",
    description:
      "पटना के नौबतपुर में मेन रोड पर स्थित न्यू कुमार नर्सिंग होम के डॉक्टरों और ओपीडी के समय की जानकारी देखें और ऑनलाइन अपॉइंटमेंट का अनुरोध करें।",
    keywords: [
      siteCopy.hi.location.name,
      "नौबतपुर नर्सिंग होम",
      "पटना निजी नर्सिंग होम",
      "नौबतपुर ओपीडी समय",
      "नौबतपुर डॉक्टर अपॉइंटमेंट",
      "नौबतपुर स्त्री रोग परामर्श",
      "नौबतपुर सामान्य शल्य चिकित्सा",
    ],
  },
};

const clinicImage = "/images/nursing-home-exterior.webp";

export function homeMetadata(lang: Language): Metadata {
  const { title, description, keywords } = homeSeo[lang];

  const image = siteOrigin
    ? new URL(clinicImage, siteOrigin).href
    : undefined;

  const pageUrl = siteOrigin
    ? new URL(pagePath(lang, "home"), siteOrigin).href
    : undefined;

  return {
    title,
    description,
    keywords,

    alternates: pageAlternates(lang, "home"),

    openGraph: {
      type: "website",
      title,
      description,
      siteName: siteCopy[lang].location.name,
      locale: languages[lang].locale.replace("-", "_"),
      url: pageUrl,
      images: image
        ? [
            {
              url: image,
              width: 1380,
              height: 920,
              alt: siteCopy[lang].location.photoAlt,
            },
          ]
        : undefined,
    },

    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export function clinicStructuredData(lang: Language) {
  const rootUrl = siteOrigin
    ? new URL("/", siteOrigin).href
    : undefined;

  const clinicId = rootUrl
    ? `${rootUrl}#clinic`
    : undefined;

  const phoneNumbers = clinic.phones
    .map(({ number }) => number)
    .filter(Boolean);

  const medicalClinic = {
    "@type": "MedicalClinic",
    ...(clinicId ? { "@id": clinicId } : {}),
    name: clinic.name,
    alternateName: siteCopy.hi.location.name,
    description: homeSeo[lang].description,

    ...(rootUrl ? { url: rootUrl } : {}),

    ...(siteOrigin
      ? { image: new URL(clinicImage, siteOrigin).href }
      : {}),

    ...(phoneNumbers.length
      ? { telephone: phoneNumbers[0] }
      : {}),

    ...(clinic.email ? { email: clinic.email } : {}),

    address: {
      "@type": "PostalAddress",
      streetAddress: siteCopy.en.location.street,
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "801109",
      addressCountry: "IN",
    },

    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },

    ...(phoneNumbers.length
      ? {
          contactPoint: phoneNumbers.map((telephone) => ({
            "@type": "ContactPoint",
            contactType: "appointments",
            telephone,
          })),
        }
      : {}),

    ...(clinic.maps ? { hasMap: clinic.maps } : {}),

    ...(clinic.facebook ? { sameAs: [clinic.facebook] } : {}),
  };

  const context = "https://schema.org";

  if (!rootUrl || !clinicId) {
    return {
      "@context": context,
      ...medicalClinic,
    };
  }

  return {
    "@context": context,
    "@graph": [
      medicalClinic,
      {
        "@type": "WebSite",
        "@id": `${rootUrl}#website`,
        url: rootUrl,
        name: clinic.name,
        alternateName: siteCopy.hi.location.name,
        inLanguage: [
          languages.en.locale,
          languages.hi.locale,
        ],
        publisher: {
          "@id": clinicId,
        },
      },
    ],
  };
}
