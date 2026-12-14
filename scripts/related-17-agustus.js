const fs = require('fs');
const articles = {
  'goodie-bag-17-agustus': { title: 'Goodie Bag 17 Agustus Custom', badge: 'Panduan Utama', desc: 'Pilihan bahan, ukuran, desain, dan kebutuhan perayaan kemerdekaan.', img: 'pilar-tas.webp', alt: 'Tas merah putih bermotif bintang dan umbul-umbul' },
  'isi-goodie-bag-17-agustus': { title: 'Isi Goodie Bag 17 Agustus', badge: 'Ide Hadiah', desc: 'Inspirasi isi bingkisan untuk anak, sekolah, dan hadiah lomba.', img: 'isi-anak.webp', alt: 'Tas serut merah putih dengan buku aktivitas dan krayon' },
  'desain-goodie-bag-17-agustus': { title: 'Desain Goodie Bag 17 Agustus', badge: 'Inspirasi Desain', desc: 'Pilihan desain merah putih untuk sekolah dan perusahaan.', img: 'desain-pita.webp', alt: 'Tas kanvas krem dengan desain pita dan bintang merah putih' },
  'pesan-goodie-bag-17-agustus-custom': { title: 'Cara Pesan Goodie Bag 17 Agustus', badge: 'Panduan Pemesanan', desc: 'Siapkan jumlah, spesifikasi, desain, dan jadwal pesanan.', img: 'pesan-sampel.webp', alt: 'Contoh tas merah putih dengan sampel bahan dan meteran' }
};

function addRelatedCards(html, slug) {
  if (!articles[slug]) throw new Error(`Unexpected slug: ${slug}`);
  const old = /<section class="my-5 border-top pt-4"><h2 class="h4 fw-bold">Panduan terkait goodie bag 17 Agustus<\/h2><ul>[\s\S]*?<\/ul><\/section>/;
  if (!old.test(html) || html.includes('id="artikel-terkait-17-agustus"')) throw new Error(`Unexpected related articles: ${slug}`);
  html = html.replace(old, '');
  const cards = Object.entries(articles).filter(([key]) => key !== slug).map(([key, item]) => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="article-related-card">
        <a href="/blog/${key}" class="related-thumb" aria-label="${item.title}"><img src="../assets/images/blog/17-agustus/${item.img}" width="88" height="88" loading="lazy" decoding="async" alt="${item.alt}"></a>
        <div class="related-content"><span class="related-badge">${item.badge}</span><h4 class="related-title"><a href="/blog/${key}">${item.title}</a></h4><p class="related-desc">${item.desc}</p></div>
      </div>
    </div>`).join('\n');
  const section = `
<section id="artikel-terkait-17-agustus" class="article-related-section mt-5 pt-4 border-top" aria-labelledby="judul-artikel-terkait">
  <h3 id="judul-artikel-terkait" class="h5 fw-bold text-navy mb-4">Artikel Terkait Seputar Goodie Bag 17 Agustus</h3>
  <div class="row g-3">${cards}
  </div>
  <p class="small mt-3 mb-0">Baca juga <a href="/blog/goodie-bag-sekolah">panduan goodie bag kegiatan sekolah</a>.</p>
</section>
`;
  const closing = '\n              </div></article>';
  const cta = html.indexOf('<!-- WhatsApp CTA Box -->');
  const at = html.indexOf(closing, cta);
  if (cta < 0 || at < 0) throw new Error(`CTA section missing: ${slug}`);
  return html.slice(0, at) + section + html.slice(at);
}

if (require.main === module) {
  for (const slug of Object.keys(articles)) {
    const file = `blog/${slug}.html`;
    fs.writeFileSync(file, addRelatedCards(fs.readFileSync(file, 'utf8'), slug));
    console.log(`Updated related cards: ${slug}`);
  }
}
module.exports = { addRelatedCards };
