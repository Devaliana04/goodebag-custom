const fs = require('fs');
const pages = ['goodie-bag-lebaran','bahan-goodie-bag-lebaran-untuk-hampers','goodie-bag-lebaran-custom-untuk-hampers-perusahaan','vendor-goodie-bag-lebaran-custom'];
let failed = false;
for (const slug of pages) {
  const h = fs.readFileSync(`blog/${slug}.html`, 'utf8');
  const schema = h.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/);
  try {
    JSON.parse(schema[1]);
    const figures = (h.match(/<figure /g) || []).length;
    const tables = (h.match(/<table /g) || []).length;
    const ok = figures === 2 && tables > 0 && h.includes('Daftar Isi Artikel') && pages.filter(p => p !== slug).every(p => h.includes(`/blog/${p}`));
    console.log(`${slug}: ${ok ? 'PASS' : 'FAIL'}, ${figures} figures, ${tables} tables, JSON-LD valid`);
    failed ||= !ok;
  } catch (e) { console.error(`${slug}: ${e.message}`); failed = true; }
}
process.exitCode = failed ? 1 : 0;
