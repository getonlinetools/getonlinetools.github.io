import { describe, it, expect } from 'vitest';
import { analyzeText } from './tool';

describe('word-counter logic', () => {
  it('returns zeros for whitespace-only input', () => {
    const res = analyzeText('   \n\t  ');
    expect(res.words).toBe(0);
    expect(res.sentences).toBe(0);
    expect(res.paragraphs).toBe(0);
    expect(res.charactersWithSpaces).toBe(7);
    expect(res.charactersWithoutSpaces).toBe(0);
  });

  it('counts words, sentences, and paragraphs accurately', () => {
    const sample = 'First sentence here. Second sentence!\n\nNew paragraph starts now?';
    const res = analyzeText(sample);
    expect(res.words).toBe(9);
    expect(res.sentences).toBe(3);
    expect(res.paragraphs).toBe(2);
  });

  it('computes top keywords excluding stop words', () => {
    const res = analyzeText('Budget planning helps budget teams track the budget.');
    expect(res.topKeywords[0].word).toBe('budget');
    expect(res.topKeywords[0].count).toBe(3);
  });
});
