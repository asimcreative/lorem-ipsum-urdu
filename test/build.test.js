import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { buildOutputs } from '../scripts/build.js';
import * as src from '../src/index.js';
import esmDefault, * as esm from '../dist/lorem-ipsum-urdu.mjs';

const require = createRequire(import.meta.url);
const dist = new URL('../dist/', import.meta.url);

test('dist/ is in sync with src/ (run "npm run build" if this fails)', async () => {
  const outputs = await buildOutputs();
  for (const [file, expected] of Object.entries(outputs)) {
    const actual = (await readFile(new URL(file, dist), 'utf8')).replace(/\r\n/g, '\n');
    assert.equal(actual, expected, `dist/${file} is out of date`);
  }
});

test('UMD build loads with require()', () => {
  const umd = require('../dist/lorem-ipsum-urdu.umd.js');
  assert.equal(typeof umd.lorem, 'function');
  assert.equal(umd.default, umd);
  assert.equal(umd.paragraphs(2, { seed: 3 }), src.paragraphs(2, { seed: 3 }));
  assert.equal(umd.items(3, { seed: 3, html: true, roman: true }), src.items(3, { seed: 3, html: true, roman: true }));
});

test('UMD build sets a global without a module system', async () => {
  const code = await readFile(new URL('lorem-ipsum-urdu.umd.js', dist), 'utf8');
  const scope = {};
  new Function('self', 'globalThis', 'exports', 'module', 'define', code).call(scope, scope, scope, undefined, undefined, undefined);
  assert.equal(typeof scope.loremUrdu.words, 'function');
  assert.equal(scope.loremUrdu.words(4, { seed: 1 }), src.words(4, { seed: 1 }));
});

test('ESM build exports the same names as src', () => {
  for (const name of Object.keys(src)) assert.ok(name in esm, `missing export ${name}`);
  assert.equal(esm.sentences(3, { seed: 4 }), src.sentences(3, { seed: 4 }));
  assert.equal(esmDefault.lorem, esm.lorem);
});

test('package.json points at files that exist', async () => {
  const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  for (const path of [pkg.main, pkg.module, pkg.types, pkg.bin['lorem-urdu'], ...Object.values(pkg.exports['.'])]) {
    await readFile(new URL('../' + path.replace(/^\.\//, ''), import.meta.url));
  }
  assert.deepEqual(pkg.dependencies, undefined);
  assert.deepEqual(pkg.devDependencies, undefined);
});
