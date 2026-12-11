const fs = require('fs');
const slugs = [
  'goodie-bag-natal', 'isi-goodie-bag-natal', 'desain-goodie-bag-natal', 'pesan-goodie-bag-natal-custom',
  'goodie-bag-lebaran', 'bahan-goodie-bag-lebaran-untuk-hampers',
  'goodie-bag-lebaran-custom-untuk-hampers-perusahaan', 'vendor-goodie-bag-lebaran-custom',
  'harga-goodie-bag-custom-2027', 'perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester',
  'teknik-cetak-logo-goodie-bag-custom', 'cara-menghitung-anggaran-goodie-bag-custom'
];

function replaceOnce(source, pattern, replacement, label) {
  let count = 0;
  const output = source.replace(pattern, (...args) => { count++; return typeof replacement === 'function' ? replacement(...args) : replacement; });
  if (count !== 1) throw new Error(`Expected one ${label}; found ${count}`);
  return output;
}

for (const slug of slugs) {
  const file = `blog/${slug}.html`;
  let html = fs.readFileSync(file, 'utf8');
  html = replaceOnce(html, /<main id="main-content">\s*<section class="section-padding pt-0">\s*<div class="container article-detail-container">\s*<div class="row g-4 g-xl-5">\s*<div class="col-12">\s*<article class="article-reading-canvas">/, '<main id="main-content" class="article-page-container article-reading-canvas my-4">\n    <div class="container article-detail-container">\n      <div class="row justify-content-center">\n        <div class="col-12 col-lg-10">\n          <article>', 'main opening');
  html = replaceOnce(html, /\s*<\/article>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/section>\s*<\/main>/, '\n          </article>\n        </div>\n      </div>\n    </div>\n  </main>', 'main closing');
  html = replaceOnce(html, /<header class="mb-4">\s*<div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-light border text-primary font-xs fw-bold mb-3">[\s\S]*?<\/div>\s*(<h1[^>]*>[\s\S]*?<\/h1>)\s*<div class="d-flex flex-wrap align-items-center gap-2 text-muted small pb-3 border-bottom">/, (_, h1) => `<header class="mb-4 text-center">\n                ${h1.replace(' font-serif','')}\n                <div class="article-meta-info d-flex flex-wrap align-items-center justify-content-center gap-3 text-muted small">`, 'article header');
  html = replaceOnce(html, '<div class="content-body" style="font-size:1.05rem;line-height:1.85;">', '<div class="article-content mt-4">', 'article content');
  html = replaceOnce(html, /\s*<!-- Ecosystem Banner Note -->[\s\S]*?<!-- Table of Contents -->/, '\n                <!-- Table of Contents -->', 'ecosystem banner');
  html = replaceOnce(html, 'class="article-toc my-4 p-3 rounded-3 bg-slate-50 border"', 'class="article-toc"', 'toc style');
  html = replaceOnce(html, 'class="article-toc-title fw-bold text-navy mb-2 d-flex align-items-center gap-2"', 'class="article-toc-title"', 'toc heading');
  html = replaceOnce(html, '<ul class="mb-0 ps-3 small" style="line-height: 1.8;">', '<ul>', 'toc list');
  html = html.replace(/<table class="table table-bordered table-striped align-middle small">/g, '<table class="table table-bordered table-hover align-middle">').replace(/<thead class="table-dark">/g, '<thead class="table-primary text-navy">');
  html = html.replace(/<figure class="article-image-box([^"]*)" style="[^"]*">/g, '<figure class="article-image-box$1" style="max-width: 640px; margin-inline: auto;">');
  html = html.replace(/<p>---<\/p>/g, '');
  const figures = [...html.matchAll(/<figure class="article-image-box\b[\s\S]*?<\/figure>/g)];
  if (figures.length !== 2) throw new Error(`${slug}: expected two article figures, found ${figures.length}`);
  const second = figures[1][0];
  html = html.replace(second, '');
  const tocEnd = html.indexOf('</nav>', html.indexOf('<nav class="article-toc"'));
  const afterToc = html.slice(tocEnd + 6);
  const headings = [...afterToc.matchAll(/<h2\b[^>]*>/g)];
  if (headings.length < 3) throw new Error(`${slug}: insufficient section headings`);
  const insertion = tocEnd + 6 + headings[2].index;
  html = html.slice(0, insertion) + '\n' + second + '\n' + html.slice(insertion);
  fs.writeFileSync(file, html, 'utf8');
  console.log(`Aligned ${slug}`);
}
