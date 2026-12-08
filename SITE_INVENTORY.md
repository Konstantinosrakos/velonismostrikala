# Current site inventory: velonismostrikala.gr

Crawled 2026-12-08. A raw snapshot is in `migration/source/`: `pages.json` holds the full HTML of all 30 pages, plus the homepage and the hub pages.

## What the site is

- **Owner:** Dr. Panagiotis Th. Anagnostopoulos (Παναγιώτης Θ. Αναγνωστόπουλος), Internal Medicine Specialist and Acupuncturist (Ειδικός Παθολόγος – Βελονιστής), Trikala.
- **Purpose:** a clinic website. It gives contact details, the doctor's CV, and patient information on three specialties: acupuncture, high blood pressure and obesity.
- **Platform:** Google **Blogger**, on the "Blogger Basic" template from 2008, with a custom domain.
- **Size:** 30 static pages, 1 blog post (the welcome text), about 14,400 words and 45 images.
- **Language:** Greek only.

## Layout (every page)

```
┌──────────────────────────────────────────────────────────┐
│ Header banner image  (logo2.png, fixed 962×200)          │
├──────────────────────────────────────────────────────────┤
│ Top nav: Αρχική | Ιατρείο & Επικοινωνία | Βιογραφικό |   │
│ Φωτογραφίες | Βίντεο | Άρθρα | Βιβλία | Χρήσιμοι Σύνδ.   │
├──────────────────────────────────────────────────────────┤
│ Specialty bar: ● Βελονισμός  ● Αρτηριακή Υπέρταση        │
│                ● Παχυσαρκία                              │
├──────────────────────────────────────────────────────────┤
│ Main content (960px fixed column)                        │
├──────────────────────────────────────────────────────────┤
│ Blogger footer: "Αρχική σελίδα", "Εγγραφή σε: Atom"      │
└──────────────────────────────────────────────────────────┘
```

## Components found

| #   | Component               | Where                    | What it contains today                                                                                                                      | Proposed equivalent                                                                                             |
| --- | ----------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| 1   | Header banner           | all                      | One 962×200 PNG with the name and logo; text is baked into the image                                                                        | `SiteHeader.astro`: text logo and name as real HTML                                                             |
| 2   | Primary nav             | all                      | 8 text links with hover color `#C83200`                                                                                                     | shadcn **NavigationMenu** (desktop) and **Sheet** (mobile drawer)                                               |
| 3   | Specialty bar           | all                      | 3 links with `●` bullets, "Βελονισμός" enlarged                                                                                             | `SpecialtyNav.astro`: three "acupoints" on a meridian line (the signature element)                              |
| 4   | Welcome block           | home                     | Intro text, the 3 specialties, signature                                                                                                    | Hero section (name, specialty, photo, call and directions) plus a specialty block                               |
| 5   | Doctor photo            | home (og image)          | `ΑΝΑΓΝΩΣΤΟΠΟΥΛΟΣ.jpg`                                                                                                                       | Hero portrait via Astro `<Image>`                                                                               |
| 6   | Contact block           | `/p/blog-page.html`      | Address Μιαούλη 31, Τρίκαλα 42100 · tel 24310‑72322 · mobile 6977‑931317 · fax 24310‑72325 · email · **static map screenshot** (`map3.jpg`) | `ContactCard.astro` with `tel:`/`mailto:` links, map facade (click to load) and a "Οδηγίες" (directions) button |
| 7   | CV                      | `/p/blog-page_18.html`   | Narrative bio, 356 words                                                                                                                    | Timeline-style CV (the education steps really are in order)                                                     |
| 8   | Full CV                 | `/p/blog-page_5346.html` | 249 words, **orphan page** that nothing links to                                                                                            | Merge into the CV page or link it                                                                               |
| 9   | Photo gallery           | `/p/blog-page_26.html`   | 8 clinic photos laid out in **tables**, with captions (Γραμματεία, Αναμονή ×2, Αίθουσα Βελονισμού ×3, Γραφείο ×2)                           | Responsive grid plus shadcn **Dialog** and **Carousel** lightbox                                                |
| 10  | Video                   | `/p/blog-page_17.html`   | 1 YouTube iframe (`1rFgcHsxel8`), no text at all                                                                                            | Lite YouTube facade, a title and a description                                                                  |
| 11  | Articles index          | `/p/blog-page_9.html`    | 17 entries, each a title and a one-line summary                                                                                             | shadcn **Card** list, generated from a content collection                                                       |
| 12  | Article pages           | 19 pages                 | Text and 1 image each; one has 9 tables                                                                                                     | `ArticleLayout.astro`: **Breadcrumb**, author box, last-reviewed date, related articles                         |
| 13  | Hub: Βελονισμός         | `/p/blog-page_8937.html` | 1,335 words, 21 headings, 12 images, conditions grouped by body system, contraindications, procedure                                        | Long-form page with sticky table of contents; **Accordion** for the conditions by system                        |
| 14  | Hub: Αρτηριακή Υπέρταση | `/p/blog-page_8064.html` | Table of contents with jQuery smooth-scroll anchors, 3 tables (blood-pressure classification)                                               | Native CSS smooth scroll and a shadcn **Table** inside a scroll wrapper on mobile                               |
| 15  | Hub: Παχυσαρκία         | `/p/blog-page_1189.html` | 10 headings (BMI, waist, causes, complications, treatment), 2 images                                                                        | Same long-form layout; a small BMI calculator could be added later (optional)                                   |
| 16  | Books                   | `/p/blog-page_8220.html` | 3 books (e.g. «Παθολογία – Βασικές Γνώσεις στην Κλινική Πράξη», Ροτόντα 2023), 3 **Flipsnack** iframes, links to the publisher and bookshop | Book **Card** (cover, publisher, year, link to buy), with Flipsnack preview loaded on click                     |
| 17  | Useful links            | `/p/blog-page_6372.html` | 2 organizations (ΕΙΕΠ, ΕΛ.Ι.ΟΣ) with descriptions                                                                                           | Simple link list                                                                                                |
| 18  | Footer                  | all                      | Blogger default                                                                                                                             | Contact summary, nav repeated, copyright, medical disclaimer                                                    |
| 19  | Scripts                 | all                      | jQuery, SmoothScroll plugin, **Universal Analytics** (`analytics.js`, shut down by Google in 2023), Blogger widgets                         | All removed; cookieless analytics (see plan)                                                                    |

