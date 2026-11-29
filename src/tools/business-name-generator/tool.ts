import { randomIntBelow } from '../password-generator/tool';

export type IndustryType = 'tech' | 'food' | 'retail' | 'consulting';

const MODIFIERS: Record<IndustryType, string[]> = {
  tech: ['Labs', 'Systems', 'Stack', 'Cloud', 'Logic', 'Works', 'Forge', 'Grid', 'Core', 'Studio'],
  food: ['Kitchen', 'Table', 'Roast', 'Pantry', 'Bakery', 'Harvest', 'Bistro', 'Corner', 'Kettle', 'Plate'],
  retail: ['Goods', 'Market', 'Supply', 'Co.', 'Shop', 'Depot', 'Craft', 'House', 'Store', 'Trade'],
  consulting: ['Partners', 'Advisory', 'Group', 'Associates', 'Strategies', 'Collective', 'Solutions', 'Works', 'Guild', 'Firm']
};

const ADJECTIVES = ['North', 'Bright', 'Clear', 'Steady', 'Oak', 'Harbor', 'Simple', 'True', 'Copper', 'First'];

export function generateBusinessNames(keyword: string, industry: IndustryType, count = 12): string[] {
  const raw = keyword.trim().replace(/[^a-zA-Z0-9 ]/g, '');
  const base = raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : 'Harbor';
  const mods = MODIFIERS[industry];
  const out = new Set<string>();
  let attempts = 0;

  while (out.size < count && attempts < 120) {
    attempts += 1;
    const mod = mods[randomIntBelow(mods.length)];
    const adj = ADJECTIVES[randomIntBelow(ADJECTIVES.length)];
    const pattern = randomIntBelow(3);
    if (pattern === 0) out.add(`${base} ${mod}`);
    else if (pattern === 1) out.add(`${adj} ${base} ${mod}`);
    else out.add(`${base}${mod.replace(/\s+/g, '')}`);
  }
  return Array.from(out);
}
