# Canonical & Duplicate URL Audit

## Pasangan URL Duplikat dari GSC
1. `https://goodiebag.web.id/blog/goodie-bag-custom-logo` vs `.html`
2. `https://goodiebag.web.id/blog/jenis-bahan-goodiebag-custom` vs `.html`

## Kondisi Teknis
- `vercel.json` mengaktifkan `cleanUrls: true` sehingga request `.html` dialihkan ke URL bersih tanpa `.html`.
- Kedua halaman memiliki self-referencing canonical tanpa `.html`.
- `sitemap.xml` hanya mencantumkan URL bersih tanpa `.html`.
- **7 Artikel Target & Portofolio:** Seluruhnya memiliki self-referencing canonical yang valid (`https://goodiebag.web.id/...`).
