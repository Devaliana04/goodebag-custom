const fs = require('fs');
const cards = [
  ['harga-goodie-bag-custom-2027','harga-anggaran'],
  ['perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester','bahan'],
  ['teknik-cetak-logo-goodie-bag-custom','teknis-order'],
  ['cara-menghitung-anggaran-goodie-bag-custom','harga-anggaran'],
  ['goodie-bag-lebaran','acara-kegiatan'],
  ['bahan-goodie-bag-lebaran-untuk-hampers','bahan'],
  ['goodie-bag-lebaran-custom-untuk-hampers-perusahaan','ide-paket'],
  ['vendor-goodie-bag-lebaran-custom','vendor-mutu'],
  ['goodie-bag-natal','acara-kegiatan'],
  ['isi-goodie-bag-natal','ide-paket'],
  ['desain-goodie-bag-natal','ide-paket'],
  ['pesan-goodie-bag-natal-custom','teknis-order']
];
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const markup=cards.map(([slug,category])=>{
  const page=fs.readFileSync(`blog/${slug}.html`,'utf8');
  const title=page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  const desc=page.match(/<meta name="description" content="([^"]+)"/i)?.[1];
  const figure=page.match(/<figure class="article-image-box[\s\S]*?<img src="([^"]+)"[\s\S]*?alt="([^"]+)"/);
  if(!title||!desc||!figure)throw new Error(`Missing card fields: ${slug}`);
  const url=`/blog/${slug}`;
  return `          <!-- Card: ${slug} -->\n          <div class="col-12 col-md-6 col-lg-4 article-card-item" data-slug="${slug}" data-category="${category}">\n            <article class="blog-card h-100 shadow-sm border rounded-4 overflow-hidden bg-white d-flex flex-column">\n              <a href="${url}" class="d-block text-decoration-none blog-card-img-link" aria-label="${escape(title)}">\n                <div class="blog-card-img-wrap position-relative" style="aspect-ratio:16/9;overflow:hidden;background:#f1f5f9;"><img src="${figure[1]}" width="1200" height="675" loading="lazy" decoding="async" alt="${escape(figure[2])}" class="w-100 h-100 object-fit-cover transition-transform"></div>\n              </a>\n              <div class="blog-card-body p-4 d-flex flex-column flex-grow-1">\n                <h2 class="blog-card-title h5 text-navy fw-bold mb-2"><a href="${url}" class="text-decoration-none text-navy hover-primary">${title}</a></h2>\n                <p class="blog-card-excerpt text-secondary small mb-3 flex-grow-1">${desc}</p>\n                <div class="mt-auto pt-2 border-top"><a href="${url}" class="blog-card-cta fw-bold text-primary text-decoration-none small d-inline-flex align-items-center gap-1">Baca Selengkapnya <span aria-hidden="true">&rarr;</span></a></div>\n              </div>\n            </article>\n          </div>`;
}).join('\n');
for(const file of ['blog/index.html','blog/blog.html']){
  const original=fs.readFileSync(file,'utf8');
  const marker='<div class="row g-4" id="blogArticlesGrid">';
  if(process.argv.includes('--check')){
    for(const [slug] of cards){
      if(original.split(`data-slug="${slug}"`).length!==2)throw new Error(`Missing or duplicate card: ${file} ${slug}`);
    }
    console.log(`Verified ${cards.length} cards: ${file}`);
    continue;
  }
  if(!original.includes(marker)||cards.some(([slug])=>original.includes(`data-slug="${slug}"`)))throw new Error(`Cannot safely insert cards: ${file}`);
  fs.writeFileSync(file,original.replace(marker,`${marker}\n${markup}`));
  console.log(`Updated ${file}`);
}
