export type LoremUnit = 'paragraphs' | 'sentences' | 'words';

const WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

function buildSentence(startOffset: number, wordCount = 12): string {
  const picked: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    picked.push(WORDS[(startOffset + i) % WORDS.length]);
  }
  const first = picked[0].charAt(0).toUpperCase() + picked[0].slice(1);
  return `${first} ${picked.slice(1).join(' ')}.`;
}

export function generateLoremIpsum(unit: LoremUnit, count: number): string {
  const safeCount = Math.max(1, Math.min(100, Math.floor(count || 1)));

  if (unit === 'words') {
    const out: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      out.push(WORDS[i % WORDS.length]);
    }
    return out.join(' ');
  }

  if (unit === 'sentences') {
    const out: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      out.push(buildSentence(i * 7, 10 + (i % 5)));
    }
    return out.join(' ');
  }

  const paragraphs: string[] = [];
  for (let p = 0; p < safeCount; p++) {
    const sentences: string[] = [];
    for (let s = 0; s < 4; s++) {
      sentences.push(buildSentence((p * 4 + s) * 7, 11 + ((p + s) % 4)));
    }
    paragraphs.push(sentences.join(' '));
  }
  return paragraphs.join('\n\n');
}
