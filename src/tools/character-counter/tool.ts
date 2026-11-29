export interface CharPreset {
  id: string;
  label: string;
  limit: number;
  remaining: number;
  over: boolean;
}

export interface CharCountResult {
  withSpaces: number;
  withoutSpaces: number;
  words: number;
  lines: number;
  presets: CharPreset[];
}

const PRESET_DEFS = [
  { id: 'meta-title', label: 'Meta title', limit: 60 },
  { id: 'meta-desc', label: 'Meta description', limit: 160 },
  { id: 'x-post', label: 'X / Twitter post', limit: 280 },
  { id: 'ig-caption', label: 'Instagram caption', limit: 2200 }
];

export function countCharacters(text: string): CharCountResult {
  const withSpaces = text.length;
  const withoutSpaces = text.replace(/\s/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const lines = text ? text.split(/\r\n|\r|\n/).length : 0;

  const presets: CharPreset[] = PRESET_DEFS.map((p) => ({
    ...p,
    remaining: p.limit - withSpaces,
    over: withSpaces > p.limit
  }));

  return { withSpaces, withoutSpaces, words, lines, presets };
}
