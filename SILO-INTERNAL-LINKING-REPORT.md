# SILO Internal Linking & Link Equity Optimization Report

**Tanggal Audit:** 3 Desember 2026  
**Domain:** `https://goodiebag.web.id` (`sakabag`)  
**Script Audit Otomatis:** `node scripts/audit-silo.js`

---

## 1. Ringkasan Eksekutif Audit Website
- **Total Halaman HTML Diaudit:** `145` file HTML (termasuk root, `produk/`, `portofolio/`, dan `blog/`).
- **Total Artikel Blog:** `86` artikel (`blog/index.html` & `blog/blog.html` memuat `81` kartu artikel aktif).
- **Click Depth Maksimum:** `3` klik dari `index.html` (untuk seluruh halaman yang terhubung dari navigasi/indeks).
- **Orphan Page (Kontekstual Blog):** `4` artikel lama tidak memiliki internal link masuk kontekstual:
  - `blog/jenis-bahan-goodiebag.html`
  - `blog/panduan-goodiebag.html`
  - `blog/pengadaan-goodie-bag-kantor.html`
  - `blog/perbandingan-bahan-tas-seminar.html`
- **Broken Internal Links (Legacy):** `68` link pada artikel lama (misalnya `/tentang-kami`, `/produk/goodie-bag`, `/produk/tas-seminar`, `/blog/bahan-goodie-bag-custom`). *Catatan: sebagian ditangani oleh `_redirects`, namun tetap dicatat sebagai temuan teknis untuk pembersihan bertahap.*
- **Data Google Search Console:** Tidak tersedia di workspace lokal (tidak ada data performa yang dikarang).

---

## 2. Struktur SILO Utama & Pemetaan Keyword (Fokus Akselerasi Baru)

### SILO: Goodie Bag Souvenir (`goodie-bag-souvenir`)
| Peran | URL | Primary Keyword | Search Intent |
| :--- | :--- | :--- | :--- |
| **Pilar** | `/blog/goodie-bag-souvenir` | `goodie bag souvenir` | Informational + Commercial |
| **Cluster 1** | `/blog/isi-goodie-bag-souvenir` | `isi goodie bag souvenir` | Informational + Inspiration |
| **Cluster 2** | `/blog/desain-goodie-bag-souvenir-custom-logo` | `desain goodie bag souvenir custom logo` | Commercial Investigation |
| **Cluster 3** | `/blog/pesan-goodie-bag-souvenir-partai-besar` | `pesan goodie bag souvenir partai besar` | Transactional B2B |

- **Cakupan Supporting Keyword:** `44 / 44` supporting keyword terpasang natural di dalam SILO.
- **Potensi Keyword Cannibalization:** Terkendali. Setiap artikel memiliki `title`, `H1`, `meta description`, `canonical`, dan `search intent` yang terpisah jelas (umum/pilar vs isi vs desain logo vs pengadaan partai besar).

---

## 3. Struktur Internal Linking Sebelum vs Sesudah Optimasi
- **Sebelum Optimasi:**
  - Pilar `/blog/goodie-bag-souvenir` hanya menerima link masuk dari indeks `/blog` dan ke-3 cluster-nya (`5` inbound kontekstual).
- **Sesudah Optimasi (Pillar Authority Boosting):**
  - Pilar `/blog/goodie-bag-souvenir` kini menerima **`8` inbound kontekstual**:
    - Dari indeks: `blog/index.html`, `blog/blog.html`
    - Dari 3 Cluster: `blog/isi-goodie-bag-souvenir.html`, `blog/desain-goodie-bag-souvenir-custom-logo.html`, `blog/pesan-goodie-bag-souvenir-partai-besar.html`
    - Dari halaman layanan & artikel lama relevan: `layanan.html`, `blog/pengadaan-goodie-bag-kantor.html`, `blog/goodie-bag-seminar-pelatihan.html`
  - Pilar terhubung ke seluruh 3 Cluster (`toCluster = true`), dan seluruh 3 Cluster terhubung kembali ke Pilar (`toPilar = true`) serta antar-cluster dalam SILO yang sama (`inbound = 5` per cluster).

---

## 4. Tabel Implementasi Internal Linking yang Ditambahkan

| Halaman sumber | Halaman tujuan | Anchor text | Jenis hubungan SILO | Alasan relevansi | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `layanan.html` | `/blog/goodie-bag-souvenir` | `goodie bag souvenir` | Service Page → Pilar | Halaman layanan utama konveksi tas & suvenir event massal menguatkan otoritas halaman pilar | Selesai |
| `blog/pengadaan-goodie-bag-kantor.html` | `/blog/goodie-bag-souvenir` | `goodie bag souvenir custom untuk berbagai acara perusahaan` | Artikel Lama → Pilar | Pembahasan pengadaan tas korporat & acara perusahaan relevan langsung dengan topik pilar | Selesai |
| `blog/goodie-bag-seminar-pelatihan.html` | `/blog/goodie-bag-souvenir` | `goodie bag souvenir custom` | Artikel Lama → Pilar | Pembahasan seminar kit & acara seremonial relevan dengan kebutuhan kemasan souvenir | Selesai |

---

## 5. Estimasi Distribusi Internal PageRank & Click Depth
- **Click Depth:** `index.html` (0) → `layanan.html` (1) / `blog/index.html` (1) → `/blog/goodie-bag-souvenir` (2) → 3 Cluster (2–3 klik).
- **Alur Link Equity:** `layanan.html` + artikel lama relevan + `blog/index.html` → **Pilar (`/blog/goodie-bag-souvenir`)** → didistribusikan ke **3 Cluster**.

---

## 6. Daftar File yang Diubah / Ditambahkan
- `layanan.html` (ditambahkan contextual link ke `/blog/goodie-bag-souvenir`)
- `blog/pengadaan-goodie-bag-kantor.html` (ditambahkan contextual link ke `/blog/goodie-bag-souvenir`)
- `blog/goodie-bag-seminar-pelatihan.html` (ditambahkan contextual link ke `/blog/goodie-bag-souvenir`)
- `scripts/audit-silo.js` (script audit SILO otomatis)
- `SILO-INTERNAL-LINKING-REPORT.md` (laporan optimasi ini)

---

## 7. Daftar URL untuk Google Search Console URL Inspection
1. `https://goodiebag.web.id/blog/goodie-bag-souvenir`
2. `https://goodiebag.web.id/blog/isi-goodie-bag-souvenir`
3. `https://goodiebag.web.id/blog/desain-goodie-bag-souvenir-custom-logo`
4. `https://goodiebag.web.id/blog/pesan-goodie-bag-souvenir-partai-besar`
