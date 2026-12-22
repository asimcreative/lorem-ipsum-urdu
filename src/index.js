// lorem-ipsum-urdu: Urdu and Roman Urdu placeholder text.

import { createRandom } from './random.js';
import { wordList, CLASSIC } from './words.js';
import { PUNCTUATION, renderTokens, capitalise, sentenceTokens, itemTokens, classicTokens, pickWord } from './text.js';
import { escapeHtml, checkTag, wrapBlocks } from './html.js';

const UNIT_ALIASES = {
  word: 'words',
  words: 'words',
  sentence: 'sentences',
  sentences: 'sentences',
  paragraph: 'paragraphs',
  paragraphs: 'paragraphs',
  para: 'paragraphs',
  item: 'items',
  items: 'items',
  list: 'items',
  li: 'items',
};

export const UNITS = ['words', 'sentences', 'paragraphs', 'items'];

const MAX_COUNT = 10000;

const DEFAULTS = {
  count: 3,
  units: 'paragraphs',
  roman: false,
  format: 'text',
  listTag: 'ul',
  attributes: false,
  startWithClassic: false,
  wordsPerSentence: [6, 14],
  sentencesPerParagraph: [3, 6],
  wordsPerItem: [2, 5],
};

function checkRange(value, name, lowest) {
  if (!Array.isArray(value) || value.length !== 2) {
    throw new TypeError(`lorem-ipsum-urdu: "${name}" must be a [min, max] pair`);
  }
  const [min, max] = value;
  if (!Number.isInteger(min) || !Number.isInteger(max) || min < lowest || max < min) {
    throw new RangeError(`lorem-ipsum-urdu: "${name}" must be whole numbers with ${lowest} <= min <= max`);
  }
  return [min, max];
}

function normalise(options) {
  // An option set to undefined means "not given", so it must not hide the default.
  const given = Object.entries(options).filter(([, value]) => value !== undefined);
  const o = { ...DEFAULTS, ...Object.fromEntries(given) };

  const units = UNIT_ALIASES[String(o.units).toLowerCase()];
  if (!units) throw new TypeError(`lorem-ipsum-urdu: unknown units ${JSON.stringify(o.units)}, use one of ${UNITS.join(', ')}`);
  o.units = units;

  if (!Number.isInteger(o.count) || o.count < 0 || o.count > MAX_COUNT) {
    throw new RangeError(`lorem-ipsum-urdu: "count" must be a whole number from 0 to ${MAX_COUNT}`);
  }

  if (o.html === true) o.format = 'html';
  if (!['text', 'html', 'array'].includes(o.format)) {
    throw new TypeError('lorem-ipsum-urdu: "format" must be "text", "html" or "array"');
  }

  o.roman = Boolean(o.roman);
  o.tag = checkTag(o.tag === undefined ? (units === 'items' ? 'li' : 'p') : o.tag, 'tag');
  o.listTag = checkTag(o.listTag, 'listTag');
  if (o.listTag !== 'ul' && o.listTag !== 'ol') throw new TypeError('lorem-ipsum-urdu: "listTag" must be "ul" or "ol"');

  o.wordsPerSentence = checkRange(o.wordsPerSentence, 'wordsPerSentence', 3);
  o.sentencesPerParagraph = checkRange(o.sentencesPerParagraph, 'sentencesPerParagraph', 1);
  o.wordsPerItem = checkRange(o.wordsPerItem, 'wordsPerItem', 1);

  if (o.opening !== undefined && typeof o.opening !== 'string') {
    throw new TypeError('lorem-ipsum-urdu: "opening" must be a string');
  }
  if (o.opening !== undefined && o.opening.trim() === '') {
    throw new RangeError('lorem-ipsum-urdu: "opening" must not be empty or only spaces');
  }
  return o;
}

function openingSentence(o) {
  if (o.opening !== undefined) return o.opening.trim();
  return o.roman ? CLASSIC.roman : CLASSIC.ur;
}

