import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wordList, wordPool, nouns, verbs, pluralVerb, CLASSIC } from '../src/words.js';

const ARABIC_SCRIPT = /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;
const LATIN = /[A-Za-z]/;

test('has several hundred words', () => {
  assert.ok(wordList.length >= 400, `only ${wordList.length} words`);
  assert.ok(nouns.length >= 200);
  assert.ok(wordPool.length >= 350);
});

test('every entry has an Urdu and a Roman spelling', () => {
  for (const w of wordList) {
    assert.ok(w.ur && ARABIC_SCRIPT.test(w.ur), `missing Urdu: ${JSON.stringify(w)}`);
    assert.ok(!LATIN.test(w.ur), `Latin letters in Urdu: ${w.ur}`);
    assert.match(w.roman, /^[a-z]+( [a-z]+)?$/, `Roman spelling should be plain lowercase ASCII: ${w.roman}`);
    assert.ok(w.role, `missing role: ${w.ur}`);
  }
});

test('Urdu and Roman spellings have the same number of words', () => {
  for (const w of wordList) {
    assert.equal(w.ur.split(' ').length, w.roman.split(' ').length, `${w.ur} / ${w.roman}`);
  }
});

test('no duplicate words in either script', () => {
  const ur = new Set();
  const roman = new Set();
  for (const w of wordList) {
    assert.ok(!ur.has(w.ur), `duplicate Urdu word ${w.ur}`);
    assert.ok(!roman.has(w.roman), `duplicate Roman word ${w.roman}`);
    ur.add(w.ur);
    roman.add(w.roman);
  }
});

test('uses Urdu letters, not their Arabic look-alikes', () => {
  // ي (Arabic yeh), ك (Arabic kaf) and ه (Arabic heh) instead of ی ک ہ.
  for (const w of wordList) assert.doesNotMatch(w.ur, /[يكه]/, w.ur);
  assert.doesNotMatch(CLASSIC.ur, /[يكه]/);
});

test('word pool holds single words only', () => {
  for (const w of wordPool) assert.ok(!w.ur.includes(' ') && !w.roman.includes(' '), w.ur);
});

test('verbs are participles ending in alef / "a" and pluralise cleanly', () => {
  for (const v of verbs) {
    assert.ok(v.ur.endsWith('ا'), v.ur);
    assert.ok(v.roman.endsWith('a'), v.roman);
    const p = pluralVerb(v);
    assert.ok(p.ur.endsWith('ے'));
    assert.ok(p.roman.endsWith('ay'));
  }
  assert.deepEqual(pluralVerb({ ur: 'چلتا', roman: 'chalta' }), { ur: 'چلتے', roman: 'chaltay', role: 'verb' });
});

test('classic sentence lines up word for word', () => {
  assert.equal(CLASSIC.ur.split(' ').length, CLASSIC.roman.split(' ').length);
  assert.ok(CLASSIC.ur.endsWith('۔'));
  assert.ok(CLASSIC.roman.endsWith('.'));
});
