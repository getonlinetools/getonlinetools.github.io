export interface KeywordEntry {
  word: string;
  count: number;
  percent: number;
}

export interface WordCountResult {
  words: number;
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  topKeywords: KeywordEntry[];
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'you', 'your', 'they', 'their', 'will',
  'can', 'all', 'one', 'our', 'out', 'about', 'into', 'than', 'then', 'when'
]);

export function analyzeText(text: string): WordCountResult {
  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;

  const trimmed = text.trim();
  if (!trimmed) {
    return {
      words: 0,
      charactersWithSpaces,
      charactersWithoutSpaces,
      sentences: 0,
      paragraphs: 0,
      readingTimeMinutes: 0,
      speakingTimeMinutes: 0,
      topKeywords: []
    };
  }

  const wordTokens = trimmed.split(/\s+/).filter(Boolean);
  const words = wordTokens.length;

  const sentenceMatches = trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  const sentences = sentenceMatches ? sentenceMatches.filter((s) => s.trim().length > 0).length : 0;

  const paragraphs = trimmed
    .split(/\r?\n\s*\r?\n/)
    .filter((p) => p.trim().length > 0).length;

  const readingTimeMinutes = Math.max(1, Math.ceil(words / 225));
  const speakingTimeMinutes = Math.max(1, Math.ceil(words / 130));

  const freq = new Map<string, number>();
  for (const raw of wordTokens) {
    const clean = raw.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
    if (clean.length < 3 || STOP_WORDS.has(clean)) continue;
    freq.set(clean, (freq.get(clean) || 0) + 1);
  }

  const topKeywords: KeywordEntry[] = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([word, count]) => ({
      word,
      count,
      percent: Number(((count / words) * 100).toFixed(1))
    }));

  return {
    words,
    charactersWithSpaces,
    charactersWithoutSpaces,
    sentences,
    paragraphs,
    readingTimeMinutes,
    speakingTimeMinutes,
    topKeywords
  };
}
