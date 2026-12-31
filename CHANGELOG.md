# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## 1.1.2 - 2026-12-31

Published from GitHub Actions with npm provenance, so npm shows where and how this version was built.

## 1.1.1 - 2026-12-31

Published to npm as `@asimcreative/lorem-ipsum-urdu`.

### Fixed

- An empty or blank `opening` now throws a `RangeError`. It used to give a sentence starting with a stray space, an empty list item, or a silently ignored opening for words.

## 1.1.0 - 2026-12-21

### Added

- CLI: options that take a value also accept it after an equals sign, as in `--seed=karachi`, `--tag=h2` or `--opening="..."`. These were rejected as unknown options. A value on an on/off option, such as `--html=no`, is an error.

### Fixed

- CLI: `--ol` and `--attrs` now imply `--html`, like `--tag` already did. On their own they used to print plain text and were silently ignored, so `lorem-urdu 5 items --ol` showed no list.
- An option set to `undefined`, such as `lorem({ count: settings.count })` with no count configured, now means "use the default". It used to hide the default and throw, for example `"count" must be a whole number from 0 to 10000`.

## 1.0.1 - 2026-12-16

### Changed

- The README and preview page now install from GitHub (`npm install github:asimcreative/lorem-ipsum-urdu`, `npm install -g github:asimcreative/lorem-ipsum-urdu`, `npx github:asimcreative/lorem-ipsum-urdu`) because the package is not on npm yet. The npm badge and npm link are gone, and the CDN snippet now points to the file in this repository through jsDelivr's GitHub endpoint.
- Rebuilt `dist/` for the new version banner. No code changes.

## 1.0.0 - 2026-12-16

First release.

### Added

- Curated list of about 470 everyday Urdu words, each with a Roman Urdu spelling.
- `lorem()` plus `words`, `sentences`, `paragraphs` and `items` shortcuts.
- Sentences in subject, object, verb order with number agreement between verb and auxiliary.
- Urdu punctuation (`۔ ، ؟`) in Urdu mode and `. , ?` in Roman Urdu mode.
- Roman Urdu mode that transliterates the same text word for word.
- HTML output with any block tag, `ul`/`ol` lists, optional `lang` and `dir` attributes and escaping.
- `text`, `html` and `array` formats.
- Seeded output (number or string seeds) and a fixed or custom opening sentence.
- `lorem-urdu` command line tool with JSON output.
- ESM and UMD builds made by a zero-dependency build script, TypeScript declarations.
- Preview site with RTL preview, source view, copy button, light and dark themes and shareable settings.
