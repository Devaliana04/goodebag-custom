const fs = require('fs');

const groups = [
  ['goodie-bag-natal','isi-goodie-bag-natal','desain-goodie-bag-natal','pesan-goodie-bag-natal-custom'],
  ['goodie-bag-lebaran','bahan-goodie-bag-lebaran-untuk-hampers','goodie-bag-lebaran-custom-untuk-hampers-perusahaan','vendor-goodie-bag-lebaran-custom'],
  ['harga-goodie-bag-custom-2027','perbandingan-bahan-goodie-bag-spunbond-kanvas-blacu-polyester','teknik-cetak-logo-goodie-bag-custom','cara-menghitung-anggaran-goodie-bag-custom']
];
const escape = value => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const toText = value => value.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ').trim();
const original = new Map(groups.flat().map(slug => [slug,fs.readFileSync(`blog/${slug}.html`,'utf8')]));

function formatFaq(html, slug) {
  const section=html.match(/(<h2 id="pertanyaan-[^"]+"[^>]*>[\s\S]*?<\/h2>\s*<p>[\s\S]*?<\/p>)([\s\S]*?)(?=<h2\b)/);
  if(!section)throw Error(`FAQ section missing: ${slug}`);
  const entry=/<h3 id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g;
  const pairs=[...section[2].matchAll(entry)];
  if(!pairs.length||section[2].replace(entry,'').trim())throw Error(`Unexpected FAQ content: ${slug}`);
  const groupId=`faq-${slug}`;
  const items=pairs.map(([,id,question,answer],i)=>{
    const button=`${groupId}-question-${i+1}`, target=`${groupId}-answer-${i+1}`;
    return `<div class="accordion-item border mb-2 rounded-3"><h3 id="${id}" class="accordion-header"><button class="accordion-button collapsed fw-bold text-navy" id="${button}" type="button" data-bs-toggle="collapse" data-bs-target="#${target}" aria-expanded="false" aria-controls="${target}">${question}</button></h3><div id="${target}" class="accordion-collapse collapse" aria-labelledby="${button}" data-bs-parent="#${groupId}"><div class="accordion-body text-secondary small" style="line-height:1.75">${answer}</div></div></div>`;
  }).join('\n');
  html=html.replace(section[0],`${section[1]}\n<div class="accordion my-4" id="${groupId}">\n${items}\n</div>\n`);
  const script=html.match(/(<script type="application\/ld\+json">)\s*([\s\S]*?)(<\/script>)/);
  if(!script)throw Error(`Missing schema: ${slug}`);
  const data=JSON.parse(script[2]);
  if(!Array.isArray(data['@graph'])||data['@graph'].some(x=>x['@type']==='FAQPage'))throw Error(`Unexpected schema: ${slug}`);
  data['@graph'].push({'@type':'FAQPage','@id':`https://goodiebag.web.id/blog/${slug}#faq`,mainEntity:pairs.map(([, ,q,a])=>({'@type':'Question',name:toText(q),acceptedAnswer:{'@type':'Answer',text:toText(a)}}))});
  return html.replace(script[0],`${script[1]}\n${JSON.stringify(data,null,2).replace(/</g,'\\u003c')}\n${script[3]}`);
}

function relatedCards(group, slug) {
  const cards=group.filter(x=>x!==slug).map(other=>{
    const html=original.get(other);
    const title=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    const desc=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const figure=html.match(/<figure class="article-image-box[\s\S]*?<img src="([^"]+)"[\s\S]*?alt="([^"]+)"/);
    if(!title||!desc||!figure)throw Error(`Missing card metadata: ${other}`);
    return `<div class="col-12 col-md-6 col-lg-4"><div class="article-related-card"><a href="/blog/${other}" class="related-thumb" aria-label="${escape(toText(title))}"><img src="${figure[1]}" width="88" height="88" loading="lazy" decoding="async" alt="${figure[2]}"></a><div class="related-content"><span class="related-badge">Panduan Terkait</span><h4 class="related-title"><a href="/blog/${other}">${title}</a></h4><p class="related-desc">${desc}</p></div></div></div>`;
  }).join('\n');
  const more=group[0]==='harga-goodie-bag-custom-2027'?'<p class="small mt-3 mb-0">Baca juga <a href="/blog/harga-goodie-bag">panduan harga goodie bag</a>.</p>':'';
  return `\n<!-- Related Articles Section -->\n<section class="article-related-section mt-5 pt-4 border-top" aria-labelledby="judul-artikel-terkait"><h3 id="judul-artikel-terkait" class="h5 fw-bold text-navy mb-4">Artikel Terkait &amp; Panduan Lanjutan</h3><div class="row g-3">${cards}</div>${more}</section>\n`;
}

const updates=[];
for(const group of groups)for(const slug of group){
  let html=original.get(slug);
  if(group[0]!=='goodie-bag-natal')html=formatFaq(html,slug);
  if(group[0]==='harga-goodie-bag-custom-2027'){
    const old=/<section class="my-5 border-top pt-4"><h2 class="h4 fw-bold">Panduan terkait<\/h2><ul>[\s\S]*?<\/ul><\/section>/;
    if(!old.test(html))throw Error(`Related list missing: ${slug}`);
    html=html.replace(old,'');
  }else{
    const old=/\s*<!-- Related Articles Section -->[\s\S]*?(?=\s*<!-- WhatsApp CTA Box -->)/;
    if(!old.test(html))throw Error(`Related section missing: ${slug}`);
    html=html.replace(old,'\n');
  }
  const marker='<!-- WhatsApp CTA Box -->', end=/\n\s*<\/div>\s*<\/article>/g;
  const cta=html.indexOf(marker);if(cta<0)throw Error(`CTA missing: ${slug}`);
  end.lastIndex=cta;const match=end.exec(html);if(!match)throw Error(`Article closing missing: ${slug}`);
  html=html.slice(0,match.index)+relatedCards(group,slug)+html.slice(match.index);
  updates.push([slug,html]);
}
for(const [slug,html] of updates){fs.writeFileSync(`blog/${slug}.html`,html,'utf8');console.log(`Updated ${slug}`)}
