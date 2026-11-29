export interface SentenceStats {
  sentences: number;
  paragraphs: number;
  words: number;
  characters: number;
  avgWordsPerSentence: number;
}

export function countSentences(text: string): SentenceStats {
  const characters = text.length;
  const trimmed = text.trim();
  if (!trimmed) {
    return { sentences: 0, paragraphs: 0, words: 0, characters, avgWordsPerSentence: 0 };
  }

  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const matches = trimmed.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  const sentences = matches ? matches.filter((s) => s.trim().length > 0).length : 0;
  const paragraphs = trimmed.split(/\r?\n\s*\r?\n/).filter((p) => p.trim().length > 0).length;
  const avgWordsPerSentence = sentences > 0 ? Number((words / sentences).toFixed(1)) : 0;

  return { sentences, paragraphs, words, characters, avgWordsPerSentence };
}
