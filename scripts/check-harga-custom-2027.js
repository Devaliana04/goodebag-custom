const fs=require('fs');
const pages=['harga-goodie-bag-custom-2027','perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester','teknik-cetak-logo-goodie-bag-custom','cara-menghitung-anggaran-goodie-bag-custom'];
let failed=false;
for(const slug of pages){
 const html=fs.readFileSync(`blog/${slug}.html`,'utf8');
 const errors=[];
 try{const data=JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)[1]);if(!data['@graph'].some(x=>x['@type']==='BreadcrumbList'))errors.push('breadcrumb schema');}catch(e){errors.push('invalid JSON-LD');}
 if((html.match(/<figure /g)||[]).length!==2)errors.push('figure count');
 if(!html.includes('<table '))errors.push('table');
 if(!html.includes('name="description"'))errors.push('meta description');
 for(const m of html.matchAll(/href="#([^"]+)"/g)){if(!html.includes(`id="${m[1]}"`) && !['main-content'].includes(m[1])) errors.push(`anchor ${m[1]}`);}
 for(const other of pages.filter(x=>x!==slug))if(!html.includes(`/blog/${other}`))errors.push(`link ${other}`);
 for(const m of html.matchAll(/(?:href|src)="(\/blog\/[^"?#]+|\.\.\/assets\/images\/blog\/harga-custom-2027\/[^"?#]+)"/g)){const p=m[1].startsWith('/blog/')?`blog/${m[1].slice(6).replace(/\/$/,'')}.html`:m[1].replace('../','');if(!fs.existsSync(p))errors.push(`missing ${p}`);}
 console.log(`${slug}: ${errors.length?errors.join(', '):'PASS'}`);failed ||= errors.length>0;
}
const sitemap=fs.readFileSync('sitemap.xml','utf8');
for(const slug of pages)if(!sitemap.includes(`/blog/${slug}</loc>`)){console.log(`missing sitemap ${slug}`);failed=true;}
if(!fs.readFileSync('robots.txt','utf8').includes('Sitemap: https://goodiebag.web.id/sitemap.xml'))failed=true;
process.exitCode=failed?1:0;
