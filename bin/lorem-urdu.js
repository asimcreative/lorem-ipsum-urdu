#!/usr/bin/env node
// lorem-urdu: Urdu placeholder text from the command line.
//   lorem-urdu 3 paragraphs --roman --html

import { readFileSync } from 'node:fs';
import { lorem, UNITS } from '../src/index.js';

const HELP = `Usage: lorem-urdu [count] [units] [options]

Urdu (or Roman Urdu) placeholder text.

Arguments:
  count              how many units, default 3
  units              words, sentences, paragraphs or items (default paragraphs)

Options:
  -r, --roman        Roman Urdu instead of Urdu script
      --html         wrap the output in HTML tags
      --tag <name>   HTML tag for each block (default p, or li for items)
      --ol           use <ol> instead of <ul> around list items (implies --html)
      --attrs        add lang and dir attributes to HTML elements (implies --html)
  -s, --seed <seed>  seed for repeatable output
  -c, --classic      start with the fixed opening sentence
      --opening <t>  your own opening sentence (implies --classic)
      --json         print a JSON array, one entry per unit
  -h, --help         show this help
  -v, --version      show the version

A value can also be joined with "=", for example --seed=karachi.

Examples:
  lorem-urdu 2 paragraphs --classic
  lorem-urdu 12 words --roman
  lorem-urdu 5 items --html --ol --attrs
  lorem-urdu 3 sentences --seed karachi
`;

// Long options that are switched on by their name alone.
const FLAGS = new Set(['--help', '--version', '--roman', '--html', '--ol', '--attrs', '--classic', '--json']);

function parseArgs(argv) {
  const options = {};
  const positional = [];
  let json = false;

  for (let i = 0; i < argv.length; i++) {
    // "--seed=karachi" means the same as "--seed karachi".
    const [, arg, inline] = /^(--[^=]+)=([\s\S]*)$/.exec(argv[i]) || [null, argv[i], undefined];
    if (inline !== undefined && FLAGS.has(arg)) throw new Error(`${arg} does not take a value`);
    const value = () => {
      if (inline !== undefined) return inline;
      const next = argv[++i];
      if (next === undefined) throw new Error(`${arg} needs a value`);
      return next;
    };
    switch (arg) {
      case '-h':
      case '--help':
        return { help: true };
      case '-v':
      case '--version':
        return { version: true };
      case '-r':
      case '--roman':
        options.roman = true;
        break;
      case '--html':
        options.html = true;
        break;
      case '--tag':
        options.tag = value();
        options.html = true;
        break;
      case '--ol':
        options.listTag = 'ol';
        options.html = true;
        break;
      case '--attrs':
        options.attributes = true;
        options.html = true;
        break;
      case '-s':
      case '--seed':
        options.seed = value();
        break;
      case '-c':
      case '--classic':
        options.startWithClassic = true;
        break;
      case '--opening':
        options.opening = value();
        options.startWithClassic = true;
        break;
      case '--json':
        json = true;
        break;
      default:
        if (arg.startsWith('-')) throw new Error(`unknown option ${arg}`);
        positional.push(arg);
    }
  }

  for (const arg of positional) {
    if (/^\d+$/.test(arg)) options.count = Number(arg);
    else options.units = arg;
  }
  // A numeric seed stays a number so the CLI matches lorem({ seed: 42 }).
  if (typeof options.seed === 'string' && /^\d+$/.test(options.seed)) options.seed = Number(options.seed);
  if (json) {
    options.format = 'array';
    delete options.html;
  }
  return { options, json };
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
    if (parsed.help) {
      process.stdout.write(HELP);
      return;
    }
    if (parsed.version) {
      const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
      process.stdout.write(pkg.version + '\n');
      return;
    }
    const out = lorem(parsed.options);
    process.stdout.write((parsed.json ? JSON.stringify(out, null, 2) : out) + '\n');
  } catch (err) {
    process.stderr.write(`lorem-urdu: ${err.message.replace(/^lorem-ipsum-urdu: /, '')}\n`);
    process.stderr.write(`Units: ${UNITS.join(', ')}. Run "lorem-urdu --help" for options.\n`);
    process.exitCode = 1;
  }
}

main();
