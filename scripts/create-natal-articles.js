const fs = require('fs');
const path = require('path');
const { renderArticlePage } = require('./article-template');

const sourcePath = 'C:/Users/LENOVO/Downloads/Goodie-Bag-Natal-Pilar-Cluster/Goodie-Bag-Natal-Pilar-Cluster.md';
const source = fs.readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n');

const imageSets = {
  'goodie-bag-natal': {
    primary: '../assets/images/blog/natal/goodie-bag-natal-custom.webp',
    primaryAlt: 'Goodie bag Natal custom berbahan kain dengan motif merah hijau dan emas',
    primaryCaption: 'Contoh visual goodie bag Natal custom dengan palet warna perayaan yang elegan.',
    secondary: '../assets/images/blog/natal/goodie-bag-natal-perusahaan.webp',
    secondaryAlt: 'Goodie bag Natal perusahaan berisi tumbler notebook dan kartu ucapan',
    secondaryCaption: 'Paket goodie bag Natal perusahaan dengan merchandise yang dapat digunakan kembali.'
  },
  'isi-goodie-bag-natal': {
    primary: '../assets/images/blog/natal/isi-goodie-bag-natal-anak.webp',
    primaryAlt: 'Isi goodie bag Natal anak berupa buku aktivitas krayon botol minum dan camilan',
    primaryCaption: 'Contoh isi goodie bag Natal anak yang disusun rapi dan relevan dengan usia penerima.',
    secondary: '../assets/images/blog/natal/isi-goodie-bag-natal-karyawan.webp',
    secondaryAlt: 'Isi goodie bag Natal karyawan berupa tumbler pouch notebook dan pulpen',
    secondaryCaption: 'Pilihan isi goodie bag Natal untuk apresiasi karyawan dan mitra kerja.'
  },
  'desain-goodie-bag-natal': {
    primary: '../assets/images/blog/natal/desain-goodie-bag-natal-custom.webp',
    primaryAlt: 'Desain goodie bag Natal custom pada tas kanvas krem dengan ornamen bintang emas',
    primaryCaption: 'Inspirasi desain goodie bag Natal minimalis pada bahan kanvas.',
    secondary: '../assets/images/blog/natal/desain-goodie-bag-natal-gereja.webp',
    secondaryAlt: 'Mockup desain goodie bag Natal gereja pada tas hijau tua dengan ilustrasi bintang',
    secondaryCaption: 'Contoh arah desain dan proof warna untuk goodie bag Natal kegiatan gereja.'
  },
  'pesan-goodie-bag-natal-custom': {
    primary: '../assets/images/blog/natal/pesan-goodie-bag-natal-custom.webp',
    primaryAlt: 'Perencanaan pesan goodie bag Natal custom dengan sampel tas meteran dan swatch bahan',
    primaryCaption: 'Brief ukuran, bahan, dan desain membantu proses pesan goodie bag Natal custom lebih terarah.',
    secondary: '../assets/images/blog/natal/qc-goodie-bag-natal-custom.webp',
    secondaryAlt: 'Pemeriksaan jahitan dan pegangan goodie bag Natal custom di meja quality control',
    secondaryCaption: 'Quality control memeriksa detail jahitan, pegangan, dan kondisi tas sebelum pengiriman.'
  }
};

