import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lorem, paragraphs, sentences, words, items, escapeHtml } from '../src/index.js';

test('escapeHtml escapes the five special characters', () => {
  assert.equal(escapeHtml(`<a href="x">Tom & Jerry's</a>`), '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;');
  assert.equal(escapeHtml('سادہ متن'), 'سادہ متن');
});

test('paragraphs become one <p> each', () => {
  const html = paragraphs(3, { seed: 1, html: true });
  const blocks = html.split('\n');
  assert.equal(blocks.length, 3);
  for (const b of blocks) assert.match(b, /^<p>[^<>]+<\/p>$/u);
});

test('words and sentences become a single block', () => {
  assert.match(words(5, { seed: 1, html: true }), /^<p>[^<>]+<\/p>$/u);
  assert.match(sentences(4, { seed: 1, html: true, tag: 'h2' }), /^<h2>[^<>]+<\/h2>$/u);
});

test('items become a list', () => {
  const html = items(3, { seed: 1, html: true });
  assert.match(html, /^<ul>\n( {2}<li>[^<>]+<\/li>\n){3}<\/ul>$/u);
  assert.ok(items(2, { seed: 1, html: true, listTag: 'ol' }).startsWith('<ol>'));
});

test('tag "li" turns any unit into list items', () => {
  const html = paragraphs(2, { seed: 1, html: true, tag: 'li' });
  assert.match(html, /^<ul>\n {2}<li>/);
  assert.equal((html.match(/<li>/g) || []).length, 2);
  const s = sentences(3, { seed: 1, html: true, tag: 'li' });
  assert.equal((s.match(/<li>/g) || []).length, 3);
});

test('custom tags such as h2, blockquote and span', () => {
  for (const tag of ['h2', 'h3', 'blockquote', 'span', 'div', 'custom-el']) {
    const html = paragraphs(2, { seed: 1, html: true, tag });
    assert.equal(html.split('\n').length, 2);
    for (const line of html.split('\n')) {
      assert.ok(line.startsWith(`<${tag}>`) && line.endsWith(`</${tag}>`), line);
    }
  }
  assert.ok(paragraphs(1, { html: true, tag: 'H2' }).startsWith('<h2>'), 'tag names are lowercased');
});

test('attributes add lang and dir for each script', () => {
  assert.ok(paragraphs(1, { seed: 1, html: true, attributes: true }).startsWith('<p lang="ur" dir="rtl">'));
  assert.ok(paragraphs(1, { seed: 1, html: true, attributes: true, roman: true }).startsWith('<p lang="ur-Latn" dir="ltr">'));
  assert.ok(items(2, { seed: 1, html: true, attributes: true }).startsWith('<ul lang="ur" dir="rtl">\n  <li>'));
});

test('custom opening text is escaped in HTML', () => {
  const html = lorem({ count: 1, units: 'sentences', html: true, startWithClassic: true, opening: 'یہ <b>نمونہ</b> & "متن" ہے۔' });
  assert.equal(html, '<p>یہ &lt;b&gt;نمونہ&lt;/b&gt; &amp; &quot;متن&quot; ہے۔</p>');
});

test('format "html" equals html: true', () => {
  assert.equal(paragraphs(2, { seed: 5, format: 'html' }), paragraphs(2, { seed: 5, html: true }));
});
