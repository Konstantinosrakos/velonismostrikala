import { CLINIC, DOCTOR } from "./site";

const base = () => import.meta.env.BASE_URL;
const abs = (site: URL, path: string) => new URL(base().replace(/\/$/, "") + path, site).href;

export const physicianId = (site: URL) => abs(site, "/#physician");
export const personId = (site: URL) => abs(site, "/viografiko/#person");

/** The practice: schema.org Physician (a MedicalBusiness / LocalBusiness subtype). */
export function physicianJsonLd(site: URL, image?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": physicianId(site),
    name: `${DOCTOR.honorific} ${DOCTOR.name} – ${DOCTOR.specialty}`,
    url: abs(site, "/"),
    ...(image && { image }),
    telephone: "+30 2431 072322",
    faxNumber: "+30 2431 072325",
    email: CLINIC.email,
    medicalSpecialty: ["InternalMedicine", "Acupuncture"],
    availableService: [
      { "@type": "MedicalTherapy", name: "Βελονισμός" },
      { "@type": "MedicalTherapy", name: "Αντιμετώπιση αρτηριακής υπέρτασης" },
      { "@type": "MedicalTherapy", name: "Αντιμετώπιση παχυσαρκίας" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.street,
      addressLocality: CLINIC.city,
      postalCode: CLINIC.postalCode,
      addressRegion: CLINIC.region,
      addressCountry: CLINIC.country,
    },
    hasMap: CLINIC.mapsUrl,
    employee: { "@id": personId(site) },
  };
}

/** The doctor as a person; referenced as `author` on articles. */
export function personJsonLd(site: URL) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(site),
    name: DOCTOR.name,
    honorificPrefix: DOCTOR.honorific,
    jobTitle: DOCTOR.specialty,
    url: abs(site, "/viografiko/"),
    alumniOf: { "@type": "CollegeOrUniversity", name: "Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης" },
    worksFor: { "@id": physicianId(site) },
  };
}

export function breadcrumbJsonLd(site: URL, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(site, it.path),
    })),
  };
}

export function medicalPageJsonLd(
  site: URL,
  p: { title: string; description: string; path: string; published: Date; updated: Date; reviewed?: Date; image?: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    headline: p.title,
    name: p.title,
    description: p.description,
    url: abs(site, p.path),
    inLanguage: "el",
    datePublished: p.published.toISOString().slice(0, 10),
    dateModified: p.updated.toISOString().slice(0, 10),
    ...(p.reviewed && { lastReviewed: p.reviewed.toISOString().slice(0, 10) }),
    ...(p.image && { image: p.image }),
    author: { "@id": personId(site) },
    reviewedBy: { "@id": personId(site) },
    publisher: { "@id": physicianId(site) },
  };
}
