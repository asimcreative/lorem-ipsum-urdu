# Urdu Lorem Ipsum Generator: Urdu and Roman Urdu dummy text (JavaScript library and CLI)

Urdu Lorem Ipsum is a free, open-source Urdu lorem ipsum generator for designers and developers that makes Urdu placeholder text in Urdu script (اردو) or Roman Urdu, as words, sentences, paragraphs or list items. It is built by [Muhammad Asim Saleem](https://www.asimsaleem.dev) and comes as an online tool with a right-to-left preview and a copy button, a JavaScript library and a CLI, with no dependencies.

[![CI](https://github.com/asimcreative/lorem-ipsum-urdu/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/lorem-ipsum-urdu/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@asimcreative/lorem-ipsum-urdu.svg)](https://www.npmjs.com/package/@asimcreative/lorem-ipsum-urdu) [![dependencies](https://img.shields.io/badge/dependencies-0-0a7f5a.svg)](package.json) [![types](https://img.shields.io/badge/types-included-3178c6.svg)](types/index.d.ts) [![RTL](https://img.shields.io/badge/RTL-Urdu-0a7f5a.svg)](#urdu-script-and-rtl) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Live demo:** https://asimcreative.github.io/lorem-ipsum-urdu/ · **Install:** `npm install @asimcreative/lorem-ipsum-urdu`

[![Urdu Lorem Ipsum Generator: settings on the left, three paragraphs of Urdu placeholder text in a right-to-left preview on the right](docs/screenshot.webp)](https://asimcreative.github.io/lorem-ipsum-urdu/)

It uses real everyday Urdu words, Urdu punctuation (۔ ، ؟), optional HTML tags and seeds for repeatable text.

```js
import { paragraphs } from '@asimcreative/lorem-ipsum-urdu';

paragraphs(1, { startWithClassic: true });
// یہ ایک نمونے کی عبارت ہے جو صرف جگہ بھرنے کے لیے لکھی گئی ہے۔ صاف دریا کے ساتھ ...

paragraphs(1, { startWithClassic: true, roman: true });
// Ye aik namoonay ki ibaarat hai jo sirf jagah bharne ke liye likhi gayi hai. Saaf darya ke saath ...
```

## Features

- **Real Urdu words**: a curated list of about 470 common, neutral, everyday words (home, rain, tea, book, garden, market...) as nouns, adjectives, verbs, adverbs and connectives
- **Urdu word order**: sentences follow subject, object, verb order and end with an auxiliary (ہے، ہیں، تھا...), so the text looks and flows like Urdu
- **Urdu punctuation**: full stop `۔`, comma `،` and question mark `؟`; Roman mode uses `. , ?`
- **Roman Urdu mode**: every word has a Roman spelling, so the Roman text is a word-for-word transliteration of the Urdu text for the same seed
- **Four units**: words, sentences, paragraphs and list items
- **HTML output**: wrap blocks in `p`, `h2`, `li`, `blockquote` or any tag, lists in `ul` or `ol`, with optional `lang` and `dir` attributes; all text is escaped
- **Repeatable**: number or string seeds give the same text every time (handy for tests, screenshots and snapshots)
- **Classic opening**: start with a fixed sentence, the Urdu answer to "Lorem ipsum dolor sit amet", or your own
- **Everywhere**: ES module, UMD build for a plain `<script>` tag, CommonJS `require()`, TypeScript declarations and a `lorem-urdu` command
- **Zero dependencies**, about 22 kB unminified, works in browsers and Node 18+

## Install

```bash
npm install @asimcreative/lorem-ipsum-urdu
```

```js
import { lorem, words, sentences, paragraphs, items } from '@asimcreative/lorem-ipsum-urdu';
// or
const { paragraphs } = require('@asimcreative/lorem-ipsum-urdu');
```

### Script tag

```html
<script src="https://cdn.jsdelivr.net/gh/asimcreative/lorem-ipsum-urdu@v1.1.2/dist/lorem-ipsum-urdu.umd.js"></script>
<script>
  document.querySelector('#intro').textContent = loremUrdu.sentences(2);
</script>
```

Or as a module: `import { paragraphs } from './dist/lorem-ipsum-urdu.mjs';`

## Usage

```js
words(8);
// تازہ باغ لکھتا آج نیلا کتاب ہمیشہ بارش

sentences(2, { roman: true, seed: 'karachi' });
// Two Roman Urdu sentences, the same every time for this seed

paragraphs(3, { html: true });
// <p>...</p>\n<p>...</p>\n<p>...</p>

items(4, { html: true, listTag: 'ol', attributes: true });
// <ol lang="ur" dir="rtl">
//   <li>تازہ پھل اور ٹھنڈا پانی</li>
//   ...
// </ol>

lorem({ count: 5, units: 'sentences', format: 'array' });
// ['...۔', '...؟', ...]  one string per sentence
```

Every shortcut takes `(count, options)`; `lorem(options)` takes everything in one object.

### Options

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | number | `3` | How many units, 0 to 10000 |
| `units` | string | `'paragraphs'` | `words`, `sentences`, `paragraphs` or `items` (also `word`, `para`, `list`, `li`...) |
| `roman` | boolean | `false` | Roman Urdu instead of Urdu script |
| `html` | boolean | `false` | Shorthand for `format: 'html'` |
| `format` | string | `'text'` | `text`, `html`, or `array` (one string per unit) |
| `tag` | string | `'p'` or `'li'` | HTML element for each block; `li` also wraps the list |
| `listTag` | string | `'ul'` | `ul` or `ol` around list items |
| `attributes` | boolean | `false` | Add `lang="ur" dir="rtl"` (or `lang="ur-Latn" dir="ltr"` in Roman mode) |
| `seed` | number or string | random | Same seed and options, same text |
| `startWithClassic` | boolean | `false` | Open with `یہ ایک نمونے کی عبارت ہے جو صرف جگہ بھرنے کے لیے لکھی گئی ہے۔` |
| `opening` | string | | Your own opening sentence for `startWithClassic` |
| `wordsPerSentence` | `[min, max]` | `[6, 14]` | Sentence length |
| `sentencesPerParagraph` | `[min, max]` | `[3, 6]` | Paragraph length |
| `wordsPerItem` | `[min, max]` | `[2, 5]` | List item length |

How the units join: words and sentences with spaces, paragraphs with a blank line, items with a new line. In HTML, words and sentences make one block, paragraphs and items one block each.

### Other exports

- `wordList`: every entry as `{ ur, roman, role }`
- `CLASSIC`: the opening sentence as `{ ur, roman }`
- `PUNCTUATION`: the punctuation marks used in each script
- `createRandom(seed)`: the seeded random source (mulberry32) behind the text
- `escapeHtml(text)`: the escaping used for HTML output

## Command line

```bash
npx @asimcreative/lorem-ipsum-urdu 3 paragraphs --classic
```

Installed globally (`npm install -g @asimcreative/lorem-ipsum-urdu`) the command is `lorem-urdu`:

```bash
lorem-urdu 12 words --roman
lorem-urdu 5 items --html --ol --attrs
lorem-urdu 3 sentences --seed lahore
lorem-urdu 2 paragraphs --tag blockquote
lorem-urdu 4 sentences --json > fixtures.json
```

| Flag | Meaning |
| --- | --- |
| `-r`, `--roman` | Roman Urdu |
| `--html` | Wrap in HTML tags |
| `--tag <name>` | Tag for each block (implies `--html`) |
| `--ol` | `<ol>` instead of `<ul>` (implies `--html`) |
| `--attrs` | Add `lang` and `dir` (implies `--html`) |
| `-s`, `--seed <seed>` | Repeatable output |
| `-c`, `--classic` | Start with the fixed opening sentence |
| `--opening <text>` | Your own opening sentence |
| `--json` | Print a JSON array |
| `-h`, `--help` / `-v`, `--version` | Help and version |

Values can follow a space or an equals sign: `--seed lahore` and `--seed=lahore` do the same thing.

## Urdu script and RTL

Urdu is written right to left. When you place the text in a page, set the direction and language so browsers pick the right font, alignment and line breaking:

```html
<p lang="ur" dir="rtl">…</p>
```

`attributes: true` adds these for you. A good font stack for Urdu with no web fonts:

```css
font-family: "Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", "Urdu Typesetting", "Noto Naskh Arabic", serif;
line-height: 2.2; /* Nastaliq needs room */
```

The word list uses the Urdu letters ی ک ہ (not the Arabic look-alikes ي ك ه), which a test checks.

## FAQ

### What is Urdu lorem ipsum?

Urdu lorem ipsum is placeholder (dummy) text written in Urdu, used to fill a design before the real copy is ready. This generator makes it from real Urdu words in Urdu word order with Urdu punctuation, so it looks and wraps like real Urdu text.

### Is this real Urdu or random letters?

Real words in Urdu word order with Urdu punctuation. The sentences do not mean anything on purpose: placeholder text should show the layout, not distract with content.

### Why not just use Latin "Lorem ipsum" in an Urdu design?

Latin text is left to right, much shorter per line and has no Nastaliq ligatures, so it hides problems with line height, alignment, wrapping and fonts. Urdu dummy text shows them early.

### Can it make Roman Urdu dummy text?

Yes. Turn on Roman Urdu (`roman: true` or `--roman`) to get the same words in Latin letters, the way Urdu is typed in chats and SMS. With the same seed, the Roman text is a word-for-word transliteration of the Urdu text.

### Is it free, and is the word list safe for client work?

Yes. The tool, library and word list are free under the MIT licence, and the word list only has neutral, everyday words: no religious, political, offensive or sensitive terms.

### Can I get the same text again?

Pass a `seed` (number or string). The preview site keeps the seed and settings in the page link, so you can share the exact text.

### Does it work in Node and in the browser?

Yes: ES module, CommonJS and a UMD build for a script tag, with no dependencies. Node 18 or newer. The online tool runs in your browser and sends nothing to a server.

## Development

```bash
npm test        # node --test
npm run build   # rebuild dist/ from src/ (no tools needed besides Node)
```

`dist/` is committed so the preview site and CDNs work without a build step; a test fails if it is out of date.

## License

[MIT](LICENSE) © 2026 Muhammad Asim Saleem

Built by [Muhammad Asim Saleem](https://www.asimsaleem.dev)
