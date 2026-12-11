const fs = require('fs');
const path = require('path');
const groups = [
  ['goodie-bag-natal','isi-goodie-bag-natal','desain-goodie-bag-natal','pesan-goodie-bag-natal-custom'],
  ['goodie-bag-lebaran','bahan-goodie-bag-lebaran-untuk-hampers','goodie-bag-lebaran-custom-untuk-hampers-perusahaan','vendor-goodie-bag-lebaran-custom'],
  ['harga-goodie-bag-custom-2027','perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester','teknik-cetak-logo-goodie-bag-custom','cara-menghitung-anggaran-goodie-bag-custom']
];
let problems=0;
for(const group of groups) for(const slug of group){
  const file=`blog/${slug}.html`;
  const html=fs.readFileSync(file,'utf8');
  const hrefs=[...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)].map(x=>x[1]);
  const internal=[];
  const errors=[];
  for(const raw of hrefs){
    let url;
    try { url=new URL(raw,`https://goodiebag.web.id/blog/${slug}`); } catch { errors.push(`invalid URL ${raw}`);continue; }
    if(url.hostname!=='goodiebag.web.id' && url.hostname!=='www.goodiebag.web.id')continue;
    internal.push(url.pathname.replace(/\/$/,''));
    const relative=decodeURIComponent(url.pathname).replace(/^\/+|\/+$/g,'');
    const paths=relative?[relative,`${relative}.html`,`${relative}/index.html`]:['index.html'];
    const target=paths.find(p=>fs.existsSync(p)&&fs.statSync(p).isFile());
    if(!target){errors.push(`missing target ${raw}`);continue;}
    if(url.hash){const dest=target===file?html:fs.readFileSync(target,'utf8');const id=decodeURIComponent(url.hash.slice(1));if(!dest.includes(`id="${id}"`)&&!dest.includes(`id='${id}'`)&&!dest.includes(`name="${id}"`))errors.push(`missing anchor ${raw}`);}
  }
  for(const other of group.filter(x=>x!==slug))if(!internal.includes(`/blog/${other}`))errors.push(`missing cluster link ${other}`);
  if(errors.length){problems+=errors.length;console.log(`${slug}:\n  ${[...new Set(errors)].join('\n  ')}`);}else console.log(`${slug}: OK (${hrefs.length} links, all 3 cluster peers linked)`);
}
console.log(`Problems: ${problems}`);
process.exitCode=problems?1:0;
