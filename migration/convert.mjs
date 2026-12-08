// One-off migration: Blogger pages feed (migration/source/pages.json) → Markdown + local images.
// Run: node migration/convert.mjs
// Output:
//   src/content/articles/*.md, src/content/hubs/*.md   (collections, need a manual clean-up pass)
//   migration/raw/*.md                                  (info pages, used as source text for hand-built pages)
//   src/assets/content/<slug>/*.jpg|png                 (downloaded images)
//   src/data/redirects.json                             (legacy URL → new path)
import fs from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

const ROOT = path.resolve(import.meta.dirname, "..");
const feed = JSON.parse(await fs.readFile(path.join(ROOT, "migration/source/pages.json"), "utf8"));

// legacy file → [kind, slug, category]
const MAP = {
  "blog-page_8937.html": ["hub", "velonismos"],
  "blog-page_8064.html": ["hub", "arteriaki-ypertasi"],
  "blog-page_1189.html": ["hub", "paxysarkia"],
  "blog-page_27.html": ["article", "velonismos-polla-ofeli", "Βελονισμός"],
  "blog-page_40.html": ["article", "velonismos-kai-efarmoges", "Βελονισμός"],
  "blog-page_74.html": ["article", "kapnisma-kai-velonismos", "Κάπνισμα"],
  "blog-page_92.html": ["article", "paxysarkia-kai-velonismos", "Παχυσαρκία"],
  "blog-page_60.html": ["article", "ponokefalos-kai-velonismos", "Βελονισμός"],
  "blog-page_63.html": ["article", "istoriki-anadromi-velonismou", "Ιστορία"],
  "blog-page_96.html": ["article", "velonismos-enallaktiki-therapeia", "Βελονισμός"],
  "blog-page_99.html": ["article", "velonismos-maieutiki-gynaikologia", "Βελονισμός"],
  "blog-page_46.html": ["article", "velonismos-anapneustiko-systima", "Βελονισμός"],
  "blog-page_28.html": ["article", "yin-kai-yang", "Κινεζική Ιατρική"],
  "blog-page_56.html": ["article", "ti-einai-o-anthropos", "Κινεζική Ιατρική"],
  "blog-page_84.html": ["article", "i-alitheia-gia-to-kapnisma", "Κάπνισμα"],
  "blog-page_10.html": ["article", "psychosomatikes-pathiseis-kai-velonismos", "Βελονισμός"],
  "blog-page_42.html": ["article", "epitevgmata-velonismou-20os-aionas", "Ιστορία"],
  "blog-page_11.html": ["article", "pki-kai-dytiki-iatriki", "Κινεζική Ιατρική"],
  "blog-page_73.html": ["article", "pente-stoixeia-pki", "Κινεζική Ιατρική"],
  "blog-page_5.html": ["article", "velonismos-kai-ypogonimotita", "Βελονισμός"],
  "blog-page_5750.html": ["article", "neuroniki-theoria-velonismou", "Βελονισμός"],
  "blog-page_21.html": ["article", "istoria-tou-velonismou", "Ιστορία"],
  "blog-page.html": ["raw", "iatreio-epikoinonia"],
  "blog-page_18.html": ["raw", "viografiko"],
  "blog-page_5346.html": ["raw", "pliris-viografiko"],
  "blog-page_26.html": ["raw", "fotografies"],
  "blog-page_17.html": ["raw", "video"],
  "blog-page_9.html": ["raw", "arthra"],
  "blog-page_8220.html": ["raw", "vivlia"],
  "blog-page_6372.html": ["raw", "syndesmoi"],
};
const ROUTE = {
  hub: (s) => `/${s}/`,
  article: (s) => `/arthra/${s}/`,
  raw: (s) => (s === "pliris-viografiko" ? "/viografiko/" : `/${s}/`),
};

// Summaries from the old "Άρθρα" index page become descriptions + ordering.
const entries = Object.fromEntries(
  feed.feed.entry.map((e) => [
    e.link
      .find((l) => l.rel === "alternate")
      .href.split("/")
      .pop(),
    e,
  ]),
);
const summaries = {};
const order = [];
{
  const $ = cheerio.load(entries["blog-page_9.html"].content.$t);
  $("a[href*='/p/blog-page']").each((_, a) => {
    const file = $(a).attr("href").split("/").pop();
    order.push(file);
    // summary is the text that follows the link until the next link
    let t = "";
    let n = $(a).closest("p,div,b,span,h3,h2").length ? $(a).closest("p,div,h2,h3") : $(a);
    let sib = n.next();
    for (let i = 0; i < 4 && sib.length && !sib.find("a[href*='/p/']").length && !sib.is("a"); i++) {
      t += " " + sib.text();
      sib = sib.next();
    }
    summaries[file] = t.replace(/\s+/g, " ").trim();
  });
}

function clean(html) {
  html = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<!\[if[\s\S]*?<!\[endif\]>/g, "");
  const $ = cheerio.load(html, null, false);
  $("style,script,xml,meta,link,o\\:p").remove();
  // Word leaves stray "Normal 0 false false…" text when the comment is broken
  $("*")
    .contents()
    .filter((_, n) => n.type === "text" && /^\s*Normal\s+0\s+(false|true)/.test(n.data))
    .remove();
  $("span,font").each((_, el) => $(el).replaceWith($(el).contents()));
  $("*").each((_, el) => {
    for (const a of Object.keys(el.attribs || {})) {
      if (!["href", "src", "alt", "colspan", "rowspan", "id", "name"].includes(a)) $(el).removeAttr(a);
    }
  });
  // Bold-only short paragraphs → h2 (reviewed by hand later)
  $("p,div").each((_, el) => {
    const $el = $(el);
    const kids = $el.children();
    const text = $el.text().replace(/\s+/g, " ").trim();
    if (
      text &&
      text.length < 110 &&
      kids.length >= 1 &&
      kids.toArray().every((k) => ["b", "strong", "br"].includes(k.tagName)) &&
      $el.find("b,strong").text().replace(/\s+/g, " ").trim() === text &&
      !$el.find("img,table").length
    ) {
      $el.replaceWith(`<h2>${text.replace(/:$/, "")}</h2>`);
    }
  });
  $("p,div").each((_, el) => {
    const $el = $(el);
    if (!$el.text().trim() && !$el.find("img,iframe,table").length) $el.remove();
  });
  return $;
}

