export interface FancyStyle {
  id: string;
  label: string;
  text: string;
}

function mapOffset(
  input: string,
  upperStart: number,
  lowerStart: number,
  digitStart?: number
): string {
  return Array.from(input)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(upperStart + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(lowerStart + (code - 97));
      if (digitStart !== undefined && code >= 48 && code <= 57) {
        return String.fromCodePoint(digitStart + (code - 48));
      }
      return ch;
    })
    .join('');
}

const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 's', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ'
};

export function generateFancyStyles(input: string): FancyStyle[] {
  const sample = input || 'QuickTools';
  return [
    { id: 'bold', label: 'Bold serif', text: mapOffset(sample, 0x1d400, 0x1d41a, 0x1d7ce) },
    { id: 'italic', label: 'Italic serif', text: mapOffset(sample, 0x1d434, 0x1d44e) },
    { id: 'sans-bold', label: 'Bold sans', text: mapOffset(sample, 0x1d5d4, 0x1d5ee, 0x1d7ec) },
    { id: 'script', label: 'Script', text: mapOffset(sample, 0x1d4d0, 0x1d4ea) },
    { id: 'mono', label: 'Monospace', text: mapOffset(sample, 0x1d670, 0x1d68a, 0x1d7f6) },
    {
      id: 'small-caps',
      label: 'Small caps',
      text: Array.from(sample)
        .map((ch) => SMALL_CAPS_MAP[ch.toLowerCase()] || ch)
        .join('')
    },
    {
      id: 'fullwidth',
      label: 'Fullwidth',
      text: Array.from(sample)
        .map((ch) => {
          const c = ch.charCodeAt(0);
          if (c >= 33 && c <= 126) return String.fromCodePoint(0xff01 + (c - 33));
          return ch === ' ' ? '　' : ch;
        })
        .join('')
    }
  ];
}
