const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?';

const MEMORABLE_WORDS = [
  'amber', 'anchor', 'apple', 'arrow', 'badge', 'baker', 'bamboo', 'beacon',
  'berry', 'birch', 'blanket', 'breeze', 'bridge', 'bronze', 'bucket', 'cabin',
  'cactus', 'candle', 'canyon', 'carpet', 'cedar', 'chalk', 'cherry', 'cliff',
  'cloud', 'clover', 'cobalt', 'coffee', 'copper', 'coral', 'cotton', 'crane',
  'creek', 'crystal', 'daisy', 'desert', 'dolphin', 'dragon', 'drift', 'eagle',
  'ember', 'falcon', 'feather', 'fennel', 'fern', 'field', 'flint', 'forest',
  'fossil', 'garden', 'garnet', 'glacier', 'granite', 'gravel', 'harbor', 'hazel',
  'helmet', 'horizon', 'island', 'ivory', 'jacket', 'jasper', 'kettle', 'lantern'
];

export function randomIntBelow(max: number): number {
  if (max <= 0 || !Number.isInteger(max)) {
    throw new Error('max must be a positive integer');
  }
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let value = 0;
  do {
    crypto.getRandomValues(buf);
    value = buf[0];
  } while (value >= limit);
  return value % max;
}

export interface PasswordOptions {
  length: number;
  upper: boolean;
  lower: boolean;
  digits: boolean;
  symbols: boolean;
}

export type PasswordResult =
  | { ok: true; password: string; entropyBits: number; strength: string }
  | { ok: false; error: string };

export function generatePassword(opts: PasswordOptions): PasswordResult {
  const length = Math.floor(opts.length);
  if (!Number.isFinite(length) || length < 4 || length > 128) {
    return { ok: false, error: 'Password length must be between 4 and 128 characters.' };
  }

  const pools: string[] = [];
  if (opts.lower) pools.push(LOWER);
  if (opts.upper) pools.push(UPPER);
  if (opts.digits) pools.push(DIGITS);
  if (opts.symbols) pools.push(SYMBOLS);

  if (pools.length === 0) {
    return { ok: false, error: 'Select at least one character set (letters, numbers or symbols).' };
  }

  const allChars = pools.join('');
  const chars: string[] = [];

  for (const pool of pools) {
    if (chars.length < length) {
      chars.push(pool[randomIntBelow(pool.length)]);
    }
  }
  while (chars.length < length) {
    chars.push(allChars[randomIntBelow(allChars.length)]);
  }

  // Fisher-Yates shuffle with rejection sampling
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIntBelow(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  const entropyBits = Math.round(length * Math.log2(allChars.length));
  const strength =
    entropyBits >= 80 ? 'Strong' : entropyBits >= 55 ? 'Good' : entropyBits >= 36 ? 'Fair' : 'Weak';

  return { ok: true, password: chars.join(''), entropyBits, strength };
}

export function generateMemorablePassphrase(wordCount = 4, separator = '-'): string {
  const safeCount = Math.max(3, Math.min(10, Math.floor(wordCount)));
  const picked: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    picked.push(MEMORABLE_WORDS[randomIntBelow(MEMORABLE_WORDS.length)]);
  }
  return picked.join(separator);
}
