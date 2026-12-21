import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lorem, CLASSIC } from '../src/index.js';

const BIN = fileURLToPath(new URL('../bin/lorem-urdu.js', import.meta.url));

function run(...args) {
  const r = spawnSync(process.execPath, [BIN, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
}

test('defaults to three Urdu paragraphs', () => {
  const { code, out } = run('--seed', '1');
  assert.equal(code, 0);
  assert.equal(out, lorem({ seed: 1 }) + '\n');
  assert.equal(out.trim().split('\n\n').length, 3);
});

test('count and units in any order', () => {
  assert.equal(run('5', 'words', '-s', '9').out, lorem({ count: 5, units: 'words', seed: 9 }) + '\n');
  assert.equal(run('words', '5', '-s', '9').out, lorem({ count: 5, units: 'words', seed: 9 }) + '\n');
});

test('string seeds work too', () => {
  assert.equal(run('2', 'sentences', '--seed', 'lahore').out, lorem({ count: 2, units: 'sentences', seed: 'lahore' }) + '\n');
});

test('roman, html, ol and attrs', () => {
  const { out } = run('3', 'items', '--roman', '--html', '--ol', '--attrs', '-s', '2');
  assert.equal(out, lorem({ count: 3, units: 'items', roman: true, html: true, listTag: 'ol', attributes: true, seed: 2 }) + '\n');
  assert.ok(out.startsWith('<ol lang="ur-Latn" dir="ltr">'));
});

test('--tag implies --html', () => {
  assert.match(run('1', 'paragraphs', '--tag', 'h2').out, /^<h2>.+<\/h2>\n$/u);
});

test('--ol and --attrs imply --html', () => {
  assert.equal(
    run('3', 'items', '--ol', '-s', '4').out,
    lorem({ count: 3, units: 'items', html: true, listTag: 'ol', seed: 4 }) + '\n'
  );
  assert.match(run('3', 'items', '--ol', '-s', '4').out, /^<ol>\n/);
  assert.match(run('1', 'paragraphs', '--attrs', '-s', '4').out, /^<p lang="ur" dir="rtl">.+<\/p>\n$/u);
  // --json still prints the plain units.
  assert.ok(Array.isArray(JSON.parse(run('2', 'items', '--ol', '--json').out)));
});

test('--classic and --opening', () => {
  assert.ok(run('1', 'paragraph', '--classic').out.startsWith(CLASSIC.ur));
  assert.ok(run('1', 'paragraph', '-c', '-r').out.startsWith(CLASSIC.roman));
  assert.equal(run('1', 'sentence', '--opening', 'نیا متن۔').out, 'نیا متن۔\n');
});

test('--json prints an array', () => {
  const list = JSON.parse(run('4', 'sentences', '--json', '-s', '3').out);
  assert.deepEqual(list, lorem({ count: 4, units: 'sentences', format: 'array', seed: 3 }));
});

test('--option=value works like --option value', () => {
  assert.equal(run('2', 'sentences', '--seed=lahore').out, run('2', 'sentences', '--seed', 'lahore').out);
  assert.equal(run('2', 'sentences', '--seed=7').out, lorem({ count: 2, units: 'sentences', seed: 7 }) + '\n');
  assert.match(run('1', 'paragraph', '--tag=h2').out, /^<h2>.+<\/h2>\n$/u);
  // Only the first "=" separates the name from the value.
  assert.equal(run('1', 'sentence', '--opening=a = b.').out, 'a = b.\n');
});

test('"=" on an unknown option or a flag is an error that names the option', () => {
  assert.match(run('--nope=1').err, /unknown option --nope\n/);
  const flag = run('--html=no');
  assert.equal(flag.code, 1);
  assert.match(flag.err, /--html does not take a value/);
});

test('help and version', () => {
  assert.match(run('--help').out, /Usage: lorem-urdu/);
  assert.match(run('-v').out, /^\d+\.\d+\.\d+\n$/);
});

test('errors exit with code 1', () => {
  const bad = run('3', 'pages');
  assert.equal(bad.code, 1);
  assert.match(bad.err, /unknown units/);
  assert.equal(run('--nope').code, 1);
  assert.equal(run('--seed').code, 1);
  assert.equal(run('--tag', 'p x').code, 1);
});