const related = {
  'goodie-bag-natal': [
    ['isi-goodie-bag-natal', 'Isi Goodie Bag Natal yang Bermanfaat', 'Ide Isi', 'Ide isi bingkisan sesuai penerima.', 'isi-goodie-bag-natal-anak.webp'],
    ['desain-goodie-bag-natal', 'Desain Goodie Bag Natal Custom', 'Inspirasi Desain', 'Pilih konsep visual yang elegan dan relevan.', 'desain-goodie-bag-natal-custom.webp'],
    ['pesan-goodie-bag-natal-custom', 'Cara Pesan Goodie Bag Natal Custom', 'Pemesanan', 'Siapkan spesifikasi sebelum meminta penawaran.', 'pesan-goodie-bag-natal-custom.webp']
  ],
  'isi-goodie-bag-natal': [
    ['goodie-bag-natal', 'Panduan Goodie Bag Natal', 'Panduan Utama', 'Bahan, ukuran, desain, dan pilihan penerima.', 'goodie-bag-natal-custom.webp'],
    ['desain-goodie-bag-natal', 'Desain Goodie Bag Natal Custom', 'Inspirasi Desain', 'Temukan konsep visual untuk paket Anda.', 'desain-goodie-bag-natal-custom.webp'],
    ['pesan-goodie-bag-natal-custom', 'Cara Pesan Goodie Bag Natal Custom', 'Pemesanan', 'Urutkan kebutuhan sebelum produksi dimulai.', 'pesan-goodie-bag-natal-custom.webp']
  ],
  'desain-goodie-bag-natal': [
    ['goodie-bag-natal', 'Panduan Goodie Bag Natal', 'Panduan Utama', 'Pilih bahan dan ukuran setelah desain siap.', 'goodie-bag-natal-custom.webp'],
    ['isi-goodie-bag-natal', 'Isi Goodie Bag Natal yang Bermanfaat', 'Ide Isi', 'Padukan desain dengan isi bingkisan yang tepat.', 'isi-goodie-bag-natal-anak.webp'],
    ['pesan-goodie-bag-natal-custom', 'Cara Pesan Goodie Bag Natal Custom', 'Pemesanan', 'Siapkan file desain dan spesifikasi pesanan.', 'pesan-goodie-bag-natal-custom.webp']
  ],
  'pesan-goodie-bag-natal-custom': [
    ['goodie-bag-natal', 'Panduan Goodie Bag Natal', 'Panduan Utama', 'Tentukan kebutuhan bahan, ukuran, dan penerima.', 'goodie-bag-natal-custom.webp'],
    ['isi-goodie-bag-natal', 'Isi Goodie Bag Natal yang Bermanfaat', 'Ide Isi', 'Rencanakan isi sebelum menentukan ukuran tas.', 'isi-goodie-bag-natal-anak.webp'],
    ['desain-goodie-bag-natal', 'Desain Goodie Bag Natal Custom', 'Inspirasi Desain', 'Siapkan desain dan logo sebelum approval.', 'desain-goodie-bag-natal-custom.webp']
  ]
};

function slugify(text) {
  return text.toLowerCase().replace(/&/g, ' dan ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function inline(text) {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="fw-semibold text-primary">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function tableHtml(lines) {
  const rows = lines.filter(line => !/^\|?\s*:?-{3,}/.test(line.replace(/\|/g, '').trim()))
    .map(line => line.trim().replace(/^\||\|$/g, '').split('|').map(cell => inline(cell.trim())));
  if (!rows.length) return '';
  const [head, ...body] = rows;
  return `<div class="table-responsive my-4"><table class="table table-bordered table-striped align-middle small"><thead class="table-dark"><tr>${head.map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead><tbody>${body.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function markdownToHtml(markdown) {
  const lines = markdown.trim().split('\n');
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (/^\|/.test(line)) {
      const group = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) group.push(lines[i++]);
      html.push(tableHtml(group));
      continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const id = text === 'Kesimpulan' ? 'kesimpulan-artikel' : slugify(text);
      html.push(`<h${level} id="${id}" class="${level === 2 ? 'h4 mt-5' : 'h5 mt-4'} fw-bold text-navy mb-3">${inline(text)}</h${level}>`);
      i++;
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^[-*]\s+/, ''));
      html.push(`<ul>${items.map(item => `<li>${inline(item)}</li>`).join('')}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^\d+\.\s+/, ''));
      html.push(`<ol>${items.map(item => `<li>${inline(item)}</li>`).join('')}</ol>`);
      continue;
    }
    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3})\s+|^\||^[-*]\s+|^\d+\.\s+/.test(lines[i].trim())) paragraph.push(lines[i++].trim());
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
  }
  return html.join('\n');
}

