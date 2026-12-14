const fs = require('fs');

const slugs = ['goodie-bag-17-agustus', 'isi-goodie-bag-17-agustus', 'desain-goodie-bag-17-agustus', 'pesan-goodie-bag-17-agustus-custom'];

function formatFaq(html, slug) {
  const section = html.match(/(<h2 id="pertanyaan-seputar-[^"]+"[^>]*>[^<]+<\/h2>\s*<p>[\s\S]*?<\/p>)([\s\S]*?)(?=<h2 id="kesimpulan-artikel")/);
  if (!section) throw new Error(`FAQ section missing: ${slug}`);
  const pairs = [...section[2].matchAll(/<h3 id="([^"]+)"[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)];
  if (!pairs.length || section[2].replace(/<h3 id="[^"]+"[^>]*>[\s\S]*?<\/h3>\s*<p>[\s\S]*?<\/p>/g, '').trim()) throw new Error(`Unexpected FAQ format: ${slug}`);
  const accordionId = `faq-${slug}`;
  const items = pairs.map(([, id, question, answer], index) => {
    const target = `${accordionId}-answer-${index + 1}`;
    const button = `${accordionId}-question-${index + 1}`;
    return `  <div class="accordion-item border mb-2 rounded-3">\n    <h3 id="${id}" class="accordion-header">\n      <button class="accordion-button collapsed fw-bold text-navy" id="${button}" type="button" data-bs-toggle="collapse" data-bs-target="#${target}" aria-expanded="false" aria-controls="${target}">${question}</button>\n    </h3>\n    <div id="${target}" class="accordion-collapse collapse" aria-labelledby="${button}" data-bs-parent="#${accordionId}">\n      <div class="accordion-body text-secondary small" style="line-height:1.75">${answer}</div>\n    </div>\n  </div>`;
  }).join('\n');
  html = html.replace(section[0], `${section[1]}\n<div class="accordion my-4" id="${accordionId}">\n${items}\n</div>\n`);

  const script = html.match(/(<script type="application\/ld\+json">)\s*([\s\S]*?)(<\/script>)/);
  if (!script) throw new Error(`JSON-LD missing: ${slug}`);
  const data = JSON.parse(script[2]);
  if (!Array.isArray(data['@graph']) || data['@graph'].some(item => item['@type'] === 'FAQPage')) throw new Error(`Unexpected schema: ${slug}`);
  const plain = value => value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
  data['@graph'].push({
    '@type': 'FAQPage', '@id': `https://goodiebag.web.id/blog/${slug}#faq`,
    mainEntity: pairs.map(([, , question, answer]) => ({ '@type': 'Question', name: plain(question), acceptedAnswer: { '@type': 'Answer', text: plain(answer) } }))
  });
  return html.replace(script[0], `${script[1]}\n${JSON.stringify(data, null, 2).replace(/</g, '\\u003c')}\n${script[3]}`);
}

if (require.main === module) {
  for (const slug of slugs) {
    const file = `blog/${slug}.html`;
    fs.writeFileSync(file, formatFaq(fs.readFileSync(file, 'utf8'), slug));
    console.log(`Updated FAQ: ${slug}`);
  }
}

module.exports = { formatFaq };
