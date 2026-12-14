const fs = require('fs');
const path = require('path');
const root=process.argv[2] || '.';
const sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const listing=fs.readFileSync(path.join(root,'blog/index.html'),'utf8');
const groups = [
  ['goodie-bag-natal','isi-goodie-bag-natal','desain-goodie-bag-natal','pesan-goodie-bag-natal-custom'],
  ['goodie-bag-lebaran','bahan-goodie-bag-lebaran-untuk-hampers','goodie-bag-lebaran-custom-untuk-hampers-perusahaan','vendor-goodie-bag-lebaran-custom'],
  ['harga-goodie-bag-custom-2027','perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester','teknik-cetak-logo-goodie-bag-custom','cara-menghitung-anggaran-goodie-bag-custom'],
  ['goodie-bag-17-agustus','isi-goodie-bag-17-agustus','desain-goodie-bag-17-agustus','pesan-goodie-bag-17-agustus-custom']
];
let issues=0;
for(const group of groups) for(const slug of group){
 const h=fs.readFileSync(path.join(root,`blog/${slug}.html`),'utf8');const cta=h.indexOf('<!-- WhatsApp CTA Box -->');const footer=h.indexOf('<!-- Footer -->');
 const problems=[];let faq='none';
 if(h.includes('accordion-button'))faq='accordion';else if(/<h2 id="(?:pertanyaan|faq)/i.test(h))faq='plain';
 const relatedBefore=(h.slice(0,cta).match(/class="article-related-card/g)||[]).length;
 const relatedAfter=(h.slice(cta,footer).match(/class="article-related-card/g)||[]).length;
 if(faq!=='accordion')problems.push(`FAQ ${faq}`);
 if(relatedAfter<3)problems.push(`related after CTA ${relatedAfter} (before ${relatedBefore})`);
 if(!h.includes('data-ringkasan-inti="true"'))problems.push('ringkasan');
 if((h.match(/<figure class="article-image-box/g)||[]).length!==2)problems.push('images');
 for(const m of h.matchAll(/<figure class="article-image-box[\s\S]*?<img\b([^>]+)>[\s\S]*?<\/figure>/g)){
  const src=m[1].match(/src="([^"]+)"/)?.[1],alt=m[1].match(/alt="([^"]+)"/)?.[1];
  if(!src||!alt||!fs.existsSync(path.join(root,src.replace(/^\.\.\//,''))))problems.push('image/alt missing');
 }
 if(!h.includes('<table '))problems.push('table');
 if(!h.includes('class="article-toc"'))problems.push('TOC');
 if(!sitemap.includes(`/blog/${slug}</loc>`)||listing.split(`data-slug="${slug}"`).length!==2)problems.push('sitemap/listing');
 try{
  const data=JSON.parse(h.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)[1]);
  if(!data['@graph'].some(x=>x['@type']==='BreadcrumbList'))problems.push('breadcrumb schema');
  const faqSchema=data['@graph'].find(x=>x['@type']==='FAQPage');
  const pairs=[...h.matchAll(/<button\b(?=[^>]*data-bs-toggle="collapse")(?=[^>]*accordion-button)[^>]*>([\s\S]*?)<\/button>\s*<\/h3>\s*<div\b[^>]*>\s*<div class="accordion-body[^"]*"[^>]*>([\s\S]*?)<\/div>/g)];
  const plain=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
  if(!faqSchema||!pairs.length||faqSchema.mainEntity.length!==pairs.length||pairs.some((m,i)=>plain(m[1])!==plain(faqSchema.mainEntity[i].name)||plain(m[2])!==plain(faqSchema.mainEntity[i].acceptedAnswer.text)))problems.push('FAQ schema/content');
 }catch{problems.push('JSON-LD')}
 if(!h.includes('name="description"')||!h.includes('rel="canonical"'))problems.push('SEO metadata');
 console.log(`${slug}: ${problems.length?problems.join('; '):'PASS'}`);issues+=problems.length;
}
console.log(`Total issues: ${issues}`);process.exitCode=issues?1:0;
