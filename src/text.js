// Builds words, sentences, paragraphs and list items. Everything is built
// as a list of tokens that carry both spellings ({ ur, roman }), so the
// Urdu text and the Roman Urdu text are always the same words.

import {
  nouns,
  adjectives,
  verbs,
  adverbs,
  determiners,
  postpositions,
  connectives,
  auxSingular,
  auxPlural,
  wordPool,
  pluralVerb,
  CLASSIC,
} from './words.js';

export const PUNCTUATION = {
  ur: { stop: '۔', comma: '،', question: '؟' },
  roman: { stop: '.', comma: ',', question: '?' },
};

const KYA = { ur: 'کیا', roman: 'kya' };
const AUR = { ur: 'اور', roman: 'aur' };

function punct(kind) {
  return { ur: PUNCTUATION.ur[kind], roman: PUNCTUATION.roman[kind], punct: true };
}

/** Joins tokens in one script. Punctuation sticks to the word before it. */
export function renderTokens(tokens, roman) {
  let out = '';
  for (const token of tokens) {
    const text = roman ? token.roman : token.ur;
    if (token.punct || out === '') out += text;
    else out += ' ' + text;
  }
  return out;
}

export function capitalise(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function nounPhrase(rng) {
  const tokens = [];
  if (rng.chance(0.25)) tokens.push(rng.pick(determiners));
  if (rng.chance(0.45)) tokens.push(rng.pick(adjectives));
  tokens.push(rng.pick(nouns));
  return tokens;
}

/** One clause in subject, object, verb order, e.g. "بچہ باغ میں کھیلتا ہے". */
function clause(rng, length) {
  const plural = rng.chance(0.4);
  const tokens = nounPhrase(rng);
  if (rng.chance(0.35)) tokens.push(rng.pick(adverbs));
  // Leave room for the verb and its auxiliary.
  while (tokens.length < length - 2) {
    tokens.push(...nounPhrase(rng), rng.pick(postpositions));
  }
  const verb = rng.pick(verbs);
  tokens.push(plural ? pluralVerb(verb) : verb);
  tokens.push(rng.pick(plural ? auxPlural : auxSingular));
  return tokens;
}

/** A sentence of roughly `length` words, ending in a full stop or question mark. */
export function sentenceTokens(rng, length) {
  const question = rng.chance(0.12);
  const tokens = question ? [KYA] : [];
  if (length >= 10) {
    const first = rng.int(4, length - 5);
    tokens.push(...clause(rng, first));
    if (rng.chance(0.5)) tokens.push(punct('comma'));
    tokens.push(rng.pick(connectives));
    tokens.push(...clause(rng, length - first - 1));
  } else {
    tokens.push(...clause(rng, length));
  }
  tokens.push(punct(question ? 'question' : 'stop'));
  return tokens;
}

/** A short list item such as "تازہ پھل اور ٹھنڈا پانی", without end punctuation. */
export function itemTokens(rng, length) {
  const tokens = [];
  let joinedWithAur = false;
  while (tokens.length < length) {
    if (tokens.length > 0) {
      // "اور" reads well once per item; later joins use a postposition.
      const useAur = !joinedWithAur && rng.chance(0.6);
      joinedWithAur = joinedWithAur || useAur;
      tokens.push(useAur ? AUR : rng.pick(postpositions));
    }
    if (tokens.length + 1 < length && rng.chance(0.5)) tokens.push(rng.pick(adjectives));
    tokens.push(rng.pick(nouns));
  }
  return tokens;
}

/** The classic opening sentence, split into word tokens (last one keeps no stop). */
export function classicTokens() {
  const ur = CLASSIC.ur.slice(0, -1).split(' ');
  const roman = CLASSIC.roman.slice(0, -1).split(' ');
  return ur.map((word, i) => ({ ur: word, roman: roman[i] }));
}

export function pickWord(rng) {
  return rng.pick(wordPool);
}
