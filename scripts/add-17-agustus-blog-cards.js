const fs=require('fs');
const cards=[['goodie-bag-17-agustus','acara-kegiatan'],['isi-goodie-bag-17-agustus','ide-paket'],['desain-goodie-bag-17-agustus','ide-paket'],['pesan-goodie-bag-17-agustus-custom','teknis-order']];
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const markup=cards.map(([slug,category])=>{
 const html=fs.readFileSync(`blog/${slug}.html`,'utf8');
 const title=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
 const desc=html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
 const figure=html.match(/<figure class="article-image-box[\s\S]*?<img src="([^"]+)"[\s\S]*?alt="([^"]+)"/);
 if(!title||!desc||!figure)throw Error(`Missing card fields: ${slug}`);
 const url=`/blog/${slug}`;
 return `          <!-- Card: ${slug} -->\n          <div class="col-12 col-md-6 col-lg-4 article-card-item" data-slug="${slug}" data-category="${category}">\n            <article class="blog-card h-100 shadow-sm border rounded-4 overflow-hidden bg-white d-flex flex-column">\n              <a href="${url}" class="d-block text-decoration-none blog-card-img-link" aria-label="${escape(title)}"><div class="blog-card-img-wrap position-relative" style="aspect-ratio:16/9;overflow:hidden;background:#f1f5f9;"><img src="${figure[1]}" width="1536" height="1024" loading="lazy" decoding="async" alt="${escape(figure[2])}" class="w-100 h-100 object-fit-cover transition-transform"></div></a>\n              <div class="blog-card-body p-4 d-flex flex-column flex-grow-1"><h2 class="blog-card-title h5 text-navy fw-bold mb-2"><a href="${url}" class="text-decoration-none text-navy hover-primary">${title}</a></h2><p class="blog-card-excerpt text-secondary small mb-3 flex-grow-1">${desc}</p><div class="mt-auto pt-2 border-top"><a href="${url}" class="blog-card-cta fw-bold text-primary text-decoration-none small d-inline-flex align-items-center gap-1">Baca Selengkapnya <span aria-hidden="true">&rarr;</span></a></div></div>\n            </article>\n          </div>`;
}).join('\n');
for(const file of ['blog/index.html','blog/blog.html']){
 const html=fs.readFileSync(file,'utf8'), marker='<div class="row g-4" id="blogArticlesGrid">';
 if(!html.includes(marker)||cards.some(([slug])=>html.includes(`data-slug="${slug}"`)))throw Error(`Unsafe insertion: ${file}`);
 fs.writeFileSync(file,html.replace(marker,`${marker}\n${markup}`));console.log(`Updated ${file}`);
}