function splitArticle(label) {
  const labels = ['ARTIKEL PILAR', 'CLUSTER 1', 'CLUSTER 2', 'CLUSTER 3'];
  const start = source.indexOf(`## ${label}`);
  const next = labels.slice(labels.indexOf(label) + 1).map(value => source.indexOf(`## ${value}`, start + 1)).find(value => value >= 0);
  return source.slice(start, next === undefined ? source.length : next).trim();
}

function parseArticle(label) {
  const block = splitArticle(label);
  const get = key => (block.match(new RegExp(`\\*\\*${key}:\\*\\*\\s*([^\\n]+)`)) || [])[1]?.trim();
  const slug = get('Slug');
  const title = (block.match(/^#\s+(.+)$/m) || [])[1];
  const start = block.indexOf(`# ${title}`) + title.length + 2;
  const articleBody = block.slice(start).trim();
  const faqStart = articleBody.search(/^## Pertanyaan Seputar/m);
  const conclusionStart = articleBody.search(/^## Kesimpulan/m);
  const nonFaq = faqStart >= 0 ? `${articleBody.slice(0, faqStart)}\n\n${articleBody.slice(conclusionStart)}` : articleBody;
  const faqText = faqStart >= 0 ? articleBody.slice(faqStart, conclusionStart) : '';
  const faqItems = [];
  const matches = [...faqText.matchAll(/^###\s+(.+)\n+([\s\S]*?)(?=^###\s+|(?![\s\S]))/gm)];
  matches.forEach(match => faqItems.push({ q: match[1].trim(), a: match[2].trim().replace(/\n+/g, ' ') }));
  const headings = [...nonFaq.matchAll(/^##\s+(.+)$/gm)].map(match => match[1]);
  const tocItems = headings.filter(text => text !== 'Kesimpulan').map(text => ({ id: slugify(text), text }));
  const images = imageSets[slug];
  const secondFigure = `<figure class="article-image-box my-5" style="max-width: 720px; margin-inline: auto;"><div class="img-wrap" style="aspect-ratio:16/9; overflow:hidden; border-radius:14px;"><img src="${images.secondary}" width="1200" height="675" loading="lazy" decoding="async" alt="${images.secondaryAlt}" class="img-fluid w-100 h-100 object-fit-cover"></div><figcaption class="article-image-caption text-center small text-muted mt-2">${images.secondaryCaption}</figcaption></figure>`;
  let contentHtml = markdownToHtml(nonFaq);
  const conclusion = '<h2 id="kesimpulan-artikel"';
  contentHtml = contentHtml.replace(conclusion, `${secondFigure}\n${conclusion}`);
  const articleRelated = related[slug].map(([relatedSlug, relatedTitle, category, desc, image]) => ({
    slug: relatedSlug, title: relatedTitle, category, desc, image: `../assets/images/blog/natal/${image}`
  }));
  return {
    slug,
    title,
    metaTitle: get('Meta Title'),
    metaDescription: get('Meta Description'),
    focusKeyphrase: get('Focus Keyphrase'),
    datePublished: '2026-12-09T08:00:00+07:00',
    dateModified: '2026-12-11T10:00:00+07:00',
    dateFormatted: '11 Desember 2026, 10:00 WIB',
    author: 'Devaliana Tensa',
    readingTime: label === 'ARTIKEL PILAR' ? '12 Menit' : '8 Menit',
    imagePath: images.primary,
    imageAlt: images.primaryAlt,
    imageCaption: images.primaryCaption,
    breadcrumbs: title,
    leadText: `${get('Focus Keyphrase')} dapat direncanakan berdasarkan penerima, isi, material, desain, serta jadwal distribusi agar perayaan Natal terasa lebih bermakna dan fungsional.`,
    tocItems,
    contentHtml,
    faqItems,
    relatedArticles: articleRelated
  };
}

['ARTIKEL PILAR', 'CLUSTER 1', 'CLUSTER 2', 'CLUSTER 3'].map(parseArticle).forEach(article => {
  const html = renderArticlePage(article);
  const destination = path.resolve(__dirname, `../blog/${article.slug}.html`);
  fs.writeFileSync(destination, html, 'utf8');
  console.log(`Generated ${path.basename(destination)}`);
});
