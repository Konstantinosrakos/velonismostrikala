/** Showcase build: keep the GitHub Pages copy out of search results so it
 *  doesn't compete with the live velonismostrikala.gr. Set to false on the real domain. */
export const SHOWCASE = true;

export const DOCTOR = {
  name: "Παναγιώτης Θ. Αναγνωστόπουλος",
  shortName: "Π. Αναγνωστόπουλος",
  honorific: "Dr.",
  specialty: "Ειδικός Παθολόγος – Βελονιστής",
} as const;

export const CLINIC = {
  street: "Μιαούλη 31",
  city: "Τρίκαλα",
  postalCode: "42100",
  region: "Θεσσαλία",
  country: "GR",
  phone: "24310 72322",
  phoneHref: "tel:+302431072322",
  mobile: "697 793 1317",
  mobileHref: "tel:+306977931317",
  fax: "24310 72325",
  email: "panosanagnostopolos@yahoo.gr",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=%CE%9C%CE%B9%CE%B1%CE%BF%CF%8D%CE%BB%CE%B7+31%2C+%CE%A4%CF%81%CE%AF%CE%BA%CE%B1%CE%BB%CE%B1+42100",
} as const;

export const SITE_NAME = "Βελονισμός Τρίκαλα";

export const SPECIALTIES = [
  {
    href: "/velonismos/",
    label: "Βελονισμός",
    short: "Πώς λειτουργεί, ενδείξεις, διαδικασία",
    blurb: "Ιατρικός και κινεζικός βελονισμός: πώς λειτουργεί, σε ποιες παθήσεις βοηθά, πώς γίνεται μια συνεδρία.",
  },
  {
    href: "/arteriaki-ypertasi/",
    label: "Αρτηριακή Υπέρταση",
    short: "Ορισμός, ταξινόμηση, παράγοντες κινδύνου",
    blurb: "Ορισμός, ταξινόμηση των τιμών πίεσης και οι παράγοντες κινδύνου.",
  },
  {
    href: "/paxysarkia/",
    label: "Παχυσαρκία",
    short: "Δείκτες, αίτια, επιπλοκές, αντιμετώπιση",
    blurb: "Δείκτες μέτρησης, αίτια, επιπλοκές και τρόποι αντιμετώπισης.",
  },
] as const;

export const NAV = [
  { href: "/iatreio-epikoinonia/", label: "Ιατρείο & Επικοινωνία" },
  { href: "/viografiko/", label: "Βιογραφικό" },
  { href: "/arthra/", label: "Άρθρα" },
  { href: "/fotografies/", label: "Φωτογραφίες" },
  { href: "/video/", label: "Βίντεο" },
  { href: "/vivlia/", label: "Βιβλία" },
  { href: "/syndesmoi/", label: "Χρήσιμοι Σύνδεσμοι" },
] as const;

/** Prefix an internal path with the deploy base ("/velonismostrikala/" on GitHub Pages). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return base + (path.startsWith("/") ? path : "/" + path);
}

/** Is `path` the current page (or a parent section of it)? */
export function isCurrent(path: string, pathname: string): boolean {
  const p = pathname.replace(import.meta.env.BASE_URL.replace(/\/$/, ""), "") || "/";
  return path === "/" ? p === "/" : p.startsWith(path);
}

export const dateFmt = new Intl.DateTimeFormat("el-GR", { year: "numeric", month: "long", day: "numeric" });
