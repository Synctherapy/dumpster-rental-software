import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { splitIntoParagraphs, splitIntoSentences } from '../src/lib/prose';

// The cornerstone spec's first hard rule is that the approved body text is used
// exactly as written. Paragraphing is presentation only, so re-joining the
// rendered paragraphs must reproduce the source string character for character.

const FAQ_DIR = join(process.cwd(), 'src/app/faq');

function bodiesFromSource(): { page: string; body: string }[] {
  const out: { page: string; body: string }[] = [];
  for (const entry of readdirSync(FAQ_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const src = readFileSync(join(FAQ_DIR, entry.name, 'page.tsx'), 'utf8');
    const m = src.match(/^const BODY =\s*\n?\s*(['"])([\s\S]*?)\1;/m);
    if (m) out.push({ page: entry.name, body: m[2].replace(/\\'/g, "'").replace(/\\"/g, '"') });
  }
  return out;
}

test('every /faq/ body is present and reads as one approved string', () => {
  const bodies = bodiesFromSource();
  assert.equal(bodies.length, 6, 'expected six /faq/ answer pages');
  for (const { page, body } of bodies) {
    assert.ok(body.length > 400, `${page}: body looks truncated`);
  }
});

test('paragraphing never changes a word of an approved body', () => {
  for (const { page, body } of bodiesFromSource()) {
    const rejoined = splitIntoParagraphs(body).join(' ');
    assert.equal(rejoined, body, `${page}: paragraphing altered the approved text`);
  }
});

test('no paragraph runs longer than two sentences', () => {
  for (const { page, body } of bodiesFromSource()) {
    for (const para of splitIntoParagraphs(body)) {
      const count = splitIntoSentences(para).length;
      assert.ok(count <= 2, `${page}: a paragraph has ${count} sentences`);
    }
  }
});

test('the direct answer stands alone as the first paragraph', () => {
  for (const { page, body } of bodiesFromSource()) {
    const [first] = splitIntoParagraphs(body);
    assert.equal(
      splitIntoSentences(first).length,
      1,
      `${page}: first paragraph is not a single sentence`,
    );
    assert.ok(body.startsWith(first), `${page}: first paragraph is not the opening sentence`);
  }
});

test('sentence splitting does not break on "2 a.m."', () => {
  const s = splitIntoSentences(
    'Pay upfront, including at 2 a.m. when no one answers. Next sentence here.',
  );
  assert.equal(s.length, 2);
  assert.ok(s[0].includes('2 a.m. when no one answers'));
});

test('a sentence starting with a lowercase brand name still splits', () => {
  const s = splitIntoSentences(
    'RollOS has a free plan at $0 a month. iCANS is $99 a month on its Base plan. Bin Boss is $99 a month flat.',
  );
  assert.equal(s.length, 3);
  assert.ok(s[1].startsWith('iCANS'));
});

test('approved bodies contain no em or en dashes', () => {
  for (const { page, body } of bodiesFromSource()) {
    assert.ok(!body.includes('—'), `${page}: em dash in body`);
    assert.ok(!body.includes('–'), `${page}: en dash in body`);
  }
});
