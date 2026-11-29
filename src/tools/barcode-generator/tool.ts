export type BarcodeFormat = 'CODE128' | 'EAN13' | 'UPCA';

export type BarcodeResult =
  | { ok: true; bars: string; displayValue: string }
  | { ok: false; error: string };

const EAN_L = [
  '0001101', '0011001', '0010011', '0111101', '0100011',
  '0110001', '0101111', '0111011', '0110111', '0001011'
];
const EAN_G = [
  '0100111', '0110011', '0011011', '0100001', '0011101',
  '0111001', '0000101', '0010001', '0001001', '0010111'
];
const EAN_R = [
  '1110010', '1100110', '1101100', '1000010', '1011100',
  '1001110', '1010000', '1000100', '1001000', '1110100'
];
const EAN13_PARITY = [
  'LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG',
  'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'
];

export function computeEanUpcCheckDigit(digitsWithoutCheck: string): number {
  const digits = digitsWithoutCheck.split('').map(Number);
  let sum = 0;
  // Weight from right-most digit of payload: 3, 1, 3, 1...
  for (let i = 0; i < digits.length; i++) {
    const fromRight = digits.length - 1 - i;
    sum += digits[i] * (fromRight % 2 === 0 ? 3 : 1);
  }
  return (10 - (sum % 10)) % 10;
}

const CODE128B_PATTERNS = [
  '11011001100','11001101100','11001100110','10010011000','10010001100','10001001100','10011001000','10011000100',
  '10001100100','11001001000','11001000100','11000100100','10110011100','10011011100','10011001110','10111001100',
  '10011101100','10011100110','11001110010','11001011100','11001001110','11011100100','11001110100','11101101110',
  '11101001100','11100101100','11100100110','11101100100','11100110100','11100110010','11011011000','11011000110',
  '11000110110','10100011000','10001011000','10001000110','10110001000','10001101000','10001100010','11010001000',
  '11000101000','11000100010','10110111000','10110001110','10001101110','10111011000','10111000110','10001110110',
  '11101110110','11010001110','11000101110','11011101000','11011100010','11011101110','11101011000','11101000110',
  '11100010110','11101101000','11101100010','11100011010','11101111010','11001000010','11110001010','10100110000',
  '10100001100','10010110000','10010000110','10000101100','10000100110','10110010000','10110000100','10011010000',
  '10011000010','10000110100','10000110010','11000010010','11001010000','11110111010','11000010100','10001111010',
  '10100111100','10010111100','10010011110','10111100100','10011110100','10011110010','11110100100','11110010100',
  '11110010010','11011011110','11011110110','11110110110','10101111000','10100011110','10001011110','10111101000',
  '10111100010','11110101000','11110100010','10111011110','10111101110','11101011110','11110101110','11010000100',
  '11010010000','11010011100','1100011101011'
];

export function encodeBarcode(format: BarcodeFormat, rawValue: string): BarcodeResult {
  const value = rawValue.trim();
  if (!value) {
    return { ok: false, error: 'Enter a value to encode as a barcode.' };
  }

  if (format === 'EAN13') {
    if (!/^\d{12,13}$/.test(value)) {
      return { ok: false, error: 'EAN-13 requires 12 digits (check digit auto-added) or 13 digits.' };
    }
    const base12 = value.slice(0, 12);
    const expectedCheck = computeEanUpcCheckDigit(base12);
    if (value.length === 13 && Number(value[12]) !== expectedCheck) {
      return {
        ok: false,
        error: `Invalid EAN-13 check digit: last digit is ${value[12]}, expected ${expectedCheck}.`
      };
    }
    const full13 = `${base12}${expectedCheck}`;
    const parity = EAN13_PARITY[Number(full13[0])];
    let bars = '101';
    for (let i = 1; i <= 6; i++) {
      const d = Number(full13[i]);
      bars += parity[i - 1] === 'L' ? EAN_L[d] : EAN_G[d];
    }
    bars += '01010';
    for (let i = 7; i <= 12; i++) {
      bars += EAN_R[Number(full13[i])];
    }
    bars += '101';
    return { ok: true, bars, displayValue: full13 };
  }

  if (format === 'UPCA') {
    if (!/^\d{11,12}$/.test(value)) {
      return { ok: false, error: 'UPC-A requires 11 digits (check digit auto-added) or 12 digits.' };
    }
    const base11 = value.slice(0, 11);
    const expectedCheck = computeEanUpcCheckDigit(base11);
    if (value.length === 12 && Number(value[11]) !== expectedCheck) {
      return {
        ok: false,
        error: `Invalid UPC-A check digit: last digit is ${value[11]}, expected ${expectedCheck}.`
      };
    }
    const full12 = `${base11}${expectedCheck}`;
    let bars = '101';
    for (let i = 0; i < 6; i++) bars += EAN_L[Number(full12[i])];
    bars += '01010';
    for (let i = 6; i < 12; i++) bars += EAN_R[Number(full12[i])];
    bars += '101';
    return { ok: true, bars, displayValue: full12 };
  }

  // CODE128B (ASCII 32..126)
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 32 || code > 126) {
      return { ok: false, error: 'CODE128 supports standard printable ASCII characters (space through ~).' };
    }
  }
  const startCode = 104;
  let checksum = startCode;
  let bars = CODE128B_PATTERNS[startCode];
  for (let i = 0; i < value.length; i++) {
    const sym = value.charCodeAt(i) - 32;
    checksum += sym * (i + 1);
    bars += CODE128B_PATTERNS[sym];
  }
  bars += CODE128B_PATTERNS[checksum % 103];
  bars += CODE128B_PATTERNS[106];
  return { ok: true, bars, displayValue: value };
}
