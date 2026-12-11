const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sharp = require('sharp');
const { renderArticlePage } = require('./article-template');

const source = fs.readFileSync('C:/Users/LENOVO/Downloads/goodiebag/harga-goodie-bag-custom-2027.md', 'utf8').replace(/\r\n/g, '\n');
const prior = fs.readFileSync(path.join(__dirname, 'create-natal-articles.js'), 'utf8');
const { slugify, markdownToHtml } = vm.runInNewContext(`${prior.slice(prior.indexOf('function slugify('), prior.indexOf('function splitArticle('))}\n({slugify, markdownToHtml})`);
const imageBase = 'C:/Users/LENOVO/.codex/generated_images/01a262e7-ed8a-70b0-b034-ca38808ef4bb';
const images = [
  ['a1ba0dd8-d621-4b60-9ab5-842849108173','pilihan-tas','Tiga goodie bag warna biru dan krem di atas meja'],
  ['1cf27b46-6ce3-4c7a-8f35-2dc7bfc77d83','ukuran-biaya','Tas kain krem dengan meteran kalkulator dan contoh kain di meja'],
  ['c4deea04-2f38-4b45-a495-229d707e5567','perbandingan-bahan','Contoh kain beragam warna dan tekstur untuk goodie bag'],
  ['5665817e-9f3c-4006-a803-5f5af1227aee','tekstur-kain','Detail tekstur bahan kain untuk tas goodie bag'],
  ['0627a8ed-bb35-489a-a617-2ffd726d0e92','sablon-logo','Tas kain dan perlengkapan sablon di atas meja kerja'],
  ['16dca471-57b9-462a-b343-6ffdf33ce809','bordir-logo','Detail dekorasi bordir pada tas kain dan contoh cetak'],
  ['f58d09ee-d9a2-4273-bfce-bc79d289d516','hitung-anggaran','Tas kain bersama kalkulator dan alat ukur untuk perencanaan anggaran'],
  ['f438b84b-1294-4e57-8748-e2edfc40176f','pesanan-banyak','Tumpukan tas kain dan kalkulator di meja kerja']
];
const labels = ['ARTIKEL PILAR', 'CLUSTER 1', 'CLUSTER 2', 'CLUSTER 3'];
const articles = labels.map((label, i) => {
  const start = source.indexOf(`## ${label}`);
  const block = source.slice(start, i < 3 ? source.indexOf(`## ${labels[i+1]}`, start) : undefined);
  const get = key => (block.match(new RegExp(`\\*\\*${key}:\\*\\*\\s*([^\\n]+)`)) || [])[1]?.trim();
  const title = (block.match(/^# (.+)$/m) || [])[1];
  if (!get('Slug') || !title) throw new Error(`Brief tidak lengkap: ${label}`);
  return {slug:get('Slug'),title,metaTitle:get('Meta Title'),metaDescription:get('Meta Description'),focus:get('Focus Keyphrase'),body:block.slice(block.indexOf(`# ${title}`)+title.length+2).trim()};
});

async function main() {
  const dir = path.resolve('assets/images/blog/harga-custom-2027');
  fs.mkdirSync(dir, {recursive:true});
  for (const [id,name] of images) await sharp(path.join(imageBase, `exec-${id}.png`)).resize({width:1600,withoutEnlargement:true}).webp({quality:80}).toFile(path.join(dir, `${name}.webp`));
  for (let i=0; i<articles.length; i++) {
    const a=articles[i];
    const output=path.resolve('blog',`${a.slug}.html`);
    if (fs.existsSync(output)) throw new Error(`Halaman sudah ada, dibatalkan: ${output}`);
    const tocItems=[...a.body.matchAll(/^## (.+)$/gm)].map(m=>({id:m[1]==='Kesimpulan'?'kesimpulan-artikel':slugify(m[1]),text:m[1]})).filter(x=>x.id!=='kesimpulan-artikel');
    const main=images[i*2], extra=images[i*2+1];
    const figure=`<figure class="article-image-box my-5" style="max-width:720px;margin-inline:auto"><img src="../assets/images/blog/harga-custom-2027/${extra[1]}.webp" width="1200" height="675" loading="lazy" decoding="async" alt="${extra[2]}" class="img-fluid rounded-3"><figcaption class="small text-muted text-center">Ilustrasi: ${extra[2]}.</figcaption></figure>`;
    let contentHtml=markdownToHtml(a.body);
    contentHtml=contentHtml.replace('<h2 id="kesimpulan-artikel"',`${figure}<h2 id="kesimpulan-artikel"`);
    if(!contentHtml.includes(`${extra[1]}.webp`)) contentHtml+=figure;
    contentHtml += `<section class="my-5 border-top pt-4"><h2 class="h4 fw-bold">Panduan terkait</h2><ul>${articles.filter(x=>x.slug!==a.slug).map(x=>`<li><a href="/blog/${x.slug}">${x.title}</a></li>`).join('')}<li><a href="/blog/harga-goodie-bag">Panduan harga goodie bag</a></li></ul></section>`;
    let html=renderArticlePage({slug:a.slug,title:a.title,metaTitle:a.metaTitle,metaDescription:a.metaDescription,focusKeyphrase:a.focus,datePublished:'2026-12-11',dateModified:'2026-12-11',dateFormatted:'11 Desember 2026',author:'Devaliana Tensa',readingTime:'10 Menit',imagePath:`../assets/images/blog/harga-custom-2027/${main[1]}.webp`,imageAlt:main[2],imageCaption:`Ilustrasi: ${main[2]}.`,breadcrumbs:a.title,tocItems,leadText:`${a.focus} bergantung pada spesifikasi bahan, ukuran, desain, jumlah pesanan, dan kebutuhan pengiriman.`,contentHtml,faqItems:[],relatedArticles:[]});
    html=html.replace(/,\s*\{\s*"@type": "FAQPage",[\s\S]*?"mainEntity": \[\s*\]\s*\}/,'');
    html=html.replace(/\s*<li><a href="#faq-section">Pertanyaan yang Sering Diajukan \(FAQ\)<\/a><\/li>/,'');
    if (!html.includes('id="kesimpulan-artikel"')) html=html.replace(/\s*<li><a href="#kesimpulan-artikel">Kesimpulan<\/a><\/li>/,'');
    html=html.replace(/\s*<!-- FAQ Section -->[\s\S]*?<!-- WhatsApp CTA Box -->/,'\n                <!-- WhatsApp CTA Box -->');
    fs.writeFileSync(output,html,'utf8');
    console.log(`Dibuat: ${a.slug}`);
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
