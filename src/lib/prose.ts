/**
 * Splits a body string into short, scannable paragraphs without altering a
 * single word.
 *
 * The cornerstone spec requires the body text to be used exactly as written,
 * so paragraphing is treated as presentation only: `splitIntoParagraphs`
 * re-joins to the original string with single spaces. The first sentence is
 * given its own paragraph because it carries the direct answer; the rest are
 * paired, so no paragraph runs longer than two sentences.
 */

// Abbreviations whose trailing period does not end a sentence.
const PROTECTED = ['a.m.', 'p.m.', 'e.g.', 'i.e.', 'vs.', 'approx.'];

export function splitIntoSentences(text: string): string[] {
  let guarded = text;
  PROTECTED.forEach((abbr, i) => {
    guarded = guarded.split(abbr).join(`\u0000${i}\u0000`);
  });

  const restore = (s: string) =>
    PROTECTED.reduce((acc, abbr, i) => acc.split(`\u0000${i}\u0000`).join(abbr), s);

  // Split on any sentence-ending punctuation followed by whitespace. A capital
  // letter cannot be required here: sentences in this copy begin with brand
  // names such as "iCANS". Abbreviations are guarded above, so a period that
  // survives to this point really does end a sentence.
  return guarded
    .split(/(?<=[.!?])\s+/)
    .map((s) => restore(s).trim())
    .filter(Boolean);
}

export function splitIntoParagraphs(text: string, maxSentences = 2): string[] {
  const sentences = splitIntoSentences(text);
  if (sentences.length <= 1) return sentences;

  // The direct answer stands alone; everything after it is grouped in pairs.
  const paragraphs = [sentences[0]];
  for (let i = 1; i < sentences.length; i += maxSentences) {
    paragraphs.push(sentences.slice(i, i + maxSentences).join(' '));
  }
  return paragraphs;
}
