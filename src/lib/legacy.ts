import redirects from "../data/redirects.json";
import { url } from "./site";

/** Static HTML page that sends an old Blogger URL to its new home.
 *  GitHub Pages can't send 301s; an instant meta refresh + canonical is treated as permanent by Google. */
export function redirectPage(to: string): Response {
  const target = new URL(url(to), import.meta.env.SITE).href;
  const html = `<!doctype html><html lang="el"><head><meta charset="utf-8"><title>Μεταφέρθηκε</title>
<meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${target}"><meta name="robots" content="noindex"></head>
<body><p>Η σελίδα μεταφέρθηκε: <a href="${target}">${target}</a></p></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export const legacyEntries = Object.entries(redirects as Record<string, string>);
