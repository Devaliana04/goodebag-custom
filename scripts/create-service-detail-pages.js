const fs = require('fs');
const path = require('path');

const source = fs.readFileSync('layanan.html', 'utf8');
const header = source.match(/<header class="site-header[\s\S]*?<\/header>/)?.[0];
const footer = source.match(/<footer class="site-footer[\s\S]*?<\/footer>/)?.[0];
if (!header || !footer) throw new Error('Template navigation is missing');
const assetPaths = html => html.replace(/(["'])assets\//g, '$1/assets/');
const services = [
  {
    slug:'corporate-kantor', title:'Goodie Bag Corporate & Kantor', image:'corporate-kantor.webp', alt:'Tas goodie bag corporate berbahan denim untuk kebutuhan kantor',
    description:'Layanan pembuatan goodie bag corporate custom untuk apresiasi karyawan, relasi bisnis, seminar, dan kegiatan kantor.',
    intro:'Rancang tas corporate yang sesuai identitas perusahaan dan kebutuhan penerima, dari pemilihan bahan sampai penempatan logo.',
    uses:['Apresiasi karyawan dan hadiah relasi bisnis','Welcome kit dan kegiatan internal kantor','Seminar, gathering, dan kunjungan perusahaan'],
    decisions:['Sesuaikan ukuran dengan notebook, tumbler, atau isi paket yang akan dibagikan.','Pilih bahan seperti kanvas, denim, atau material lain sesuai fungsi dan anggaran.','Siapkan logo, warna perusahaan, posisi cetak, dan referensi desain untuk dikonsultasikan.'],
    detail:'Spesifikasi tas, teknik personalisasi, jumlah, dan jadwal disusun berdasarkan brief. Tanyakan pilihan sampel dan konfirmasi biaya isi merchandise jika diperlukan.', product:'corporate-kantor', blog:'goodie-bag-corporate'
  },
  {
    slug:'tas-custom', title:'Tas Custom Pola Khusus', image:'custom-two-tone.webp', alt:'Tas custom dua warna dengan saku untuk referensi pola khusus',
    description:'Layanan tas custom pola khusus dengan pilihan model, ukuran, bahan, kompartemen, dan personalisasi sesuai kebutuhan.',
    intro:'Ubah kebutuhan penggunaan menjadi brief tas custom: tentukan bentuk, dimensi, konstruksi, dan detail yang ingin dibuat.',
    uses:['Tas untuk identitas brand dan merchandise','Model khusus untuk kebutuhan perlengkapan acara','Tas dengan saku atau detail tambahan sesuai brief'],
    decisions:['Tentukan isi dan ukuran barang terbesar sebelum menetapkan ukuran tas.','Diskusikan pilihan pegangan, saku, resleting, lapisan, dan aksesori yang dibutuhkan.','Siapkan gambar referensi dan file logo untuk peninjauan teknik personalisasi.'],
    detail:'Kelayakan model, ketersediaan bahan, jumlah minimum, serta kebutuhan sampel dikonfirmasi berdasarkan rancangan akhir.', product:'custom', blog:'goodie-bag-custom'
  },
  {
    slug:'seminar-diklat', title:'Tas Seminar Kit & Diklat', image:'seminar-workshop.webp', alt:'Tas seminar untuk membawa perlengkapan kegiatan dan dokumen',
    description:'Layanan pembuatan tas seminar kit dan diklat custom untuk dokumen, perlengkapan peserta, dan identitas acara.',
    intro:'Siapkan tas peserta yang sesuai isi seminar kit, mulai dari dokumen dan buku materi hingga botol minum.',
    uses:['Seminar dan konferensi','Diklat instansi dan pelatihan perusahaan','Workshop kampus dan kegiatan peserta'],
    decisions:['Ukur map atau dokumen A4 beserta seluruh kemasan sebelum memilih dimensi tas.','Periksa kebutuhan alas, pegangan, dan kekuatan jahitan sesuai bobot isi.','Pastikan logo, nama kegiatan, dan jadwal penerimaan sudah final sebelum produksi.'],
    detail:'Tas dapat dipesan sesuai spesifikasi yang disepakati. Ketersediaan pengisian seminar kit dan biaya pengiriman perlu dikonfirmasi.', product:'seminar-workshop', blog:'goodie-bag-seminar-pelatihan'
  },
  {
    slug:'promosi-event', title:'Goodie Bag Promosi & Event Massal', image:'event-promosi.webp', alt:'Goodie bag promosi untuk kegiatan pameran dan event',
    description:'Layanan goodie bag promosi custom untuk pameran, bazar, roadshow, aktivasi merek, dan kegiatan massal.',
    intro:'Siapkan tas promosi yang mudah dibagikan, nyaman dibawa, dan sesuai kebutuhan materi acara atau produk.',
    uses:['Booth pameran, bazar, dan peluncuran produk','Roadshow serta aktivasi merek','Tas promosi untuk peserta dan pengunjung'],
    decisions:['Tentukan jumlah penerima serta kebutuhan cadangan berdasarkan rencana distribusi.','Sesuaikan material dan konstruksi dengan berat katalog, sampel, atau merchandise.','Periksa kontras logo, ukuran bidang cetak, dan jumlah warna sebelum persetujuan.'],
    detail:'Untuk pesanan berjumlah besar, sampaikan target penerimaan dan alamat tujuan agar spesifikasi, jadwal, serta pengiriman dapat dihitung.', product:'event-promosi', blog:'goodie-bag-pameran'
  },
  {
    slug:'souvenir-pernikahan', title:'Souvenir Tas Pernikahan & Syukuran', image:'pernikahan-acara.webp', alt:'Tas souvenir untuk pernikahan dan acara keluarga',
    description:'Layanan tas souvenir custom untuk pernikahan, syukuran, dan acara keluarga dengan pilihan desain sesuai tema.',
    intro:'Buat tas souvenir yang selaras dengan acara dan tetap nyaman digunakan setelah dibagikan kepada tamu.',
    uses:['Souvenir resepsi pernikahan','Bingkisan syukuran dan acara keluarga','Tas untuk hadiah atau kenang-kenangan tamu'],
    decisions:['Sesuaikan ukuran dengan barang yang akan dimasukkan ke dalam tas.','Pilih bahan, warna, dan pegangan yang sesuai konsep serta anggaran.','Periksa ejaan nama, tanggal, ucapan, dan posisi desain pada mockup.'],
    detail:'Tanyakan jumlah minimum per desain, ketersediaan bahan, dan jadwal penyelesaian sebelum menetapkan rencana pembagian.', product:'pernikahan-acara', blog:'goodie-bag-souvenir'
  },
  {
    slug:'sekolah-komunitas', title:'Tas Sekolah, Kampus & Komunitas', image:'sekolah-komunitas.webp', alt:'Tas kegiatan sekolah dan komunitas dengan desain identitas organisasi',
    description:'Layanan tas custom untuk kegiatan sekolah, kampus, dan komunitas dengan ukuran serta identitas sesuai acara.',
    intro:'Rencanakan tas kegiatan berdasarkan usia penerima, perlengkapan yang dibawa, dan kebutuhan distribusi panitia.',
    uses:['Orientasi siswa atau mahasiswa serta kegiatan sekolah','Acara himpunan, kampus, dan reuni','Merchandise komunitas serta kegiatan bersama'],
    decisions:['Daftarkan dokumen, buku, dan barang yang akan dibawa sebelum menentukan ukuran.','Sesuaikan pegangan dan konstruksi dengan berat isi serta usia penerima.','Periksa izin penggunaan logo sekolah atau komunitas dan jumlah tiap desain.'],
    detail:'Sampaikan jumlah peserta, kebutuhan pengelompokan, dan tanggal barang diterima untuk mendapatkan penawaran sesuai acara.', product:'sekolah-komunitas', blog:'goodie-bag-sekolah'
  }
];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const folder=path.resolve('layanan'); fs.mkdirSync(folder,{recursive:true});
for (const service of services) {
  const target=path.join(folder,`${service.slug}.html`);
  if(fs.existsSync(target)) throw new Error(`Refusing to overwrite ${target}`);
  const url=`https://goodiebag.web.id/layanan/${service.slug}`;
  const wa=`https://wa.me/6282131087971?text=${encodeURIComponent(`Halo, saya ingin konsultasi ${service.title}.`)}`;
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'Service','@id':`${url}#service`,name:service.title,description:service.description,url,serviceType:service.title,provider:{'@type':'Organization',name:'Goodie Bag',url:'https://goodiebag.web.id/'},areaServed:{'@type':'Country',name:'Indonesia'}},
    {'@type':'BreadcrumbList','itemListElement':[
      {'@type':'ListItem',position:1,name:'Beranda',item:'https://goodiebag.web.id/'},
      {'@type':'ListItem',position:2,name:'Layanan',item:'https://goodiebag.web.id/layanan'},
      {'@type':'ListItem',position:3,name:service.title,item:url}
    ]}
  ]};
  const list=items=>items.map(x=>`<li>${esc(x)}</li>`).join('\n');
  const others=services.filter(x=>x.slug!==service.slug).map(x=>`<a href="/layanan/${x.slug}">${esc(x.title)} <span aria-hidden="true">→</span></a>`).join('\n');
  const page=`<!DOCTYPE html>
<html lang="id"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(service.title)} | Layanan Goodie Bag</title>
<meta name="description" content="${esc(service.description)}"><meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(service.title)} | Goodie Bag"><meta property="og:description" content="${esc(service.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://goodiebag.web.id/assets/images/packages/${service.image}">
<link rel="icon" href="/favicon.ico"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link href="/assets/css/bootstrap.min.css" rel="stylesheet"><link href="/assets/css/style.css?v=20261109_v1" rel="stylesheet">
<style>
.service-detail{color:#10263a}.service-detail .service-hero{background:#f8f7f4;padding:clamp(2rem,5vw,4.5rem) 0}.service-detail .service-kicker{color:#b96500;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.75rem}.service-detail h1{font-size:clamp(2rem,4vw,3.4rem);line-height:1.15;letter-spacing:-.035em;color:#10263a}.service-detail .service-lead{font-size:1.06rem;line-height:1.8;color:#536172;max-width:560px}.service-detail .service-hero img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:1.25rem}.service-detail .service-section{padding:clamp(2.5rem,5vw,4rem) 0}.service-detail .service-box{height:100%;border:1px solid #e5e7eb;border-radius:1rem;padding:1.5rem;background:white}.service-detail .service-box h2{font-size:1.25rem;color:#10263a}.service-detail .service-box li{margin:.75rem 0;line-height:1.7}.service-detail .service-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:.75rem}.service-detail .service-links a{display:flex;justify-content:space-between;gap:.5rem;border:1px solid #e5e7eb;border-radius:.75rem;padding:1rem;color:#10263a;text-decoration:none;font-weight:700}.service-detail .service-links a:hover,.service-detail .service-links a:focus-visible{border-color:#d97706;color:#a65300}.service-detail .service-cta{background:#102d43;color:white;border-radius:1.25rem;padding:clamp(1.5rem,4vw,3rem)}.service-detail .service-cta p{color:#e5edf3}.service-detail :focus-visible{outline:3px solid #d97706;outline-offset:3px}
</style>
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head>
<body>${assetPaths(header)}
<nav class="breadcrumb-nav py-2" aria-label="Breadcrumb"><div class="container"><ol class="breadcrumb mb-0"><li class="breadcrumb-item"><a href="/">Beranda</a></li><li class="breadcrumb-item"><a href="/layanan">Layanan</a></li><li class="breadcrumb-item active" aria-current="page">${esc(service.title)}</li></ol></div></nav>
<main id="main-content" class="service-detail"><section class="service-hero"><div class="container"><div class="row align-items-center g-4 g-lg-5"><div class="col-lg-6"><p class="service-kicker mb-3">Layanan pembuatan tas custom</p><h1 class="fw-bold mb-3">${esc(service.title)}</h1><p class="service-lead mb-4">${esc(service.intro)}</p><div class="d-flex flex-wrap gap-2"><a class="btn btn-warning-brand px-4 py-3 fw-bold" href="${wa}" target="_blank" rel="noopener noreferrer">Konsultasi via WhatsApp</a><a class="btn btn-outline-secondary px-4 py-3 fw-bold" href="/layanan">Lihat semua layanan</a></div></div><div class="col-lg-6"><img src="/assets/images/packages/${service.image}" alt="${esc(service.alt)}" width="800" height="600" fetchpriority="high" decoding="async"></div></div></div></section>
<section class="service-section"><div class="container"><div class="row g-4"><div class="col-md-6"><div class="service-box"><h2 class="fw-bold mb-3">Cocok untuk kebutuhan apa?</h2><ul class="mb-0 ps-3">${list(service.uses)}</ul></div></div><div class="col-md-6"><div class="service-box"><h2 class="fw-bold mb-3">Yang perlu disiapkan</h2><ul class="mb-0 ps-3">${list(service.decisions)}</ul></div></div></div><div class="mt-5" style="max-width:780px"><h2 class="h3 fw-bold mb-3">Konsultasi spesifikasi dan pemesanan</h2><p class="text-secondary" style="line-height:1.8">${esc(service.detail)}</p><p class="text-secondary" style="line-height:1.8">Siapkan jumlah, bahan, ukuran, desain, lokasi pengiriman, dan tanggal barang harus diterima. Harga serta waktu pengerjaan dikonfirmasi melalui penawaran sesuai kebutuhan.</p><a href="/cara-pesan" class="fw-bold">Pelajari cara pemesanan →</a> <span aria-hidden="true"> · </span><a href="/blog/${service.blog}" class="fw-bold">Baca panduan terkait →</a></div></div></section>
<section class="pb-5"><div class="container"><div class="service-cta"><h2 class="h3 fw-bold text-white mb-3">Ceritakan kebutuhan tas Anda</h2><p class="mb-4">Diskusikan model, jumlah, desain, dan jadwal dengan tim sebelum meminta penawaran.</p><a href="${wa}" target="_blank" rel="noopener noreferrer" class="btn btn-warning-brand fw-bold px-4 py-3">Konsultasi ${esc(service.title)}</a></div></div></section>
<section class="pb-5"><div class="container"><h2 class="h4 fw-bold mb-3">Layanan lainnya</h2><div class="service-links">${others}</div><p class="mt-4 mb-0"><a href="/produk/${service.product}">Lihat pilihan produk terkait</a></p></div></section></main>
${assetPaths(footer)}<script src="/assets/js/bootstrap.bundle.min.js" defer></script><script src="/assets/js/main.js?v=20261107_v1" defer></script></body></html>`;
  fs.writeFileSync(target,page,'utf8');console.log(`Created ${target}`);
}
