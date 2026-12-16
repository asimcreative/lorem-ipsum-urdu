// Type definitions for @asimcreative/lorem-ipsum-urdu

/** What to count: words, sentences, paragraphs or list items. */
export type Unit = 'words' | 'sentences' | 'paragraphs' | 'items';

/** Accepted spellings of a unit, e.g. "paragraph", "para", "list" or "li". */
export type UnitInput =
  | Unit
  | 'word'
  | 'sentence'
  | 'paragraph'
  | 'para'
  | 'item'
  | 'list'
  | 'li';

export type Format = 'text' | 'html' | 'array';

export interface LoremOptions {
  /** How many units to make. Whole number from 0 to 10000. Default 3. */
  count?: number;
  /** Default "paragraphs". */
  units?: UnitInput;
  /** Roman Urdu (Latin letters) instead of Urdu script. Default false. */
  roman?: boolean;
  /** Shorthand for `format: "html"`. */
  html?: boolean;
  /** "text" (default), "html" or "array" (one string per unit). */
  format?: Format;
  /** Element for each HTML block. Default "p", or "li" for items. */
  tag?: string;
  /** List element used around `li` blocks. Default "ul". */
  listTag?: 'ul' | 'ol';
  /** Add lang and dir attributes to the HTML elements. Default false. */
  attributes?: boolean;
  /** Number or string seed. The same seed and options always give the same text. */
  seed?: number | string;
  /** Start with the fixed opening sentence ("یہ ایک نمونے کی عبارت ہے..."). Default false. */
  startWithClassic?: boolean;
  /** Your own opening sentence, used when `startWithClassic` is true. */
  opening?: string;
  /** Words per sentence as [min, max]. Default [6, 14]. */
  wordsPerSentence?: [number, number];
  /** Sentences per paragraph as [min, max]. Default [3, 6]. */
  sentencesPerParagraph?: [number, number];
  /** Words per list item as [min, max]. Default [2, 5]. */
  wordsPerItem?: [number, number];
}

export type ShortcutOptions = Omit<LoremOptions, 'count' | 'units'>;

export interface WordEntry {
  /** The word in Urdu script. */
  ur: string;
  /** The same word in Roman Urdu. */
  roman: string;
  role: 'noun' | 'adjective' | 'verb' | 'adverb' | 'determiner' | 'postposition' | 'connective' | 'auxiliary';
}

export interface RandomSource {
  /** A float in [0, 1). */
  next(): number;
  /** An integer between min and max, both included. */
  int(min: number, max: number): number;
  pick<T>(list: readonly T[]): T;
  chance(probability: number): boolean;
}

export function lorem(options: LoremOptions & { format: 'array' }): string[];
export function lorem(options?: LoremOptions): string;

export function words(count?: number, options?: ShortcutOptions & { format: 'array' }): string[];
export function words(count?: number, options?: ShortcutOptions): string;
export function sentences(count?: number, options?: ShortcutOptions & { format: 'array' }): string[];
export function sentences(count?: number, options?: ShortcutOptions): string;
export function paragraphs(count?: number, options?: ShortcutOptions & { format: 'array' }): string[];
export function paragraphs(count?: number, options?: ShortcutOptions): string;
export function items(count?: number, options?: ShortcutOptions & { format: 'array' }): string[];
export function items(count?: number, options?: ShortcutOptions): string;

export function createRandom(seed?: number | string): RandomSource;
export function escapeHtml(text: string): string;

export const wordList: readonly WordEntry[];
export const UNITS: readonly Unit[];
export const CLASSIC: { readonly ur: string; readonly roman: string };
export const PUNCTUATION: {
  readonly ur: { readonly stop: string; readonly comma: string; readonly question: string };
  readonly roman: { readonly stop: string; readonly comma: string; readonly question: string };
};

declare const loremUrdu: {
  lorem: typeof lorem;
  words: typeof words;
  sentences: typeof sentences;
  paragraphs: typeof paragraphs;
  items: typeof items;
  createRandom: typeof createRandom;
  escapeHtml: typeof escapeHtml;
  wordList: typeof wordList;
  CLASSIC: typeof CLASSIC;
  PUNCTUATION: typeof PUNCTUATION;
  UNITS: typeof UNITS;
};

export default loremUrdu;