async function download(url, dir, i) {
  url = url.replace(/^\/\//, "https://").replace(/\/s\d+(-h)?\//, "/s1600/");
  const ext = (decodeURIComponent(url).match(/\.(jpe?g|png|gif|webp)(?:$|\?)/i)?.[1] || "jpg").toLowerCase();
  const file = path.join(dir, `${String(i).padStart(2, "0")}.${ext === "jpeg" ? "jpg" : ext}`);
  try {
    await fs.access(file);
    return file;
  } catch {}
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-", emDelimiter: "*" });
td.use(gfm);
td.keep(["table", "iframe"]);

const yaml = (v) => JSON.stringify(v);
const redirects = { "/2013/01/blog-post.html": "/" };
const report = [];

for (const [file, [kind, slug, category]] of Object.entries(MAP)) {
  const e = entries[file];
  if (!e) {
    report.push(`MISSING ${file}`);
    continue;
  }
  redirects[`/p/${file}`] = ROUTE[kind](slug);
  const $ = clean(e.content.$t);
  const assetDir = path.join(ROOT, "src/assets/content", slug);
  const mdDir = kind === "raw" ? path.join(ROOT, "migration/raw") : path.join(ROOT, "src/content", kind === "hub" ? "hubs" : "articles");
  await fs.mkdir(mdDir, { recursive: true });

  // images: prefer the full-size link target Blogger wraps around thumbnails
  let i = 0;
  const imgs = $("img").toArray();
  for (const img of imgs) {
    const $img = $(img);
    const parentA = $img.parent("a");
    const src =
      parentA.length && /googleusercontent|bp\.blogspot/.test(parentA.attr("href") || "") ? parentA.attr("href") : $img.attr("src");
    if (!src || !/googleusercontent|blogspot/.test(src)) continue;
    i++;
    try {
      const local = await download(src, assetDir, i);
      const rel = path.relative(mdDir, local).split(path.sep).join("/");
      const md = `<img src="${rel}" alt="">`;
      (parentA.length ? parentA : $img).replaceWith(md);
    } catch (err) {
      report.push(`IMG FAIL ${slug}: ${err.message}`);
    }
  }
  $("table").each((_, t) => $(t).wrap('<div class="table-wrap"></div>'));

  let md = td.turndown($.html());
  // turndown escapes our inline <img> markers; turn them into Markdown images
  md = md.replace(/<img src="([^"]+)" alt="">|&lt;img src="([^"]+)" alt=""&gt;/g, (_, a, b) => `![](${a || b})`);
  md = md
    .split("\n")
    .map((l) => l.replace(/^[ \t ]+/, "").replace(/[ \t ]+$/, ""))
    .filter((l) => l !== "[](#)")
    .map((l) => l.replace(/^\[\]\(#[^)]*\)\s*/, ""))
    .map((l) => (/^# /.test(l) ? "#" + l : l)) // page title is the only H1
    .join("\n");
  md = md.replace(/\n{3,}/g, "\n\n").trim();

  const title = e.title.$t.trim();
  const fm = [
    "---",
    `title: ${yaml(title)}`,
    `description: ${yaml(summaries[file] || "")}`,
    kind === "article" ? `category: ${yaml(category)}` : null,
    kind === "article" ? `order: ${order.indexOf(file) === -1 ? 99 : order.indexOf(file) + 1}` : null,
    `published: ${e.published.$t.slice(0, 10)}`,
    `updated: ${e.updated.$t.slice(0, 10)}`,
    `legacyUrl: ${yaml(`/p/${file}`)}`,
    "---",
    "",
  ]
    .filter((l) => l !== null)
    .join("\n");
  await fs.writeFile(path.join(mdDir, `${slug}.md`), fm + md + "\n");
  report.push(`${kind.padEnd(7)} ${slug.padEnd(42)} imgs=${i} words=${md.split(/\s+/).length}`);
}

// Portrait + header logo from the homepage
const home = await fs.readFile(path.join(ROOT, "migration/source/home.html"), "utf8");
const portrait = home.match(/<meta content='([^']+)' itemprop='image_url'/)?.[1];
const logo = home.match(/id='Header1_headerimg' src='([^']+)'/)?.[1];
const siteDir = path.join(ROOT, "src/assets/site");
if (portrait)
  await fs
    .rename(await download(portrait, siteDir, 1), path.join(siteDir, "portrait.jpg"))
    .catch((e) => report.push("portrait " + e.message));
if (logo)
  await fs.rename(await download(logo, siteDir, 2), path.join(siteDir, "old-header.png")).catch((e) => report.push("logo " + e.message));

await fs.mkdir(path.join(ROOT, "src/data"), { recursive: true });
await fs.writeFile(path.join(ROOT, "src/data/redirects.json"), JSON.stringify(redirects, null, 2) + "\n");
console.log(report.join("\n"));
