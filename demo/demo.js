// Preview page logic: reads the form, makes the text, renders the RTL
// preview and the source view, copies, and keeps settings in the URL.

import { lorem } from '../dist/lorem-ipsum-urdu.mjs';

const $ = (id) => document.getElementById(id);
const form = $('controls');
const preview = $('panel-preview');
const source = $('source');
const stats = $('stats');
const announcer = $('announcer');
const copyButton = $('copy');
const copyLabel = $('copy-label');

const UNIT_NAMES = { paragraphs: 'paragraphs', sentences: 'sentences', words: 'words', items: 'list items' };

function randomSeed() {
  return String(Math.floor(Math.random() * 90000) + 10000);
}

function announce(message) {
  announcer.textContent = '';
  // A fresh text node makes screen readers read repeated messages too.
  setTimeout(() => { announcer.textContent = message; }, 30);
}

function readForm() {
  const data = new FormData(form);
  let count = Number.parseInt(data.get('count'), 10);
  if (!Number.isFinite(count)) count = 3;
  count = Math.min(200, Math.max(1, count));
  return {
    count,
    units: data.get('units'),
    roman: data.get('script') === 'roman',
    startWithClassic: data.get('classic') === 'on',
    html: data.get('html') === 'on',
    tag: data.get('tag'),
    listTag: data.get('listTag'),
    attributes: data.get('attributes') === 'on',
    seed: String(data.get('seed') || '').trim(),
  };
}

function libraryOptions(s, html) {
  const options = {
    count: s.count,
    units: s.units,
    roman: s.roman,
    startWithClassic: s.startWithClassic,
    seed: s.seed,
    listTag: s.listTag,
  };
  if (html) {
    options.html = true;
    if (s.tag !== 'auto') options.tag = s.tag;
    options.attributes = s.attributes;
  }
  return options;
}

function countWords(text) {
  return text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
}

function render() {
  const s = readForm();
  if (!s.seed) {
    s.seed = randomSeed();
    $('seed').value = s.seed;
  }

  const plain = lorem(libraryOptions(s, false));
  // The preview always shows the HTML form so paragraphs and lists look right.
  const previewHtml = lorem({ ...libraryOptions(s, true), attributes: false, html: true });
  const output = s.html ? lorem(libraryOptions(s, true)) : plain;

  preview.innerHTML = previewHtml; // made by the library, which escapes all text
  const lang = s.roman ? 'ur-Latn' : 'ur';
  const dir = s.roman ? 'ltr' : 'rtl';
  preview.lang = lang;
  preview.dir = dir;

  source.value = output;
  source.lang = s.html ? 'en' : lang;
  source.dir = s.html ? 'ltr' : dir;

  $('html-options').hidden = !s.html;
  $('attributes').closest('label').hidden = !s.html;
  copyLabel.textContent = s.html ? 'Copy HTML' : 'Copy text';

  const sample = $('classic-sample');
  sample.textContent = s.roman ? '“Ye aik namoonay ki ibaarat hai…”' : '“یہ ایک نمونے کی عبارت ہے…”';
  sample.lang = lang;
  sample.className = s.roman ? '' : 'ur-inline';

  stats.textContent = `${s.count} ${UNIT_NAMES[s.units]} · ${countWords(plain)} words · ${output.length} characters`;
  saveToUrl(s);
}

/* Settings in the URL, so a link reproduces the exact text. */

const PARAMS = ['count', 'units', 'script', 'classic', 'html', 'tag', 'listTag', 'attributes', 'seed'];

function saveToUrl(s) {
  const q = new URLSearchParams();
  q.set('count', s.count);
  q.set('units', s.units);
  if (s.roman) q.set('script', 'roman');
  if (!s.startWithClassic) q.set('classic', '0');
  if (s.html) {
    q.set('html', '1');
    if (s.tag !== 'auto') q.set('tag', s.tag);
    if (s.listTag !== 'ul') q.set('listTag', s.listTag);
    if (s.attributes) q.set('attributes', '1');
  }
  q.set('seed', s.seed);
  history.replaceState(null, '', `${location.pathname}?${q}${location.hash}`);
}

function setSelect(select, value) {
  if ([...select.options].some((o) => o.value === value)) select.value = value;
}

function loadFromUrl() {
  const q = new URLSearchParams(location.search);
  if (![...q.keys()].some((k) => PARAMS.includes(k))) return;
  if (q.has('count')) $('count').value = q.get('count');
  if (q.has('units')) setSelect($('units'), q.get('units'));
  form.elements.script.value = q.get('script') === 'roman' ? 'roman' : 'ur';
  $('classic').checked = q.get('classic') !== '0';
  $('html').checked = q.get('html') === '1';
  if (q.has('tag')) setSelect($('tag'), q.get('tag'));
  if (q.has('listTag')) setSelect($('listTag'), q.get('listTag'));
  $('attributes').checked = q.get('attributes') === '1';
  if (q.has('seed')) $('seed').value = q.get('seed').slice(0, 64);
}

/* Copy, with a fallback for browsers or contexts without the async clipboard. */

function legacyCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  area.remove();
  return ok;
}

async function copy() {
  const text = source.value;
  let ok = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      ok = false;
    }
  }
  if (!ok) ok = legacyCopy(text);

  const label = copyLabel.textContent;
  if (ok) {
    copyLabel.textContent = 'Copied';
    copyButton.classList.add('copied');
    announce(`Copied ${text.length} characters to the clipboard.`);
  } else {
    // Last resort: show the source and select it for a manual copy.
    selectTab('source');
    source.focus();
    source.select();
    announce('Copy was blocked. The text is selected, press Control C to copy it.');
  }
  setTimeout(() => {
    copyLabel.textContent = label;
    copyButton.classList.remove('copied');
  }, 1600);
}

/* Tabs with arrow key support. */

const tabs = [$('tab-preview'), $('tab-source')];

function selectTab(name) {
  for (const tab of tabs) {
    const selected = tab.id === `tab-${name}`;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    $(tab.getAttribute('aria-controls')).hidden = !selected;
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab.id.replace('tab-', '')));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const i = tabs.indexOf(tab);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[next].focus();
    selectTab(tabs[next].id.replace('tab-', ''));
  });
}

/* Theme toggle: system by default, then the saved choice. */

const themeToggle = $('theme-toggle');

function currentTheme() {
  const set = document.documentElement.getAttribute('data-theme');
  if (set) return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function updateToggleLabel() {
  themeToggle.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

themeToggle.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('liu-theme', next); } catch (e) { /* private mode */ }
  updateToggleLabel();
  announce(`${next === 'dark' ? 'Dark' : 'Light'} theme`);
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateToggleLabel);

/* Wire up. */

form.addEventListener('input', render);
form.addEventListener('change', render);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  render();
});
$('new-text').addEventListener('click', () => {
  $('seed').value = randomSeed();
  render();
  announce('New text ready.');
});
copyButton.addEventListener('click', copy);

loadFromUrl();
updateToggleLabel();
render();
