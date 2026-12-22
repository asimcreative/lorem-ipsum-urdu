import { test } from 'node:test';
import assert from 'node:assert/strict';
import loremUrdu, { lorem, words, sentences, paragraphs, items, createRandom, CLASSIC, UNITS } from '../src/index.js';

const ARABIC_SCRIPT = /[؀-ۿ]/;
const LATIN = /[A-Za-z]/;

test('same seed gives the same text', () => {
  for (const units of UNITS) {
    for (const roman of [false, true]) {
      const a = lorem({ units, count: 4, seed: 42, roman });
      const b = lorem({ units, count: 4, seed: 42, roman });
      assert.equal(a, b, `${units} roman=${roman}`);
    }
  }
  assert.equal(paragraphs(2, { seed: 'karachi' }), paragraphs(2, { seed: 'karachi' }));
});

test('different seeds give different text', () => {
  assert.notEqual(paragraphs(2, { seed: 1 }), paragraphs(2, { seed: 2 }));
});

test('no seed gives fresh text', () => {
  const seen = new Set();
  for (let i = 0; i < 5; i++) seen.add(paragraphs(1));
  assert.ok(seen.size > 1);
});

test('Roman mode is a transliteration of the Urdu text', () => {
  const ur = sentences(5, { seed: 7, format: 'array' });
  const roman = sentences(5, { seed: 7, format: 'array', roman: true });
  assert.equal(ur.length, roman.length);
  for (let i = 0; i < ur.length; i++) {
    assert.equal(ur[i].split(' ').length, roman[i].split(' ').length, `${ur[i]} / ${roman[i]}`);
  }
});

test('Urdu mode has no Latin letters and Roman mode has no Urdu script', () => {
  for (const units of UNITS) {
    const ur = lorem({ units, count: 20, seed: 3, startWithClassic: true });
    const roman = lorem({ units, count: 20, seed: 3, startWithClassic: true, roman: true });
    assert.doesNotMatch(ur, LATIN, units);
    assert.match(ur, ARABIC_SCRIPT, units);
    assert.doesNotMatch(roman, ARABIC_SCRIPT, units);
    assert.match(roman, LATIN, units);
  }
});

test('words: exact count', () => {
  for (const n of [0, 1, 7, 50]) {
    const out = words(n, { seed: n });
    assert.equal(out === '' ? 0 : out.split(' ').length, n);
    assert.equal(words(n, { seed: n, format: 'array' }).length, n);
  }
});

test('words: no punctuation', () => {
  assert.doesNotMatch(words(200, { seed: 9 }), /[۔،؟]/);
  assert.doesNotMatch(words(200, { seed: 9, roman: true }), /[.,?]/);
});

test('sentences: exact count and Urdu punctuation', () => {
  const list = sentences(30, { seed: 11, format: 'array' });
  assert.equal(list.length, 30);
  for (const s of list) assert.match(s, /[۔؟]$/u, s);
  const all = list.join(' ');
  assert.ok(all.includes('۔'));
  assert.doesNotMatch(all, /[.,?]/);
});

test('sentences: Roman punctuation and a capital letter at the start', () => {
  const list = sentences(30, { seed: 11, format: 'array', roman: true });
  for (const s of list) {
    assert.match(s, /^[A-Z]/, s);
    assert.match(s, /[.?]$/, s);
  }
  assert.doesNotMatch(list.join(' '), /[۔،؟]/);
});

test('sentences use commas and questions some of the time', () => {
  const all = sentences(200, { seed: 5 });
  assert.ok(all.includes('،'), 'expected an Urdu comma');
  assert.ok(all.includes('؟'), 'expected an Urdu question mark');
  assert.ok(all.includes('کیا '), 'questions start with کیا');
});

test('wordsPerSentence keeps sentences within range', () => {
  const list = sentences(100, { seed: 2, format: 'array', wordsPerSentence: [5, 8] });
  for (const s of list) {
    // Multi-word postpositions such as "کے ساتھ" may add a word or two.
    const n = s.split(' ').length;
    assert.ok(n >= 4 && n <= 12, `${n}: ${s}`);
  }
});

test('paragraphs: count, separators and sentences per paragraph', () => {
  const text = paragraphs(4, { seed: 8 });
  assert.equal(text.split('\n\n').length, 4);
  const list = paragraphs(10, { seed: 8, format: 'array', sentencesPerParagraph: [2, 2] });
  for (const p of list) assert.equal((p.match(/[۔؟]/g) || []).length, 2, p);
});