### All 30 pages

Hubs: Βελονισμός · Αρτηριακή Υπέρταση · Παχυσαρκία
Info: Ιατρείο & Επικοινωνία · Βιογραφικό · Πλήρες Βιογραφικό · Φωτογραφίες · Βίντεο · Άρθρα · Βιβλία · Χρήσιμοι Σύνδεσμοι
Articles (19): Ψυχοσωματικές παθήσεις και βελονισμός · Η δράση του βελονισμού στο αναπνευστικό · Ενδείξεις βελονισμού στη Μαιευτική‑Γυναικολογία · Κάπνισμα και βελονισμός · Παχυσαρκία και βελονισμός · Βελονισμός και υπογονιμότητα · Τα πέντε στοιχεία στην Π.Κ.Ι. · Διαφορές Π.Κ.Ι. και δυτικής ιατρικής · Τα μεγαλύτερα επιτεύγματα του βελονισμού τον 20ό αιώνα · Η αλήθεια γύρω από το κάπνισμα · Τι είναι ο άνθρωπος; · Τι είναι το Yin και το Yang; · Ο βελονισμός ως εναλλακτική μέθοδος · Ιστορική αναδρομή στο βελονισμό · Πονοκέφαλος και βελονισμός · Ο βελονισμός και οι εφαρμογές του · Βελονισμός – μία μέθοδος με πολλά οφέλη · Η νευρωνική θεωρία δράσης του βελονισμού · Ιστορία του βελονισμού

## Problems found

| Area                 | Finding                                                                                                                                       | Impact                                                      |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Mobile               | **No `<meta name="viewport">`** and a fixed 960px layout                                                                                      | Not mobile-friendly, which hurts both patients and rankings |
| HTTPS                | `http://` serves the page (200) **without redirecting**, and the canonical tag points to `http://`                                            | Duplicate versions of the site; weak canonical signal       |
| Meta                 | Homepage `og:description` is empty; no `meta description` anywhere; every title is "Page – VelonismosTrikala.gr – ΠΑΝΑΓΙΩΤΗΣ ΑΝΑΓΝΩΣΤΟΠΟΥΛΟΣ" | Weak search snippets and social previews                    |
| URLs                 | Opaque slugs such as `/p/blog-page_8937.html`                                                                                                 | No keywords; impossible to tell pages apart                 |
| Images               | **37 of 45** images have no `alt` text; served unoptimized from the Blogger CDN                                                               | Accessibility and image search suffer; slow loading         |
| Content              | **22 of 30** pages contain pasted MS Word markup (`MsoNormal`, "Normal 0 false false EN-US…" visible as text)                                 | Messy HTML and stray text                                   |
| Structure            | No structured data in the HTML (no Physician, LocalBusiness or Article markup)                                                                | No rich results; weak local SEO                             |
| Structure            | Long pages use bold paragraphs instead of headings; "Πλήρες Βιογραφικό" is an orphan                                                          | Poor outline for readers, screen readers and crawlers       |
| Analytics            | Universal Analytics, which stopped collecting data in July 2023                                                                               | Nothing is being measured                                   |
| Header               | Name and specialty exist only inside an image                                                                                                 | Not indexable and not readable by screen readers            |
| Trust (medical/YMYL) | No author box, no review dates, no disclaimer on health articles                                                                              | Weak E‑E‑A‑T signals for medical content                    |

What already works: `robots.txt` and `sitemap.xml` exist, the apex domain redirects 301 to `www`, and the content itself is substantial, original and expert-written. That content is the asset worth migrating carefully.
