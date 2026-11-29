const ONES = [
  '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen',
  'seventeen', 'eighteen', 'nineteen'
];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion'];

function belowThousand(n: number): string {
  const parts: string[] = [];
  if (n >= 100) {
    parts.push(`${ONES[Math.floor(n / 100)]} hundred`);
    n %= 100;
  }
  if (n >= 20) {
    const t = TENS[Math.floor(n / 10)];
    const o = ONES[n % 10];
    parts.push(o ? `${t}-${o}` : t);
  } else if (n > 0) {
    parts.push(ONES[n]);
  }
  return parts.join(' ');
}

export function integerToWords(num: number): string {
  if (num === 0) return 'zero';
  const sign = num < 0 ? 'minus ' : '';
  let n = Math.abs(Math.floor(num));
  const groups: string[] = [];
  let scaleIdx = 0;

  while (n > 0) {
    const chunk = n % 1000;
    if (chunk > 0) {
      const words = belowThousand(chunk);
      groups.unshift(SCALES[scaleIdx] ? `${words} ${SCALES[scaleIdx]}` : words);
    }
    n = Math.floor(n / 1000);
    scaleIdx += 1;
  }

  return sign + groups.join(' ');
}

export type CurrencyChoice = 'none' | 'usd' | 'inr';

export function convertNumberToWords(input: string, currency: CurrencyChoice): string | null {
  const cleaned = input.replace(/,/g, '').trim();
  if (!cleaned || !/^-?\d+(\.\d+)?$/.test(cleaned)) return null;

  const num = Number(cleaned);
  if (!Number.isFinite(num) || Math.abs(num) >= 1e15) return null;

  if (currency === 'none') {
    const [intPart, decPart] = cleaned.split('.');
    const intWords = integerToWords(Number(intPart));
    if (!decPart) return intWords;
    const decWords = decPart.split('').map((d) => (d === '0' ? 'zero' : ONES[Number(d)])).join(' ');
    return `${intWords} point ${decWords}`;
  }

  const absNum = Math.abs(num);
  const major = Math.floor(absNum);
  const minor = Math.round((absNum - major) * 100);
  const majorUnit = currency === 'usd' ? (major === 1 ? 'dollar' : 'dollars') : (major === 1 ? 'rupee' : 'rupees');
  const minorUnit = currency === 'usd' ? (minor === 1 ? 'cent' : 'cents') : (minor === 1 ? 'paisa' : 'paise');

  const prefix = num < 0 ? 'minus ' : '';
  if (minor === 0) return `${prefix}${integerToWords(major)} ${majorUnit} only`;
  return `${prefix}${integerToWords(major)} ${majorUnit} and ${integerToWords(minor)} ${minorUnit}`;
}
