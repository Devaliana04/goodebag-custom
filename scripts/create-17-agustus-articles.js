const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sharp = require('sharp');
const { renderArticlePage } = require('./article-template');
const source = fs.readFileSync('C:/Users/LENOVO/Downloads/goodie-bag-17-agustus-pilar-cluster.md','utf8').replace(/\r\n/g,'\n');
const prior = fs.readFileSync(path.join(__dirname,'create-natal-articles.js'),'utf8');
const helpers = prior.slice(prior.indexOf('function slugify('),prior.indexOf('function splitArticle('));
const {slugify,markdownToHtml} = vm.runInNewContext(`${helpers}\n({slugify,markdownToHtml})`);
const base='C:/Users/LENOVO/.codex/generated_images/01a262e7-ed8a-70b0-b034-ca38808ef4bb';
const images=[
 ['c87aaed4-81b4-4207-a112-3f0c53ff9ae1','pilar-tas','Tas merah putih bermotif bintang dan umbul-umbul untuk perayaan 17 Agustus'],
 ['314bcb53-fdd2-4754-8139-da7368691f74','pilar-paket','Tas merah putih dengan buku catatan, tumbler, dan alat tulis di atas meja'],
 ['e0e1dc1f-b1bb-4618-b9a8-311e47cefd7b','isi-anak','Tas serut merah putih dengan buku aktivitas dan krayon'],
 ['795d95a2-10b0-4c6e-a82c-88d69c84d321','isi-hadiah','Tas hadiah merah putih bersama buku catatan, tempat pensil, dan botol minum'],
 ['b8deed56-a5dc-478a-92e6-8a3f35bb908a','desain-pita','Tas kanvas krem dengan desain pita dan bintang merah putih'],
 ['32bfcca1-8680-4d00-8333-fc87129b2ebd','desain-sampel','Tas merah bermotif putih di samping sampel warna dan alat gambar'],
 ['3d0a2ee8-9b8e-4a4a-ba88-0aa47abdbb46','pesan-sampel','Dua contoh tas merah putih dengan sampel bahan dan meteran di meja'],
 ['8692f751-badc-4cdf-9130-54441e8d7eca','pesan-jahitan','Detail jahitan pegangan tas merah putih dengan penggaris di meja kerja']
];
const labels=['ARTIKEL PILAR','CLUSTER 1','CLUSTER 2','CLUSTER 3'];
const articles=labels.map((label,i)=>{
 const start=source.indexOf(`## ${label}`), end=i<3?source.indexOf(`## ${labels[i+1]}`,start):source.length;
 if(start<0||end<0)throw Error(`Missing section ${label}`);
 const block=source.slice(start,end);const get=k=>(block.match(new RegExp(`^${k}:\\s*(.+)$`,'m'))||[])[1]?.trim();
 const title=block.match(/^# (.+)$/m)?.[1];if(!title||!get('Slug'))throw Error(`Missing metadata for ${label}`);
 return {slug:get('Slug'),title,metaTitle:get('Meta Title'),metaDescription:get('Meta Description'),focus:get('Focus Keyphrase'),body:block.slice(block.indexOf(`# ${title}`)+title.length+2).trim()};
});
function once(input,pattern,replacement,label){let n=0;const out=input.replace(pattern,(...a)=>{n++;return typeof replacement==='function'?replacement(...a):replacement});if(n!==1)throw Error(`Expected ${label}, got ${n}`);return out;}
async function main(){
 const dir=path.resolve('assets/images/blog/17-agustus');fs.mkdirSync(dir,{recursive:true});
 for(const [id,name] of images){const out=path.join(dir,`${name}.webp`);if(fs.existsSync(out))throw Error(`Refusing overwrite ${out}`);await sharp(path.join(base,`exec-${id}.png`)).resize({width:1600,withoutEnlargement:true}).webp({quality:80}).toFile(out);}
 for(let i=0;i<articles.length;i++){
  const a=articles[i];const out=path.resolve('blog',`${a.slug}.html`);if(fs.existsSync(out))throw Error(`Refusing overwrite ${out}`);
  const sum=a.body.match(/^## Ringkasan\s*\n+([\s\S]*?)(?=^## )/m);if(!sum)throw Error(`Missing summary: ${a.slug}`);
  const points=[...sum[1].matchAll(/^- (.+)$/gm)].map(x=>x[1]);if(points.length<3)throw Error(`Incomplete summary: ${a.slug}`);
  const intro=a.body.slice(0,a.body.indexOf(sum[0])).trim();const after=a.body.slice(a.body.indexOf(sum[0])+sum[0].length).trim();
  const lead=intro.split(/\n\s*\n/)[0].trim();let remainingIntro=intro.slice(lead.length).trim();
  let body=(remainingIntro+'\n\n'+after).replace(/^---\s*$/gm,'').replace(/\]\((\/blog\/[^)\s]+)\/\)/g,']($1)');
  const toc=[...body.matchAll(/^## (.+)$/gm)].map(m=>({id:m[1]==='Kesimpulan'?'kesimpulan-artikel':slugify(m[1]),text:m[1]})).filter(x=>x.id!=='kesimpulan-artikel');
  let content=markdownToHtml(body).replace(/<table class="table table-bordered table-striped align-middle small">/g,'<table class="table table-bordered table-hover align-middle">').replace(/<thead class="table-dark">/g,'<thead class="table-primary text-navy">');
  if(i===1) content=content.replace('<p>Pilih satu barang utama dan satu atau dua pelengkap. Jumlah barang bukan ukuran tunggal kualitas hadiah. Panitia dapat mengutamakan ketahanan produk dan manfaat yang sesuai daripada memilih banyak aksesori dengan fungsi serupa.</p>', '<p>Pilih satu barang utama dan satu atau dua pelengkap. Jumlah barang bukan ukuran tunggal kualitas hadiah. Panitia dapat mengutamakan ketahanan produk dan manfaat yang sesuai daripada memilih banyak aksesori dengan fungsi serupa.</p><p>Untuk lomba di luar ruangan, kipas tangan yang aman dan sesuai usia dapat menjadi pelengkap yang berguna. Memo atau buku catatan kecil juga cocok untuk peserta remaja dan dewasa. Periksa ukuran dan jumlahnya agar isi tetap sesuai anggaran dan kapasitas tas; tanyakan ketersediaan produk kepada admin.</p>');
  const second=images[i*2+1];const figure=`<figure class="article-image-box my-4" style="max-width:640px;margin-inline:auto"><img src="../assets/images/blog/17-agustus/${second[1]}.webp" width="1536" height="1024" loading="lazy" decoding="async" alt="${second[2]}" class="img-fluid rounded-3"><figcaption class="article-image-caption text-center mt-2 small text-muted">Ilustrasi: ${second[2]}.</figcaption></figure>`;
  const headings=[...content.matchAll(/<h2\b/g)];if(headings.length<3)throw Error(`Missing headings ${a.slug}`);content=content.slice(0,headings[2].index)+figure+'\n'+content.slice(headings[2].index);
  if(i===0)content+=`<p>Untuk konteks yang berbeda, <a href="https://www.cnbcindonesia.com/lifestyle/20260817142649-34-760021/penampakan-isi-goodie-bag-upacara-hut-ke-81-ri-di-istana">liputan CNBC Indonesia tentang bingkisan upacara HUT ke-81 RI di Istana</a> menyebut buku, kaus, topi, tumbler, serta permainan tradisional. Ini adalah contoh bingkisan acara tersebut, bukan daftar isi resmi untuk perayaan lain atau paket yang otomatis tersedia.</p>`;
  content+=`<section class="my-5 border-top pt-4"><h2 class="h4 fw-bold">Panduan terkait goodie bag 17 Agustus</h2><ul>${articles.filter(x=>x!==a).map(x=>`<li><a href="/blog/${x.slug}">${x.title}</a></li>`).join('')}<li><a href="/blog/goodie-bag-sekolah">Panduan goodie bag kegiatan sekolah</a></li></ul></section>`;
  const main=images[i*2];let html=renderArticlePage({slug:a.slug,title:a.title,metaTitle:a.metaTitle,metaDescription:a.metaDescription,focusKeyphrase:a.focus,datePublished:'2026-12-11',dateModified:'2026-12-11',dateFormatted:'11 Desember 2026',author:'Devaliana Tensa',readingTime:'10 Menit',imagePath:`../assets/images/blog/17-agustus/${main[1]}.webp`,imageAlt:main[2],imageCaption:`Ilustrasi: ${main[2]}.`,breadcrumbs:a.title,tocItems:toc,leadText:lead,contentHtml:content,faqItems:[],relatedArticles:[]});
  html=once(html,/<main id="main-content">\s*<section class="section-padding pt-0">\s*<div class="container article-detail-container">\s*<div class="row g-4 g-xl-5">\s*<div class="col-12">\s*<article class="article-reading-canvas">/,'<main id="main-content" class="article-page-container article-reading-canvas my-4"><div class="container article-detail-container"><div class="row justify-content-center"><div class="col-12 col-lg-10"><article>','main');
  html=once(html,/\s*<\/article>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/section>\s*<\/main>/,'</article></div></div></div></main>','end main');
  html=once(html,/<header class="mb-4">\s*<div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-light border text-primary font-xs fw-bold mb-3">[\s\S]*?<\/div>\s*(<h1[^>]*>[\s\S]*?<\/h1>)\s*<div class="d-flex flex-wrap align-items-center gap-2 text-muted small pb-3 border-bottom">/,(_,h1)=>`<header class="mb-4 text-center">${h1.replace(' font-serif','')}<div class="article-meta-info d-flex flex-wrap align-items-center justify-content-center gap-3 text-muted small">`,'header');
  html=once(html,'<div class="content-body" style="font-size:1.05rem;line-height:1.85;">','<div class="article-content mt-4">','content');
  const summary=`<div id="ringkasan" data-ringkasan-inti="true" class="p-3 bg-light rounded-3 border-start border-4 my-4" style="border-color:#d97706!important"><h4 class="h6 fw-bold text-navy mb-2">📌 Ringkasan Inti Panduan:</h4><ul class="mb-0 ps-3">${points.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  html=once(html,/\s*<!-- Ecosystem Banner Note -->[\s\S]*?<!-- Table of Contents -->/,`${summary}\n<!-- Table of Contents -->`,'summary');
  html=html.replace('class="article-toc my-4 p-3 rounded-3 bg-slate-50 border"','class="article-toc"').replace('class="article-toc-title fw-bold text-navy mb-2 d-flex align-items-center gap-2"','class="article-toc-title"').replace('<ul class="mb-0 ps-3 small" style="line-height: 1.8;">','<ul>');
  html=html.replace('max-width: 720px; margin-inline: auto;','max-width: 640px; margin-inline: auto;').replace('href="/produk#kulit-etnik"','href="/produk/goodie-bag-etnik-goni-tenun-ikat"');
  html=html.replace(/,\s*\{\s*"@type": "FAQPage",[\s\S]*?"mainEntity": \[\s*\]\s*\}/,'').replace(/\s*<li><a href="#faq-section">Pertanyaan yang Sering Diajukan \(FAQ\)<\/a><\/li>/,'').replace(/\s*<!-- FAQ Section -->[\s\S]*?<!-- WhatsApp CTA Box -->/,'\n<!-- WhatsApp CTA Box -->');
  html=require('./fix-faq-17-agustus').formatFaq(html,a.slug);
  html=require('./related-17-agustus').addRelatedCards(html,a.slug);
  fs.writeFileSync(out,html,'utf8');console.log(`Created ${a.slug}`);
 }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
