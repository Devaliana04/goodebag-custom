const fs = require('fs');
const path = require('path');
const vm = require('vm');
const sharp = require('sharp');
const { renderArticlePage } = require('./article-template');

const brief = fs.readFileSync('C:/Users/LENOVO/Downloads/goodie-bag-lebaran/goodie-bag-lebaran.md', 'utf8').replace(/\r\n/g, '\n');
const previous = fs.readFileSync(path.join(__dirname, 'create-natal-articles.js'), 'utf8');
const helpers = previous.slice(previous.indexOf('function slugify('), previous.indexOf('function splitArticle('));
const { slugify, markdownToHtml } = vm.runInNewContext(`${helpers}\n({slugify, markdownToHtml})`);
const base = 'C:/Users/LENOVO/.codex/generated_images/01a262e7-ed8a-70b0-b034-ca38808ef4bb/';
const assets = [
  ['9157c2b0-3b4c-413d-95d0-cbf8c4042923', 'pilar-tas', 'Tas goodie bag Lebaran hijau dengan ornamen ketupat emas'],
  ['a1d6e0bc-cc61-4e21-a2f8-9fef14b81e06', 'pilar-hampers', 'Tas bingkisan Lebaran dengan kurma dan kue kering'],
  ['49232d6c-a279-401f-8f45-61bd69274639', 'bahan-swatch', 'Contoh bahan tas dan goodie bag untuk hampers Lebaran'],
  ['368aaef8-c494-4036-9c50-0d307d783289', 'bahan-blacu', 'Tas kain natural untuk membawa kotak hampers Lebaran'],
  ['29c96926-0ec4-42fc-82ae-b6d5a011ee80', 'perusahaan-merchandise', 'Goodie bag Lebaran untuk perusahaan dengan tumbler dan notebook'],
  ['3148946b-b004-4c4c-aecb-96737869438e', 'perusahaan-hampers', 'Goodie bag hampers Lebaran dengan kurma dan kue'],
  ['180f12fa-a82b-4e63-9e75-7450af8b4717', 'vendor-perencanaan', 'Perencanaan tas Lebaran dengan contoh bahan dan meteran'],
  ['6011272f-e7f6-48cb-ace4-de956b1ea642', 'vendor-quality-control', 'Pemeriksaan jahitan dan pegangan goodie bag Lebaran']
];
const labels = ['ARTIKEL PILAR', 'CLUSTER 1', 'CLUSTER 2', 'CLUSTER 3'];
const blocks = labels.map((label, i) => brief.slice(brief.indexOf(`## ${label}`), i < 3 ? brief.indexOf(`## ${labels[i+1]}`) : undefined));
const articles = blocks.map(block => {
  const get = key => (block.match(new RegExp(`\\*\\*${key}:\\*\\*\\s*([^\\n]+)`)) || [])[1]?.trim();
  const title = (block.match(/^# (.+)$/m) || [])[1];
  return { slug: get('Slug'), title, metaTitle: get('Meta Title'), metaDescription: get('Meta Description'), focus: get('Focus Keyphrase'), body: block.slice(block.indexOf(`# ${title}`) + title.length + 2).trim() };
});

async function main() {
  const dir = path.resolve('assets/images/blog/lebaran');
  fs.mkdirSync(dir, { recursive: true });
  for (const [id, name] of assets) await sharp(`${base}exec-${id}.png`).resize({width: 1600, withoutEnlargement: true}).webp({quality: 80}).toFile(path.join(dir, `${name}.webp`));
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    const matches = [...a.body.matchAll(/^## (.+)$/gm)];
    const tocItems = matches.map(m => ({id: m[1] === 'Kesimpulan' ? 'kesimpulan-artikel' : slugify(m[1]), text: m[1]})).filter(x => x.id !== 'kesimpulan-artikel');
    const mainAsset = assets[i * 2], second = assets[i * 2 + 1];
    const imagePath = `../assets/images/blog/lebaran/${mainAsset[1]}.webp`;
    const figure = `<figure class="article-image-box my-5" style="max-width:720px;margin-inline:auto"><img src="../assets/images/blog/lebaran/${second[1]}.webp" width="1200" height="675" loading="lazy" decoding="async" alt="${second[2]}" class="img-fluid rounded-3"><figcaption class="small text-muted text-center">Ilustrasi: ${second[2]}.</figcaption></figure>`;
    let contentHtml = markdownToHtml(a.body);
    contentHtml = contentHtml.replace('<h2 id="kesimpulan-artikel"', `${figure}<h2 id="kesimpulan-artikel"`);
    if (!contentHtml.includes(second[1] + '.webp')) contentHtml += figure;
    const relatedArticles = articles.filter(x => x.slug !== a.slug).map(x => ({slug:x.slug,title:x.title,category:'Panduan Lebaran',desc:'Baca panduan terkait goodie bag Lebaran.',image:`../assets/images/blog/lebaran/${assets[articles.indexOf(x)*2][1]}.webp`}));
    let html = renderArticlePage({slug:a.slug,title:a.title,metaTitle:a.metaTitle,metaDescription:a.metaDescription,focusKeyphrase:a.focus,datePublished:'2026-12-11',dateModified:'2026-12-11',dateFormatted:'11 Desember 2026',author:'Devaliana Tensa',readingTime:'10 Menit',imagePath,imageAlt:mainAsset[2],imageCaption:`Ilustrasi: ${mainAsset[2]}.`,breadcrumbs:a.title,tocItems,leadText:`${a.focus} membantu merencanakan bingkisan Idul Fitri sesuai kebutuhan penerima, bahan, ukuran, desain, dan jadwal pengiriman.`,contentHtml,faqItems:[],relatedArticles});
    html = html.replace(/,\s*\{\s*"@type": "FAQPage",[\s\S]*?"mainEntity": \[\s*\]\s*\}/, '');
    html = html.replace(/\s*<li><a href="#faq-section">Pertanyaan yang Sering Diajukan \(FAQ\)<\/a><\/li>/, '');
    html = html.replace(/\s*<!-- FAQ Section -->[\s\S]*?<!-- Related Articles Section -->/, '\n                <!-- Related Articles Section -->');
    fs.writeFileSync(path.resolve('blog', `${a.slug}.html`), html);
    console.log(`Generated ${a.slug}`);
  }
}
main().catch(e => { console.error(e); process.exitCode = 1; });
