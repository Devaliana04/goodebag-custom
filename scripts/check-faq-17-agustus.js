const fs = require('fs');
const slugs = ['goodie-bag-17-agustus', 'isi-goodie-bag-17-agustus', 'desain-goodie-bag-17-agustus', 'pesan-goodie-bag-17-agustus-custom'];
for (const slug of slugs) {
  const file = `blog/${slug}.html`;
  const html = fs.readFileSync(file, 'utf8');
  const section = html.match(/<h2 id="pertanyaan-seputar-[\s\S]*?(?=<h2 id="kesimpulan-artikel")/)[0];
  const questions = [...section.matchAll(/<h3 id="([^"]+)" class="accordion-header">\s*<button[^>]*>([\s\S]*?)<\/button>[\s\S]*?<div class="accordion-body[^>]*>([\s\S]*?)<\/div>/g)];
  const json = JSON.parse(html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)[1]);
  const faq = json['@graph'].find(item => item['@type'] === 'FAQPage');
  if (!questions.length || faq?.mainEntity.length !== questions.length || !html.includes('src="../assets/js/bootstrap.bundle.min.js"')) throw new Error(`FAQ structure invalid: ${slug}`);
  for (const [index, [, id, question, answer]] of questions.entries()) {
    const target = `faq-${slug}-answer-${index + 1}`;
    if (!html.includes(`id="${id}"`) || !html.includes(`data-bs-target="#${target}"`) || !html.includes(`id="${target}"`) || !html.includes(question) || !html.includes(answer) || faq.mainEntity[index].name !== question || faq.mainEntity[index].acceptedAnswer.text !== answer) throw new Error(`FAQ mismatch: ${slug} #${index + 1}`);
  }
  console.log(`${slug}: ${questions.length} pertanyaan dan jawaban sesuai`);
}
