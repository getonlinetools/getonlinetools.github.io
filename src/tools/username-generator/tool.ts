import { randomIntBelow } from '../password-generator/tool';

export type UsernameStyle = 'gaming' | 'cool' | 'professional';

const PREFIXES: Record<UsernameStyle, string[]> = {
  gaming: ['Shadow', 'Pixel', 'Turbo', 'Neon', 'Frost', 'Blaze', 'Vortex', 'Rogue', 'Titan', 'Apex'],
  cool: ['Solar', 'Velvet', 'Misty', 'Urban', 'Cobalt', 'Crisp', 'Cedar', 'Echo', 'Drift', 'Amber'],
  professional: ['hello', 'work', 'studio', 'by', 'the', 'hey', 'real', 'meet', 'its', 'hi']
};

const SUFFIXES: Record<UsernameStyle, string[]> = {
  gaming: ['Strike', 'Byte', 'Wolf', 'Knight', 'Spark', 'Pulse', 'Craft', 'Quest', 'Scout', 'Forge'],
  cool: ['Waves', 'Horizon', 'Vibe', 'Atlas', 'Cloud', 'Pine', 'Glow', 'Lane', 'Coast', 'Mint'],
  professional: ['dev', 'design', 'writes', 'lab', 'notes', 'ops', 'co', 'works', 'hq', 'digital']
};

export function generateUsernames(keyword: string, style: UsernameStyle, count = 10): string[] {
  const clean = keyword.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || 'user';
  const prefs = PREFIXES[style];
  const sufs = SUFFIXES[style];
  const out = new Set<string>();
  let attempts = 0;

  while (out.size < count && attempts < 100) {
    attempts += 1;
    const pre = prefs[randomIntBelow(prefs.length)];
    const suf = sufs[randomIntBelow(sufs.length)];
    const mode = randomIntBelow(3);
    if (style === 'professional') {
      out.add(mode === 0 ? `${clean}.${suf}` : mode === 1 ? `${pre}.${clean}` : `${clean}_${suf}`);
    } else {
      const cap = clean.charAt(0).toUpperCase() + clean.slice(1);
      const num = randomIntBelow(90) + 10;
      out.add(mode === 0 ? `${pre}${cap}` : mode === 1 ? `${cap}${suf}` : `${pre}${cap}${num}`);
    }
  }
  return Array.from(out);
}
