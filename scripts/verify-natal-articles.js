const fs = require('fs');

const slugs = [
  'goodie-bag-natal',
  'isi-goodie-bag-natal',
  'desain-goodie-bag-natal',
  'pesan-goodie-bag-natal-custom'
];

let passed = true;
for (const slug of slugs) {
  const html = fs.readFileSync(`blog/${slug}.html`, 'utf8');
  const schemaMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  const figures = [...html.matchAll(/<figure class="article-image-box/g)].length;
  const tables = [...html.matchAll(/<table /g)].length;
  const hasToc = html.includes('Daftar Isi Artikel');
  const natalAssets = [...html.matchAll(/assets\/images\/blog\/natal\/[^" ]+\.webp/g)].length;
  try {
    const graph = JSON.parse(schemaMatch[1])['@graph'];
    const types = graph.map(item => Array.isArray(item['@type']) ? item['@type'].join(',') : item['@type']);
    const valid = figures >= 2 && tables >= 1 && hasToc && natalAssets >= 2 && types.includes('BreadcrumbList') && types.includes('FAQPage');
    console.log(`${slug}: ${valid ? 'PASS' : 'FAIL'} (figures=${figures}, tables=${tables}, natal-assets=${natalAssets})`);
    passed &&= valid;
  } catch (error) {
    console.error(`${slug}: FAIL (invalid JSON-LD: ${error.message})`);
    passed = false;
  }
}

const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const robots = fs.readFileSync('robots.txt', 'utf8');
const sitemapValid = slugs.every(slug => sitemap.includes(`/blog/${slug}</loc>`));
const robotsValid = robots.includes('Sitemap: https://goodiebag.web.id/sitemap.xml');
console.log(`sitemap: ${sitemapValid ? 'PASS' : 'FAIL'}`);
console.log(`robots sitemap directive: ${robotsValid ? 'PASS' : 'FAIL'}`);
process.exit(passed && sitemapValid && robotsValid ? 0 : 1);
