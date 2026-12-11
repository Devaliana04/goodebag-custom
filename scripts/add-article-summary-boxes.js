const fs = require('fs');
const slugs = [
  'goodie-bag-natal', 'isi-goodie-bag-natal', 'desain-goodie-bag-natal', 'pesan-goodie-bag-natal-custom',
  'goodie-bag-lebaran', 'bahan-goodie-bag-lebaran-untuk-hampers',
  'goodie-bag-lebaran-custom-untuk-hampers-perusahaan', 'vendor-goodie-bag-lebaran-custom',
  'harga-goodie-bag-custom-2027', 'perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester',
  'teknik-cetak-logo-goodie-bag-custom', 'cara-menghitung-anggaran-goodie-bag-custom'
];

for (const slug of slugs) {
  const file = `blog/${slug}.html`;
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-ringkasan-inti="true"')) throw new Error(`Summary already exists: ${slug}`);
  let summary;
  let summaryId = '';
  const natal = html.match(/<h2 id="ringkasan"[^>]*>Ringkasan<\/h2>\s*(<p>[\s\S]*?<\/p>)\s*(<ul>[\s\S]*?<\/ul>)/);
  if (natal) {
    summary = natal[2];
    summaryId = ' id="ringkasan"';
    html = html.replace(natal[0], natal[1]);
  } else {
    const brief = html.match(/<p><strong>Ringkasan Inti<\/strong><\/p>\s*(<ul>[\s\S]*?<\/ul>)/);
    if (!brief) throw new Error(`No summary found in ${slug}`);
    summary = brief[1];
    html = html.replace(brief[0], '');
  }
  const list = summary.replace('<ul>', '<ul class="mb-0 ps-3">');
  const box = `                <div${summaryId} data-ringkasan-inti="true" class="p-3 bg-light rounded-3 border-start border-4 my-4" style="border-color:#d97706!important;">\n                  <h4 class="h6 fw-bold text-navy mb-2">📌 Ringkasan Inti Panduan:</h4>\n                  ${list}\n                </div>\n\n`;
  const marker = '                <!-- Table of Contents -->';
  if (!html.includes(marker)) throw new Error(`Missing TOC marker: ${slug}`);
  html = html.replace(marker, box + marker);
  fs.writeFileSync(file, html, 'utf8');
  console.log(`Added summary: ${slug}`);
}
