# Implementation plan: velonismostrikala.gr rebuild

Rebuild the Blogger site (see `SITE_INVENTORY.md`) as a fast, mobile-first static site, using **Astro + Tailwind + shadcn/ui** and deployed on **GitHub Pages** under the same domain. All existing content is kept, cleaned up and given proper SEO.

## 0. Tooling (installed 2026-12-08)

| Tool                    | Type                      | Used for                                            |
| ----------------------- | ------------------------- | --------------------------------------------------- |
| `astro`                 | skill                     | Astro project structure, content collections, build |
| `frontend-design`       | skill                     | Design direction (section 2)                        |
| `web-design-guidelines` | skill                     | Review pass on all components (Phase 5)             |
| `seo-audit`             | skill                     | SEO checklist (section 5) and post-launch audit     |
| `astro-docs`            | MCP (user)                | Current Astro docs while building                   |
| `shadcn`                | MCP (project `.mcp.json`) | Browse and install shadcn components                |
| `playwright`            | MCP (user)                | Screenshots at 375 / 768 / 1280px, visual QA        |
| `context7`              | MCP                       | Docs for Tailwind, shadcn and other libraries       |

Restart Claude Code once so the new MCP servers load (check with `/mcp`).

## 1. Stack and architecture

- **Astro**, static output, with the official `withastro/action` deploying to GitHub Pages.
- **Tailwind CSS v4** (Astro's `with-tailwindcss` template).
- **shadcn/ui** through `@astrojs/react`, used **only where interaction is needed**. Everything else is plain `.astro` and ships no JavaScript.
- **Content collections**: every article and hub page is a Markdown file in `src/content/`, with typed frontmatter (`title`, `description`, `slug`, `legacyUrl`, `updated`, `reviewed`, `image`, `category`).
- **Images**: downloaded from Blogger into `src/assets/` and served with Astro `<Image>`, which produces AVIF/WebP and sets width/height.
- **Fonts**: self-hosted through Fontsource, so no Google Fonts request.

```
src/
  components/
    ui/               ← shadcn (React) components
    SiteHeader.astro  SpecialtyNav.astro  Footer.astro
    ContactCard.astro DoctorCard.astro    AuthorBox.astro
    MapFacade.astro   YouTubeFacade.astro FlipsnackFacade.astro
    Toc.astro         Gallery.tsx (island)
  content/
    articles/*.md     hubs/*.md
  layouts/
    BaseLayout.astro  (head, SEO, JSON-LD)
    PageLayout.astro  ArticleLayout.astro  HubLayout.astro
  pages/
    index.astro  iatreio-epikoinonia.astro  viografiko.astro
    fotografies.astro  video.astro  vivlia.astro  syndesmoi.astro
    arthra/index.astro  arthra/[slug].astro
    [hub].astro → /velonismos/ /arteriaki-ypertasi/ /paxysarkia/
```

### Where shadcn is used

| shadcn component                      | Used for                                                       | JavaScript?                                         |
| ------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| NavigationMenu                        | Desktop primary nav                                            | Rendered static, no hydration                       |
| **Sheet**                             | Mobile menu drawer                                             | `client:media` (mobile only)                        |
| **Dialog + Carousel**                 | Clinic photo lightbox                                          | `client:visible`                                    |
| **Accordion**                         | "Conditions by body system" on the acupuncture hub (11 groups) | `client:visible`; content stays in the HTML for SEO |
| Table                                 | Blood-pressure classification, applications tables             | None                                                |
| Card                                  | Article list, books, useful links                              | None                                                |
| Breadcrumb                            | Article and hub pages                                          | None                                                |
| Button, Badge, Separator, AspectRatio | General use, video and map frames                              | None                                                |

Rule: if a native element does the job (`<details>`, CSS `scroll-behavior`), use it instead of hydrating React.

## 2. Design direction (frontend-design)

**Subject:** an internist and acupuncturist's practice in Trikala. **Audience:** local patients, often older and usually on a phone. **Job of the page:** "Who is this doctor, can they help with my problem, and how do I call or get there?"

### Tokens

| Name     | Hex       | Role                                                                                                                |
| -------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| Paper    | `#F6F8F7` | Background (cool, deliberately not cream)                                                                           |
| Ink      | `#1C2B33` | Text, deep slate blue                                                                                               |
| Jade     | `#2F6B5E` | Primary color: links, buttons, headings accent                                                                      |
| Mist     | `#DCE6E2` | Surfaces, dividers, table stripes                                                                                   |
| Acupoint | `#C83200` | Signature dots and focus ring only; taken from the **original site's hover color**, as continuity with the old site |

- **Type:** **GFS Didot** (Greek Font Society) for display and headings, a classical Greek serif that suits a doctor writing on medicine's history. **Commissioner** (variable, drawn by a Greek type designer, full Greek support) for body and UI. Body text 18px at 1.6 line height, with lines capped at about 70 characters.
- **Signature element: the meridian.** A thin vertical jade line with red acupoints. On the home page the three specialties are three points on one meridian. On long pages the same line runs beside the content and acts as the table of contents, with each section heading a point and the current one filled. Everything else stays quiet.
- **Alignment:** left-aligned throughout, never centered body text.

### Wireframe: home (mobile first)

```
 mobile 375                         desktop 1280
┌───────────────────┐    ┌──────────────────────────────────────────┐
│ Αναγνωστόπουλος ☰ │    │ Π. Αναγνωστόπουλος        nav · nav · nav│
├───────────────────┤    ├──────────────────────────────────────────┤
│ Dr. Παναγιώτης    │    │ Dr. Παναγιώτης              ┌──────────┐ │
│ Αναγνωστόπουλος   │    │ Αναγνωστόπουλος             │ portrait │ │
│ Ειδικός Παθολόγος │    │ Ειδικός Παθολόγος–Βελονιστής│          │ │
│ – Βελονιστής      │    │ [Κλήση 24310 72322] [Οδηγίες]└──────────┘ │
│ [portrait]        │    ├──────────────────────────────────────────┤
│ [Κλήση] [Οδηγίες] │    │  │                                       │
├───────────────────┤    │  ● Βελονισμός — intro, link              │
│ │                 │    │  │                                       │
│ ● Βελονισμός      │    │  ● Αρτηριακή Υπέρταση — intro, link      │
│ │                 │    │  │                                       │
│ ● Υπέρταση        │    │  ● Παχυσαρκία — intro, link              │
│ │                 │    ├──────────────────────────────────────────┤
│ ● Παχυσαρκία      │    │ Latest articles (3 cards)  │ Clinic photo│
├───────────────────┤    ├──────────────────────────────────────────┤
│ Articles          │    │ Contact: address · phones · map facade   │
│ Contact + map     │    ├──────────────────────────────────────────┤
├───────────────────┤    │ Footer + medical disclaimer              │
│▓ Κλήση ▓ Οδηγίες ▓│    └──────────────────────────────────────────┘
└───────────────────┘
  sticky action bar (mobile only)
```

### Review against generic defaults

- Checked the palette against the "cream + terracotta" and "black + vermilion" defaults. The base is cool paper with jade, and red appears only as tiny acupoints, so neither applies.
- Rejected "SaaS card grid for the three specialties". It was the first idea, but the specialties now sit on the meridian line instead, which ties into acupuncture.
- Rejected numbered markers: the specialties are not a sequence. The CV timeline does use ordering, because the education steps really are chronological.
- No ALL-CAPS labels above headings, and no arrows appended to links.
- Motion: one moment only. The meridian line draws in on first load, and is skipped under `prefers-reduced-motion`.

## 3. Responsive rules

- Built mobile-first; breakpoints at `sm 640`, `md 768`, `lg 1024`, `xl 1280`; content width capped at about 70ch.
- Fluid type with `clamp()`; the H1 runs from 2.25rem to 4rem.
- Tap targets of at least 44×44px; phone numbers as `tel:` links; email as `mailto:`.
- **Sticky bottom action bar on mobile** ("Κλήση" and "Οδηγίες"), the highest-value change for patients.
- Tables wrapped in `overflow-x-auto` with a visible scroll hint; images `max-w-full`; embeds use `aspect-video`.
- Visual QA in Playwright at 360, 390, 768, 1024 and 1440px, with no horizontal scroll at any width.

## 4. Web design guidelines (from `web-design-guidelines`, applied while building)

- Semantic HTML: one H1, headings in order, a "Μετάβαση στο περιεχόμενο" skip link, `<nav>`/`<main>`/`<footer>` landmarks.
- Every image gets Greek `alt` text (the 37 currently missing are written during migration); decorative images get `alt=""`.
- Visible `:focus-visible` rings in Acupoint red, never `outline: none`; `scroll-margin-top` on heading anchors under the sticky header.
- Images have explicit width and height; the hero portrait uses `fetchpriority="high"`; everything else uses `loading="lazy"`.
- No `transition: all`; only `transform`/`opacity` are animated; `prefers-reduced-motion` is respected.
- Typography: Greek curly quotes «», `…`, non-breaking spaces in phone numbers and "Dr.&nbsp;Αναγνωστόπουλος", `text-wrap: balance` on headings.
- `lang="el"`, `<meta name="theme-color">`, zoom never disabled.
- Contrast is at least 4.5:1 for all text. Jade on Paper and Acupoint on Paper both need checking during build.
- Phase 5 runs the full skill review over `src/**/*.{astro,tsx}`.

## 5. SEO (from `seo-audit`, with emphasis on local and medical SEO)

**Technical**

- `site: 'https://www.velonismostrikala.gr'`, served only over HTTPS (GitHub Pages "Enforce HTTPS"), with self-referencing canonicals on every page.
- `@astrojs/sitemap`, `robots.txt` pointing to the new sitemap, and a custom 404 page.
- **Old URLs are kept working:** every `/p/blog-page_*.html` and `/2013/01/blog-post.html` maps to its new URL in Astro's `redirects` config. GitHub Pages can't send real 301s, so Astro outputs instant meta-refresh pages, which Google treats as permanent redirects. Each new page also carries its canonical tag.
- Readable Greeklish URLs: `/velonismos/`, `/arteriaki-ypertasi/`, `/paxysarkia/`, `/arthra/kapnisma-kai-velonismos/`…
- Core Web Vitals targets: LCP under 2.5s, CLS under 0.1, INP under 200ms. Expected to be easy, since the site is static and ships little JavaScript.

**On-page**

- A unique Greek `<title>` (50–60 characters) and meta description (150–160 characters) for each page, e.g. "Βελονισμός στα Τρίκαλα – Dr. Π. Αναγνωστόπουλος, Παθολόγος".
- Real headings in place of the bold paragraphs, and internal links between related articles and their hub page.
- Open Graph and Twitter tags with a per-page image (default: the doctor's portrait).

**Structured data (JSON-LD, in the static HTML)**

- `Physician` on the home and contact pages: name, `medicalSpecialty`, address Μιαούλη 31, Τρίκαλα 42100, telephone, geo coordinates, opening hours (still needed), `sameAs`.
- `Person` for the doctor (alumniOf ΑΠΘ, credentials), linked as `author` on every article.
- `MedicalWebPage` or `Article` with `author`, `datePublished`, `dateModified` and `lastReviewed`; `BreadcrumbList` on inner pages; `Book` on the books page.
- Validate with the Google Rich Results Test after deploying.

**Local and medical trust (YMYL)**

- Name, address and phone identical on the site, Google Business Profile and directories. Verify the Business Profile exists and links to the site.
- An author box with credentials on every article, a "last reviewed" date, and a short medical disclaimer in the footer.
- After launch: verify Search Console, submit the new sitemap, and watch the coverage report for the old URLs.

## 6. Content migration

1. Write a script (`migration/convert.mjs`) that reads `migration/source/pages.json` and, for each page, strips the MS Word markup, converts the HTML to Markdown, turns bold pseudo-headings into `##`, keeps tables and writes frontmatter, including `legacyUrl`.
2. Download all 45 images from the Blogger CDN into `src/assets/`, with meaningful filenames.
3. Review each page by hand: fix headings, write alt text, descriptions and titles, and check for any stray "Normal 0 false" text.
4. Generate the redirect map from the `legacyUrl` fields.
5. Merge "Πλήρες Βιογραφικό" into the CV page.

## 7. Phases

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %d/%m
  section Build
  Scaffold + deploy pipeline :p1, 2026-12-09, 1d
  Design system + layout     :p2, after p1, 2d
  Content migration          :p3, after p1, 2d
  Pages + components         :p4, after p2, 3d
  section Ship
  QA (guidelines, SEO, a11y) :p5, after p4, 1d
  DNS cutover + Search Console :p6, after p5, 1d
```

1. **Scaffold:** `npm create astro@latest -- --template with-tailwindcss --add react`, `npx shadcn@latest init`, `@astrojs/sitemap`, `git init`, GitHub repo, `.github/workflows/deploy.yml` (official Astro action), first deploy to the `*.github.io` URL.
2. **Design system:** tokens in `globals.css` (`@theme`), fonts, `BaseLayout`, header, footer, meridian component, shadcn theme mapped to the tokens.
3. **Migration:** section 6.
4. **Pages:** home, hubs, articles index and article pages, contact, CV, gallery, video, books, links, 404.
5. **QA:**
   - `web-design-guidelines` review
   - Playwright screenshots at every breakpoint
   - `npx astro check`
   - Lighthouse
   - Rich Results Test
   - `seo-audit` pass on the staging URL
6. **Go live:** add a `CNAME` file for the domain, change the DNS records (`www` CNAME → `<user>.github.io`, apex A records → GitHub Pages), enforce HTTPS, test the old URLs, submit the sitemap to Search Console.

## 8. Decisions needed before building

1. **Owner and access:** is Dr. Anagnostopoulos on board, and who can change the domain's DNS records? The cutover needs that access.
2. **GitHub account and repo name:** your account (`Konstantinosrakos/velonismostrikala`) or one belonging to the practice?
3. **Analytics:** cookieless (GoatCounter or Cloudflare Web Analytics, no cookie banner needed under GDPR) or GA4 with a consent banner? Recommendation: cookieless.
4. **Missing facts:** opening hours, appointment policy, and whether the 2013 contact details, CV and photos are still current.
5. **Contact form:** GitHub Pages has no backend. Keep phone and email only (recommended), or add a hosted form service such as Formspree?
6. **URL strategy:** new readable URLs with redirects (recommended), or keep the old `/p/blog-page_*.html` paths?
