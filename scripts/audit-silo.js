/**
 * Reusable SILO & Internal Linking Audit Script
 * Run: node scripts/audit-silo.js
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "scratch"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

function normHref(href, srcFile) {
  let clean = href.split("#")[0].split("?")[0].trim();
  if (!clean || /^(mailto:|tel:|javascript:)/i.test(clean)) return null;
  if (/^https?:\/\//i.test(clean)) {
    if (clean.startsWith("https://goodiebag.web.id")) {
      clean = clean.replace("https://goodiebag.web.id", "") || "/";
    } else {
      return null;
    }
  }
  let rel = clean.startsWith("/")
    ? clean.replace(/^\/+/, "")
    : path.relative(ROOT, path.resolve(path.dirname(srcFile), clean)).replace(/\\/g, "/");
  if (!rel || rel === ".") return "index.html";
  if (rel.endsWith("/")) rel += "index.html";
  if (!rel.endsWith(".html")) {
    if (fs.existsSync(path.join(ROOT, rel + ".html"))) rel += ".html";
    else if (fs.existsSync(path.join(ROOT, rel, "index.html"))) rel += "/index.html";
  }
  return rel;
}

const files = walkHtml(ROOT);
const inCtx = new Map();
const outCtx = new Map();
const broken = [];

for (const f of files) {
  const rel = path.relative(ROOT, f).replace(/\\/g, "/");
  inCtx.set(rel, new Set());
  outCtx.set(rel, new Set());
}

for (const f of files) {
  const rel = path.relative(ROOT, f).replace(/\\/g, "/");
  const html = fs.readFileSync(f, "utf8");
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const ctxHtml = mainMatch ? mainMatch[1] : html;

  for (const m of html.matchAll(/<a\b[^>]+href=["']([^"']+)["']/gi)) {
    const target = normHref(m[1], f);
    if (target && !fs.existsSync(path.join(ROOT, target))) {
      broken.push({ source: rel, href: m[1], target });
    }
  }

  for (const m of ctxHtml.matchAll(/<a\b[^>]+href=["']([^"']+)["']/gi)) {
    const target = normHref(m[1], f);
    if (target && target !== rel && inCtx.has(target)) {
      outCtx.get(rel).add(target);
      inCtx.get(target).add(rel);
    }
  }
}

const blogs = [...inCtx.keys()].filter(
  (k) => k.startsWith("blog/") && k !== "blog/index.html" && k !== "blog/blog.html"
);
const orphanBlogs = blogs.filter((b) => inCtx.get(b).size === 0);

console.log(`Total HTML: ${files.length} | Blog articles: ${blogs.length}`);
console.log(`Broken internal links: ${broken.length}`);
console.log(`Contextual orphan blog articles: ${orphanBlogs.length}`);
if (orphanBlogs.length) console.log("  Orphans:", orphanBlogs.join(", "));

const souvenirSilo = {
  pilar: "blog/goodie-bag-souvenir.html",
  clusters: [
    "blog/isi-goodie-bag-souvenir.html",
    "blog/desain-goodie-bag-souvenir-custom-logo.html",
    "blog/pesan-goodie-bag-souvenir-partai-besar.html",
  ],
};

console.log("\nSILO Check (goodie-bag-souvenir):");
console.log(`  Pilar inbound (${inCtx.get(souvenirSilo.pilar).size}):`, [...inCtx.get(souvenirSilo.pilar)].join(", "));
for (const c of souvenirSilo.clusters) {
  const toPilar = outCtx.get(c).has(souvenirSilo.pilar);
  const fromPilar = outCtx.get(souvenirSilo.pilar).has(c);
  console.log(`  Cluster ${c}: toPilar=${toPilar}, fromPilar=${fromPilar}, inbound=${inCtx.get(c).size}`);
}
