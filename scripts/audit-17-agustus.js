const fs=require('fs');
const pages=['goodie-bag-17-agustus','isi-goodie-bag-17-agustus','desain-goodie-bag-17-agustus','pesan-goodie-bag-17-agustus-custom'];
let errors=0;
for(const slug of pages){
 const file=`blog/${slug}.html`,h=fs.readFileSync(file,'utf8'),issues=[];
 const graph=JSON.parse(h.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)[1])['@graph'];
 if(!graph.some(x=>x['@type']==='Article')||!graph.some(x=>x['@type']==='BreadcrumbList'))issues.push('schema');
 if((h.match(/<figure class="article-image-box/g)||[]).length!==2)issues.push('two photos');
 if(!h.includes('data-ringkasan-inti="true"')||!h.includes('<table ')||!h.includes('class="article-toc"'))issues.push('summary/table/toc');
 const cta=h.indexOf('<!-- WhatsApp CTA Box -->'),related=h.indexOf('id="artikel-terkait-17-agustus"'),footer=h.indexOf('<!-- Footer -->');
 if(cta<0||related<cta||footer<related||(h.slice(related,footer).match(/class="article-related-card"/g)||[]).length!==3)issues.push('related cards after CTA');
 for(const m of h.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  let u;try{u=new URL(m[1],`https://goodiebag.web.id/blog/${slug}`)}catch{issues.push(`bad URL ${m[1]}`);continue;}
  if(u.hostname!=='goodiebag.web.id'&&u.hostname!=='www.goodiebag.web.id')continue;
  const rel=decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g,'');
  const candidates=rel?[rel,`${rel}.html`,`${rel}/index.html`]:['index.html'];
  const target=candidates.find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());
  if(!target){issues.push(`missing ${m[1]}`);continue;}
  if(u.hash){const dest=target===file?h:fs.readFileSync(target,'utf8'),id=decodeURIComponent(u.hash.slice(1));if(!dest.includes(`id="${id}"`)&&!dest.includes(`id='${id}'`))issues.push(`missing anchor ${m[1]}`);}
 }
 for(const other of pages.filter(x=>x!==slug))if(!h.includes(`href="/blog/${other}"`))issues.push(`missing related ${other}`);
 for(const m of h.matchAll(/src="(\.\.\/assets\/images\/blog\/17-agustus\/[^"?]+)"/g))if(!fs.existsSync(m[1].slice(3)))issues.push(`missing image ${m[1]}`);
 if(!fs.readFileSync('sitemap.xml','utf8').includes(`/blog/${slug}</loc>`))issues.push('sitemap');
 for(const index of ['blog/index.html','blog/blog.html'])if(fs.readFileSync(index,'utf8').split(`data-slug="${slug}"`).length!==2)issues.push(`listing ${index}`);
 console.log(`${slug}: ${issues.length?issues.join('; '):'PASS'}`);errors+=issues.length;
}
if(!fs.readFileSync('robots.txt','utf8').includes('Sitemap: https://goodiebag.web.id/sitemap.xml')){console.log('Missing robots sitemap');errors++;}
console.log(`Total issues: ${errors}`);process.exitCode=errors?1:0;
