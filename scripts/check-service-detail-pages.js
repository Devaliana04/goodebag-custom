const fs = require('fs');
const path = require('path');

const services = ['corporate-kantor','tas-custom','seminar-diklat','promosi-event','souvenir-pernikahan','sekolah-komunitas'];
const root = process.argv[2] || '.';
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const listing = read('layanan.html');
const sitemap = read('sitemap.xml');
const vercel = JSON.parse(fs.readFileSync('vercel.json','utf8'));
let failed = false;
for (const slug of services) {
  const errors=[];
  const route=`/layanan/${slug}`, file=`layanan/${slug}.html`;
  let html='';
  try { html=read(file); } catch { errors.push('missing page'); }
  if(!listing.includes(`href="${route}"`))errors.push('listing link');
  if(!sitemap.includes(`https://goodiebag.web.id${route}</loc>`))errors.push('sitemap');
  if(!vercel.rewrites.some(x=>x.source===route&&x.destination===`${route}.html`))errors.push('rewrite');
  if(html){
    if(!html.includes(`rel="canonical" href="https://goodiebag.web.id${route}"`))errors.push('canonical');
    if((html.match(/<h1\b/g)||[]).length!==1)errors.push('h1');
    if(!html.includes('https://wa.me/6282131087971'))errors.push('WhatsApp CTA');
    try {const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);if(!schema['@graph'].some(x=>x['@type']==='Service')||!schema['@graph'].some(x=>x['@type']==='BreadcrumbList'))errors.push('schema types');} catch {errors.push('schema JSON');}
    for(const m of html.matchAll(/(?:href|src)="(\/assets\/[^"?#]+)"/g)){if(!fs.existsSync(path.join(root,m[1].slice(1))))errors.push(`missing asset ${m[1]}`);}
    for(const peer of services.filter(x=>x!==slug))if(!html.includes(`href="/layanan/${peer}"`))errors.push(`missing related ${peer}`);
  }
  console.log(`${route}: ${errors.length?errors.join(', '):'PASS'}`);
  failed ||= errors.length>0;
}
process.exitCode=failed?1:0;
