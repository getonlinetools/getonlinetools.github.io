import { describe, it, expect } from 'vitest';
import { countSentences } from './tool';

describe('sentence-counter logic', () => {
  it('counts sentences, paragraphs, and average words per sentence', () => {
    const res = countSentences('One two three. Four five six!\n\nSeven eight?');
    expect(res.sentences).toBe(3);
    expect(res.paragraphs).toBe(2);
    expect(res.words).toBe(8);
    expect(res.avgWordsPerSentence).toBe(2.7);
  });
});