function withoutEndPunctuation(text) {
  return text.replace(/[.?!۔؟]+$/u, '');
}

function makeSentence(rng, o) {
  const tokens = sentenceTokens(rng, rng.int(o.wordsPerSentence[0], o.wordsPerSentence[1]));
  const text = renderTokens(tokens, o.roman);
  return o.roman ? capitalise(text) : text;
}

function makeItem(rng, o) {
  const text = renderTokens(itemTokens(rng, rng.int(o.wordsPerItem[0], o.wordsPerItem[1])), o.roman);
  return o.roman ? capitalise(text) : text;
}

function makeWords(rng, o) {
  const list = [];
  if (o.startWithClassic) {
    const opening = o.opening !== undefined
      ? withoutEndPunctuation(o.opening.trim()).split(/\s+/).filter(Boolean)
      : classicTokens().map((t) => (o.roman ? t.roman : t.ur));
    list.push(...opening.slice(0, o.count));
  }
  while (list.length < o.count) {
    const word = pickWord(rng);
    list.push(o.roman ? word.roman : word.ur);
  }
  return list;
}

// Returns the units as a list of strings, plus how they join into blocks.
function build(o) {
  const rng = createRandom(o.seed);
  const n = o.count;
  if (n === 0) return [];

  switch (o.units) {
    case 'words':
      return makeWords(rng, o);
    case 'sentences': {
      const list = o.startWithClassic ? [openingSentence(o)] : [];
      while (list.length < n) list.push(makeSentence(rng, o));
      return list;
    }
    case 'items': {
      const list = o.startWithClassic ? [withoutEndPunctuation(openingSentence(o))] : [];
      while (list.length < n) list.push(makeItem(rng, o));
      return list;
    }
    default: {
      const list = [];
      for (let p = 0; p < n; p++) {
        const size = rng.int(o.sentencesPerParagraph[0], o.sentencesPerParagraph[1]);
        const sentences = p === 0 && o.startWithClassic ? [openingSentence(o)] : [];
        while (sentences.length < size) sentences.push(makeSentence(rng, o));
        list.push(sentences.join(' '));
      }
      return list;
    }
  }
}

/**
 * Makes placeholder text.
 * @param {object} [options] see LoremOptions in types/index.d.ts
 * @returns {string | string[]}
 */
export function lorem(options = {}) {
  const o = normalise(options);
  const units = build(o);

  if (o.format === 'array') return units;

  if (o.format === 'html') {
    if (units.length === 0) return '';
    // Words and sentences make one block (one paragraph of text) unless
    // they are wrapped as list items; paragraphs and items are one block each.
    const single = (o.units === 'words' || o.units === 'sentences') && o.tag !== 'li';
    const blocks = single ? [units.join(' ')] : units;
    return wrapBlocks(blocks, o);
  }

  const joiner = o.units === 'paragraphs' ? '\n\n' : o.units === 'items' ? '\n' : ' ';
  return units.join(joiner);
}

/** `count` words. */
export function words(count = 10, options = {}) {
  return lorem({ ...options, count, units: 'words' });
}

/** `count` sentences. */
export function sentences(count = 3, options = {}) {
  return lorem({ ...options, count, units: 'sentences' });
}

/** `count` paragraphs. */
export function paragraphs(count = 3, options = {}) {
  return lorem({ ...options, count, units: 'paragraphs' });
}

/** `count` short list items. */
export function items(count = 5, options = {}) {
  return lorem({ ...options, count, units: 'items' });
}

export { createRandom, escapeHtml, wordList, CLASSIC, PUNCTUATION };

const loremUrdu = {
  lorem,
  words,
  sentences,
  paragraphs,
  items,
  createRandom,
  escapeHtml,
  wordList,
  CLASSIC,
  PUNCTUATION,
  UNITS,
};

export default loremUrdu;
