'use strict';

// Limit this presentation rule to the metadata before each listing card title.
// Publication dates inside article pages and structured data remain intact.
function stripArticleCardDates(html) {
  const date = /(?:<time\b[^>]*>[\s\S]*?<\/time>|\b\d{1,2}\s+(?:Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\s+\d{4})(?:\s*(?:[·•]|&middot;))?\s*/gi;
  return html.replace(/(<div\b[^>]*class=["'][^"']*\b(?:blog|article)-card-body\b[^"']*["'][^>]*>)([\s\S]*?)(?=<h[1-6]\b)/gi,
    (match, opening, metadata) => opening + metadata.replace(date, '').replace(/<(span|p)\b[^>]*>\s*<\/\1>\s*/gi, ''));
}

module.exports = { stripArticleCardDates };
