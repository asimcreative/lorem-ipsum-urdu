/*! lorem-ipsum-urdu v1.1.0 | MIT License | (c) 2026 Muhammad Asim Saleem | https://github.com/asimcreative/lorem-ipsum-urdu */
(function (root, factory) {
  if (typeof exports === 'object' && typeof module !== 'undefined') module.exports = factory();
  else if (typeof define === 'function' && define.amd) define(factory);
  else (root = typeof globalThis !== 'undefined' ? globalThis : root || self).loremUrdu = factory();
})(this, function () {
'use strict';

// ---- src/random.js ----

// A small seeded random number source so the same seed always gives the
// same text. mulberry32 is fast, tiny and good enough for picking words.

/** Turns any string into a 32-bit seed (FNV-1a). */
function hashSeed(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function normaliseSeed(seed) {
  if (seed === undefined || seed === null || seed === '') {
    return (Math.random() * 0x100000000) >>> 0;
  }
  if (typeof seed === 'number' && Number.isFinite(seed)) {
    return Math.trunc(seed) >>> 0;
  }
  return hashSeed(seed);
}

/**
 * Creates a random source. Pass a number or string seed for repeatable
 * output, or nothing for a fresh random sequence each time.
 */
function createRandom(seed) {
  let state = normaliseSeed(seed);

  function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  return {
    /** A float in [0, 1). */
    next,
    /** An integer between min and max, both included. */
    int(min, max) {
      return min + Math.floor(next() * (max - min + 1));
    },
    /** A random item of a list. */
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    /** True with the given probability (0 to 1). */
    chance(probability) {
      return next() < probability;
    },
  };
}

// ---- src/words.js ----

// The curated vocabulary. Every entry is a common, neutral, everyday Urdu
// word written in Urdu script, paired with a plain ASCII Roman Urdu spelling
// so that Roman mode is a word-for-word transliteration of the same text.
//
// Format: one "urdu|roman" pair per line, grouped by the role the word plays
// when sentences are put together. Words in WORD_ROLES are single words;
// phrases (two words) only appear in POSTPOSITIONS.

const NOUNS = `
گھر|ghar
کمرہ|kamra
دروازہ|darwaza
کھڑکی|khirki
چھت|chhat
دیوار|deewar
باغ|baagh
پھول|phool
درخت|darakht
پتا|patta
شاخ|shaakh
گھاس|ghaas
پانی|paani
دریا|darya
سمندر|samandar
پہاڑ|pahaar
بادل|baadal
بارش|baarish
ہوا|hawa
دھوپ|dhoop
چاند|chaand
سورج|sooraj
ستارہ|sitara
آسمان|aasmaan
زمین|zameen
مٹی|mitti
پتھر|patthar
راستہ|raasta
سڑک|sarak
گلی|gali
شہر|shehar
گاؤں|gaaon
بازار|bazaar
دکان|dukaan
کتاب|kitaab
قلم|qalam
کاغذ|kaaghaz
کاپی|kaapi
میز|mez
کرسی|kursi
بستر|bistar
تکیہ|takiya
چادر|chaadar
کپڑا|kapra
جوتا|joota
ٹوپی|topi
گھڑی|ghari
چابی|chaabi
تھیلا|thaila
برتن|bartan
پیالہ|pyaala
چمچ|chamach
دیگچی|degchi
چولہا|choolha
روٹی|roti
چاول|chawal
دال|daal
سبزی|sabzi
پھل|phal
آم|aam
سیب|saib
کیلا|kela
انگور|angoor
تربوز|tarbooz
خربوزہ|kharbooza
مالٹا|maalta
دودھ|doodh
دہی|dahi
مکھن|makkhan
چائے|chaye
چینی|cheeni
نمک|namak
مرچ|mirch
انڈا|anda
شہد|shehad
آٹا|atta
سالن|saalan
کھانا|khaana
ناشتہ|naashta
دوپہر|dopehar
شام|shaam
رات|raat
صبح|subah
دن|din
ہفتہ|hafta
مہینہ|maheena
سال|saal
موسم|mausam
سردی|sardi
گرمی|garmi
بہار|bahaar
خزاں|khizaan
وقت|waqt
لمحہ|lamha
گھنٹہ|ghanta
دوست|dost
بچہ|bachcha
لڑکا|larka
لڑکی|larki
آدمی|aadmi
بزرگ|buzurg
استاد|ustaad
شاگرد|shaagird
پڑوسی|parosi
مہمان|mehmaan
خاندان|khaandaan
بھائی|bhai
بہن|behan
دادا|daada
نانی|naani
ماموں|mamoon
خالہ|khaala
چچا|chacha
کسان|kisaan
درزی|darzi
بڑھئی|barhai
ڈاکیا|daakiya
دکاندار|dukaandaar
مالی|maali
باورچی|bawarchi
پرندہ|parinda
چڑیا|chirya
کوا|kawwa
طوطا|tota
مور|mor
کبوتر|kabootar
بلی|billi
گھوڑا|ghora
گائے|gaaye
بکری|bakri
اونٹ|oont
ہاتھی|haathi
مچھلی|machhli
تتلی|titli
خرگوش|khargosh
کچھوا|kachhwa
کام|kaam
کھیل|khel
سفر|safar
خط|khat
کہانی|kahaani
بات|baat
سوال|sawaal
جواب|jawaab
خیال|khayaal
خواب|khwaab
یاد|yaad
خوشی|khushi
ہنسی|hansi
آواز|aawaaz
گیت|geet
رنگ|rang
تصویر|tasveer
نقشہ|naqsha
سبق|sabaq
امتحان|imtihaan
کھلونا|khilona
گیند|gaind
پتنگ|patang
ڈور|dor
کشتی|kashti
گاڑی|gaari
پل|pul
کنواں|kunwaan
نہر|nehar
جھیل|jheel
جنگل|jangal
میدان|maidaan
کھیت|khet
فصل|fasal
گندم|gandum
بیج|beej
چشمہ|chashma
ندی|nadi
ساحل|saahil
ریت|rait
لہر|lehar
کنارہ|kinaara
پگڈنڈی|pagdandi
منزل|manzil
محلہ|mohalla
مکان|makaan
صحن|sehan
برآمدہ|baramda
سیڑھی|seerhi
چراغ|charaagh
روشنی|roshni
اندھیرا|andhera
سایہ|saaya
خوشبو|khushboo
ذائقہ|zaiqa
مزہ|maza
کونا|kona
ڈبہ|dabba
صندوق|sandooq
الماری|almaari
آئینہ|aaina
کنگھی|kanghi
صابن|saabun
تولیہ|tauliya
بالٹی|baalti
رسی|rassi
چھتری|chhatri
پنکھا|pankha
دیا|diya
لالٹین|laaltain
اخبار|akhbaar
رسالہ|risaala
کہاوت|kahaawat
لفظ|lafz
جملہ|jumla
صفحہ|safha
حرف|harf
نام|naam
پتہ|pata
ملاقات|mulaqaat
دعوت|daawat
تحفہ|tohfa
میلہ|mela
سالگرہ|saalgirah
چھٹی|chhutti
دفتر|daftar
کاروبار|kaarobaar
پیسہ|paisa
حساب|hisaab
قیمت|qeemat
فائدہ|faaida
محنت|mehnat
ہمت|himmat
صبر|sabr
عادت|aadat
طریقہ|tareeqa
مشورہ|mashwara
منصوبہ|mansooba
نتیجہ|nateeja
کوشش|koshish
شوق|shauq
ہنر|hunar
علم|ilm
تجربہ|tajurba
سلیقہ|saleeqa
دل|dil
ہاتھ|haath
آنکھ|aankh
چہرہ|chehra
قدم|qadam
مسکراہٹ|muskurahat
`;

const ADJECTIVES = `
اچھا|achha
بڑا|bara
چھوٹا|chhota
نیا|naya
پرانا|puraana
خوبصورت|khoobsurat
صاف|saaf
روشن|roshan
ٹھنڈا|thanda
گرم|garam
میٹھا|meetha
کھٹا|khatta
نرم|narm
سخت|sakht
ہلکا|halka
بھاری|bhaari
لمبا|lamba
اونچا|ooncha
گہرا|gehra
چوڑا|chaura
تنگ|tang
تیز|tez
خاموش|khaamosh
پرسکون|pursukoon
سادہ|saada
رنگین|rangeen
ہرا|hara
نیلا|neela
پیلا|peela
لال|laal
سفید|safaid
کالا|kaala
سنہرا|sunehra
تازہ|taaza
خوش|khush
مصروف|masroof
آسان|aasaan
مشکل|mushkil
ضروری|zaroori
دلچسپ|dilchasp
عمدہ|umda
قریبی|qareebi
خالی|khaali
بھرا|bhara
گیلا|geela
سوکھا|sookha
پیارا|pyaara
سچا|sachcha
ہوشیار|hoshiyaar
محنتی|mehnati
مہربان|meharbaan
عقلمند|aqalmand
بہادر|bahaadur
شریف|shareef
ذہین|zaheen
مزیدار|mazedaar
اکیلا|akela
پورا|poora
آدھا|aadha
اگلا|agla
پچھلا|pichhla
پہلا|pehla
دوسرا|doosra
آخری|aakhri
خاص|khaas
مختلف|mukhtalif
مشہور|mashhoor
شاندار|shaandaar
چمکدار|chamakdaar
کشادہ|kushaada
ہموار|hamwaar
گول|gol
چوکور|chaukor
`;

// Imperfective participles (masculine singular). The plural form is made by
// swapping the final alef for bari ye (چلتا → چلتے, chalta → chaltay).
const VERBS = `
چلتا|chalta
دوڑتا|daurta
لکھتا|likhta
پڑھتا|parhta
دیکھتا|dekhta
سنتا|sunta
بولتا|bolta
سوچتا|sochta
سمجھتا|samajhta
کھیلتا|khelta
کھاتا|khaata
پیتا|peeta
سوتا|sota
جاگتا|jaagta
ہنستا|hansta
گاتا|gaata
بناتا|banaata
رکھتا|rakhta
اٹھاتا|uthaata
لاتا|laata
جاتا|jaata
آتا|aata
دیتا|deta
لیتا|leta
کرتا|karta
ملتا|milta
بیٹھتا|baithta
کھولتا|kholta
سیکھتا|seekhta
سکھاتا|sikhaata
پکاتا|pakaata
دھوتا|dhota
سجاتا|sajaata
ڈھونڈتا|dhoondta
بھیجتا|bhejta
پہنچتا|pahunchta
رکتا|rukta
بدلتا|badalta
چنتا|chunta
گنتا|ginta
تولتا|tolta
کاٹتا|kaatta
بوتا|bota
اگاتا|ugaata
چمکتا|chamakta
بہتا|behta
اڑتا|urta
تیرتا|tairta
گرتا|girta
چڑھتا|charhta
اترتا|utarta
کھلتا|khilta
مہکتا|mehakta
برستا|barasta
چلاتا|chalaata
سنبھالتا|sambhaalta
سناتا|sunaata
دکھاتا|dikhaata
بلاتا|bulaata
پوچھتا|poochhta
بتاتا|bataata
مانتا|maanta
جانتا|jaanta
چاہتا|chaahta
ٹھہرتا|theherta
گزرتا|guzarta
لوٹتا|lautta
کھینچتا|kheenchta
`;

const ADVERBS = `
آج|aaj
کل|kal
ابھی|abhi
اب|ab
ہمیشہ|hamesha
کبھی|kabhi
اکثر|aksar
روز|roz
جلدی|jaldi
آہستہ|aahista
یہاں|yahan
وہاں|wahan
اندر|andar
باہر|baahar
اوپر|oopar
نیچے|neeche
بہت|bohat
ذرا|zara
بالکل|bilkul
شاید|shayad
ضرور|zaroor
صرف|sirf
بھی|bhi
پہلے|pehle
دیر|der
سویرے|savere
آخرکار|aakhirkaar
اچانک|achaanak
خوب|khoob
فوراً|fauran
یقیناً|yaqeenan
دوبارہ|dobaara
`;

const DETERMINERS = `
یہ|ye
وہ|wo
ہر|har
سب|sab
کوئی|koi
کچھ|kuch
ایک|aik
دو|do
تین|teen
چار|chaar
کئی|kai
چند|chand
اپنا|apna
ہمارا|hamaara
میرا|mera
تمہارا|tumhaara
`;

const POSTPOSITIONS = `
میں|mein
پر|par
سے|se
تک|tak
کا|ka
کی|ki
کے|ke
کو|ko
کے ساتھ|ke saath
کے پاس|ke paas
کے لیے|ke liye
کے بعد|ke baad
کے بغیر|ke baghair
کی طرف|ki taraf
`;

const CONNECTIVES = `
اور|aur
لیکن|lekin
مگر|magar
پھر|phir
جب|jab
تب|tab
کیونکہ|kyunke
تاکہ|taake
اگر|agar
تو|to
یا|ya
بلکہ|balke
حالانکہ|halaanke
جبکہ|jabke
ورنہ|warna
`;

// Auxiliaries, split by number so the verb agrees with them.
const AUX_SINGULAR = `
ہے|hai
تھا|tha
ہوگا|hoga
`;

const AUX_PLURAL = `
ہیں|hain
تھے|thay
ہوں گے|hon ge
`;

function parseList(block, role) {
  return block
    .trim()
    .split('\n')
    .map((line) => {
      const [ur, roman] = line.split('|');
      return { ur: ur.trim(), roman: roman.trim(), role };
    });
}

const nouns = parseList(NOUNS, 'noun');
const adjectives = parseList(ADJECTIVES, 'adjective');
const verbs = parseList(VERBS, 'verb');
const adverbs = parseList(ADVERBS, 'adverb');
const determiners = parseList(DETERMINERS, 'determiner');
const postpositions = parseList(POSTPOSITIONS, 'postposition');
const connectives = parseList(CONNECTIVES, 'connective');
const auxSingular = parseList(AUX_SINGULAR, 'auxiliary');
const auxPlural = parseList(AUX_PLURAL, 'auxiliary');

/** Every entry, in one list. */
const wordList = [
  ...nouns,
  ...adjectives,
  ...verbs,
  ...adverbs,
  ...determiners,
  ...postpositions,
  ...connectives,
  ...auxSingular,
  ...auxPlural,
];

/** Single words only: the pool used for `words()`. */
const wordPool = [...nouns, ...adjectives, ...verbs, ...adverbs].filter((w) => !w.ur.includes(' '));

/** Plural participle: چلتا → چلتے, chalta → chaltay. */
function pluralVerb(verb) {
  return { ur: verb.ur.slice(0, -1) + 'ے', roman: verb.roman.slice(0, -1) + 'ay', role: 'verb' };
}

/** The fixed opening sentence, the Urdu answer to "Lorem ipsum dolor sit amet". */
const CLASSIC = {
  ur: 'یہ ایک نمونے کی عبارت ہے جو صرف جگہ بھرنے کے لیے لکھی گئی ہے۔',
  roman: 'Ye aik namoonay ki ibaarat hai jo sirf jagah bharne ke liye likhi gayi hai.',
};

// ---- src/text.js ----

// Builds words, sentences, paragraphs and list items. Everything is built
// as a list of tokens that carry both spellings ({ ur, roman }), so the
// Urdu text and the Roman Urdu text are always the same words.


const PUNCTUATION = {
  ur: { stop: '۔', comma: '،', question: '؟' },
  roman: { stop: '.', comma: ',', question: '?' },
};

const KYA = { ur: 'کیا', roman: 'kya' };
const AUR = { ur: 'اور', roman: 'aur' };

function punct(kind) {
  return { ur: PUNCTUATION.ur[kind], roman: PUNCTUATION.roman[kind], punct: true };
}

/** Joins tokens in one script. Punctuation sticks to the word before it. */
function renderTokens(tokens, roman) {
  let out = '';
  for (const token of tokens) {
    const text = roman ? token.roman : token.ur;
    if (token.punct || out === '') out += text;
    else out += ' ' + text;
  }
  return out;
}

function capitalise(text) {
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
function sentenceTokens(rng, length) {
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
function itemTokens(rng, length) {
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
function classicTokens() {
  const ur = CLASSIC.ur.slice(0, -1).split(' ');
  const roman = CLASSIC.roman.slice(0, -1).split(' ');
  return ur.map((word, i) => ({ ur: word, roman: roman[i] }));
}

function pickWord(rng) {
  return rng.pick(wordPool);
}

// ---- src/html.js ----

// HTML output: escaping, tag checks and wrapping blocks in elements.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes text for use inside HTML elements and attribute values. */
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

const TAG_NAME = /^[a-z][a-z0-9-]*$/i;

function checkTag(tag, optionName) {
  if (typeof tag !== 'string' || !TAG_NAME.test(tag)) {
    throw new TypeError(`lorem-ipsum-urdu: "${optionName}" must be a plain tag name such as "p", got ${JSON.stringify(tag)}`);
  }
  return tag.toLowerCase();
}

/** The lang and dir attributes for a script, as an HTML attribute string. */
function langAttributes(roman) {
  return roman ? ' lang="ur-Latn" dir="ltr"' : ' lang="ur" dir="rtl"';
}

/**
 * Wraps each block in `<tag>`. List items (`li`) also get a `<ul>` or `<ol>`
 * around them. With `attributes`, the outer elements carry lang and dir.
 */
function wrapBlocks(blocks, { tag, listTag, roman, attributes }) {
  const attrs = attributes ? langAttributes(roman) : '';
  if (tag === 'li') {
    const items = blocks.map((b) => `  <li>${escapeHtml(b)}</li>`).join('\n');
    return `<${listTag}${attrs}>\n${items}\n</${listTag}>`;
  }
  return blocks.map((b) => `<${tag}${attrs}>${escapeHtml(b)}</${tag}>`).join('\n');
}

// ---- src/index.js ----

// lorem-ipsum-urdu: Urdu and Roman Urdu placeholder text.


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

const UNITS = ['words', 'sentences', 'paragraphs', 'items'];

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
function lorem(options = {}) {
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
function words(count = 10, options = {}) {
  return lorem({ ...options, count, units: 'words' });
}

/** `count` sentences. */
function sentences(count = 3, options = {}) {
  return lorem({ ...options, count, units: 'sentences' });
}

/** `count` paragraphs. */
function paragraphs(count = 3, options = {}) {
  return lorem({ ...options, count, units: 'paragraphs' });
}

/** `count` short list items. */
function items(count = 5, options = {}) {
  return lorem({ ...options, count, units: 'items' });
}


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

loremUrdu.default = loremUrdu;
return loremUrdu;
});