test('items: count, one per line, no end punctuation', () => {
  const text = items(6, { seed: 4 });
  const lines = text.split('\n');
  assert.equal(lines.length, 6);
  for (const line of lines) assert.doesNotMatch(line, /[۔؟.]$/u);
});

test('startWithClassic opens with the fixed sentence', () => {
  assert.ok(paragraphs(1, { seed: 1, startWithClassic: true }).startsWith(CLASSIC.ur));
  assert.ok(paragraphs(1, { seed: 1, startWithClassic: true, roman: true }).startsWith(CLASSIC.roman));
  assert.equal(sentences(1, { startWithClassic: true }), CLASSIC.ur);
  assert.equal(words(3, { startWithClassic: true }), 'یہ ایک نمونے');
  assert.equal(words(2, { startWithClassic: true, roman: true }), 'Ye aik');
  assert.equal(items(1, { startWithClassic: true }), CLASSIC.ur.slice(0, -1));
  // A long run of words continues with random words after the opening.
  assert.equal(words(40, { startWithClassic: true, seed: 1 }).split(' ').length, 40);
});

test('custom opening sentence', () => {
  const opening = 'خوش آمدید، یہ ہماری نئی ویب سائٹ ہے۔';
  assert.ok(paragraphs(1, { startWithClassic: true, opening, seed: 1 }).startsWith(opening));
  assert.equal(words(2, { startWithClassic: true, opening }), 'خوش آمدید،');
});

test('count of zero gives empty output', () => {
  for (const units of UNITS) {
    assert.equal(lorem({ units, count: 0 }), '');
    assert.equal(lorem({ units, count: 0, html: true }), '');
    assert.deepEqual(lorem({ units, count: 0, format: 'array' }), []);
  }
});

test('unit aliases', () => {
  assert.equal(lorem({ units: 'paragraph', count: 1, seed: 1 }), lorem({ units: 'paragraphs', count: 1, seed: 1 }));
  assert.equal(lorem({ units: 'li', count: 2, seed: 1 }), items(2, { seed: 1 }));
  assert.equal(lorem({ units: 'Word', count: 2, seed: 1 }), words(2, { seed: 1 }));
});

test('defaults: three paragraphs', () => {
  assert.equal(lorem({ seed: 1 }).split('\n\n').length, 3);
});

test('rejects bad options', () => {
  assert.throws(() => lorem({ count: -1 }), RangeError);
  assert.throws(() => lorem({ count: 1.5 }), RangeError);
  assert.throws(() => lorem({ count: 10001 }), RangeError);
  assert.throws(() => lorem({ units: 'pages' }), TypeError);
  assert.throws(() => lorem({ format: 'xml' }), TypeError);
  assert.throws(() => lorem({ html: true, tag: 'p onclick=x' }), TypeError);
  assert.throws(() => lorem({ listTag: 'div' }), TypeError);
  assert.throws(() => lorem({ wordsPerSentence: [9, 4] }), RangeError);
  assert.throws(() => lorem({ wordsPerSentence: 5 }), TypeError);
  assert.throws(() => lorem({ opening: 5 }), TypeError);
});

test('an option set to undefined falls back to its default', () => {
  const settings = {}; // such as optional values from a form or a config file
  const text = lorem({ seed: 7, count: settings.count, units: settings.units, listTag: settings.listTag, wordsPerSentence: settings.range });
  assert.equal(text, lorem({ seed: 7 }));
  assert.equal(items(2, { seed: 7, format: undefined }), items(2, { seed: 7 }));
  assert.throws(() => lorem({ count: null }), RangeError, 'null is still a mistake');
});

test('createRandom is repeatable and in range', () => {
  const a = createRandom(123);
  const b = createRandom(123);
  for (let i = 0; i < 100; i++) {
    const x = a.next();
    assert.equal(x, b.next());
    assert.ok(x >= 0 && x < 1);
  }
  const r = createRandom('seed');
  for (let i = 0; i < 200; i++) {
    const n = r.int(2, 5);
    assert.ok(n >= 2 && n <= 5 && Number.isInteger(n));
  }
});

test('default export carries every function', () => {
  for (const name of ['lorem', 'words', 'sentences', 'paragraphs', 'items', 'createRandom', 'escapeHtml']) {
    assert.equal(typeof loremUrdu[name], 'function', name);
  }
  assert.ok(Array.isArray(loremUrdu.wordList));
});

test('an empty or blank opening is rejected', () => {
  for (const opening of ['', '   ']) {
    assert.throws(() => lorem({ units: 'sentences', count: 2, startWithClassic: true, opening }), RangeError);
    assert.throws(() => lorem({ units: 'items', count: 2, opening }), RangeError);
  }
});
