# SEO Audit Report — goodiebag.web.id

**Tanggal Audit:** 4 Desember 2026  
**Basis Data GSC:** Laporan 3 Desember 2026 (135 URL terindeks, 22 belum terindeks, 63 URL blog terindeks / 61 unik, 7 artikel gagal validasi indexing per 1 Desember 2026, 1 portofolio Pending).

## Ringkasan Temuan Teknis
- **7 Artikel Target:** Seluruhnya berstatus HTTP 200, memiliki self-referencing canonical bersih (tanpa `.html`), `meta robots` `index, follow`, judul bersih tanpa titik dua/em-dash, dan terdaftar di `sitemap.xml`.
- **Penyebab Terkonfirmasi `Crawled - currently not indexed`:** Ketujuh artikel baru dipublikasikan 30 Nov – 1 Des 2026 dan baru dirayapi 1 Des 2026 (usia publikasi 1–2 hari saat crawl).
- **Duplikasi URL `.html`:** `vercel.json` sudah mengaktifkan `cleanUrls: true` dan `sitemap.xml` hanya memuat URL bersih tanpa `.html`.

## Klasifikasi Artikel Target

| Nomor | Judul Artikel | URL | Keyword Utama | Intent | Funnel | Pilar atau Cluster | Status Indexing | Masalah | Perbaikan | Prioritas |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Harga Goodie Bag Custom Berdasarkan Bahan dan Jumlah | `/blog/harga-goodie-bag` | harga goodie bag | Commercial Investigation | MOFU | Pilar | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Verifikasi teknis, 4 inbound link artikel lama, siap Request Indexing | Tinggi |
| 2 | Harga Goodie Bag Spunbond Kanvas Blacu dan Kertas | `/blog/harga-goodie-bag-berdasarkan-bahan` | harga goodie bag berdasarkan bahan | Commercial Investigation | MOFU | Cluster 1 | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Terhubung ke Pilar & TOC sinkron | Tinggi |
| 3 | Harga Goodie Bag Grosir dan Custom Logo Mulai 50 Pcs | `/blog/harga-goodie-bag-grosir` | harga goodie bag grosir | Commercial / Transactional | BOFU | Cluster 2 | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Terhubung ke Pilar & TOC sinkron | Tinggi |
| 4 | Harga Goodie Bag Seminar dan Paket Souvenir Acara | `/blog/harga-goodie-bag-seminar` | harga goodie bag seminar | Commercial Investigation | MOFU | Cluster 3 | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Terhubung ke Pilar & TOC sinkron | Tinggi |
| 5 | Goodie Bag Kertas Custom untuk Branding Perusahaan | `/blog/goodie-bag-kertas` | goodie bag kertas | Informational / Commercial | TOFU-MOFU | Pilar | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Verifikasi teknis & inbound link dari `bahan-goodie-bag` | Tinggi |
| 6 | Bahan Goodie Bag Kertas dan Pilihan Gramasi Custom | `/blog/bahan-goodie-bag-kertas` | bahan goodie bag kertas | Informational | TOFU | Cluster 1 | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Terhubung ke Pilar & TOC sinkron | Tinggi |
| 7 | Pesan Paper Bag Corporate Custom untuk Acara Perusahaan | `/blog/pesan-paper-bag-corporate-custom` | pesan paper bag corporate custom | Transactional | BOFU | Cluster 2 | Crawled - currently not indexed (1 Des 2026) | Usia publikasi baru | Terhubung ke Pilar & TOC sinkron | Tinggi |
| 8 | Desain Goodie Bag Kertas Custom Logo untuk Perusahaan | `/blog/desain-goodie-bag-kertas-custom` | desain goodie bag kertas custom | Commercial Investigation | MOFU | Cluster 3 | Belum terverifikasi | Usia publikasi baru | Terhubung ke Pilar `goodie-bag-kertas` | Sedang |
