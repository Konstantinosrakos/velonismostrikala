# velonismostrikala: showcase rebuild

A rebuild of [velonismostrikala.gr](https://www.velonismostrikala.gr/), the site of Dr. Panagiotis Anagnostopoulos, internist and acupuncturist in Trikala. The old site runs on a 2008 Blogger template; this one is built with **Astro + Tailwind CSS v4 + shadcn/ui** and deployed as a static site to **GitHub Pages**.

The showcase build is marked `noindex` (`SHOWCASE` in `src/lib/site.ts`), so it doesn't compete in search with the live site.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321/velonismostrikala/
npm run build      # → dist/
npm run preview
npx astro check
```

## Structure

| Path                                         | What                                                                                                                       |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/content/articles/`, `src/content/hubs/` | Medical content as Markdown/MDX (content collections, schema in `src/content.config.ts`)                                   |
| `src/pages/`                                 | Routes; `[hub].astro` = specialty pages, `arthra/` = articles, `p/[legacy].ts` = old Blogger URLs → meta-refresh redirects |
| `src/components/`                            | Site components; `ui/` = shadcn components (React islands only where needed)                                               |
| `src/lib/site.ts`                            | Clinic details, navigation, `url()` base-path helper                                                                       |
| `src/lib/schema.ts`                          | JSON-LD: Physician, Person, MedicalWebPage, BreadcrumbList                                                                 |
| `migration/`                                 | Scrape of the old site + `convert.mjs` (Blogger → Markdown + local images)                                                 |
| `PLAN.md`, `SITE_INVENTORY.md`               | Plan and audit of the old site                                                                                             |

## Moving to the real domain later

1. `astro.config.mjs`: set `site: "https://www.velonismostrikala.gr"` and remove `base`.
2. Add `public/CNAME` containing `www.velonismostrikala.gr`.
3. Set `SHOWCASE = false` in `src/lib/site.ts`. This removes `noindex` and opens `robots.txt`.
4. DNS: `www` CNAME → `<user>.github.io`; apex A records → GitHub Pages IPs. Enable "Enforce HTTPS".
5. Search Console: submit `sitemap-index.xml`, then check that the old `/p/blog-page_*.html` URLs redirect.
