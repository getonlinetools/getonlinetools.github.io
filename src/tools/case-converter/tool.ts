export type CaseMode = 'upper' | 'lower' | 'title' | 'sentence' | 'alternating';

const MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet'
]);

export function convertCase(text: string, mode: CaseMode): string {
  if (!text) return '';

  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'sentence': {
      const lower = text.toLowerCase();
      return lower.replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (match) => match.toUpperCase());
    }
    case 'title': {
      const words = text.toLowerCase().split(/(\s+)/);
      const nonSpaceIndices = words
        .map((token, idx) => (/^\s+$/.test(token) || token === '' ? -1 : idx))
        .filter((idx) => idx !== -1);
      const firstIdx = nonSpaceIndices[0];
      const lastIdx = nonSpaceIndices[nonSpaceIndices.length - 1];

      return words
        .map((token, idx) => {
          if (/^\s+$/.test(token) || token === '') return token;
          if (idx !== firstIdx && idx !== lastIdx && MINOR_WORDS.has(token)) {
            return token;
          }
          return token.charAt(0).toUpperCase() + token.slice(1);
        })
        .join('');
    }
    case 'alternating': {
      let upper = true;
      return Array.from(text)
        .map((ch) => {
          if (!/[a-z]/i.test(ch)) return ch;
          const out = upper ? ch.toUpperCase() : ch.toLowerCase();
          upper = !upper;
          return out;
        })
        .join('');
    }
  }
}
