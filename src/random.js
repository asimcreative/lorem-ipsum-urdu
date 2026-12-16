// A small seeded random number source so the same seed always gives the
// same text. mulberry32 is fast, tiny and good enough for picking words.

/** Turns any string into a 32-bit seed (FNV-1a). */
export function hashSeed(text) {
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
export function createRandom(seed) {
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
