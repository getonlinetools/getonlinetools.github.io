import { describe, it, expect } from 'vitest';
import { countCharacters } from './tool';

describe('character-counter logic', () => {
  it('handles empty text', () => {
    const res = countCharacters('');
    expect(res.withSpaces).toBe(0);
    expect(res.withoutSpaces).toBe(0);
    expect(res.words).toBe(0);
    expect(res.lines).toBe(0);
  });

  it('tracks platform presets and overflow', () => {
    const text = 'a'.repeat(65);
    const res = countCharacters(text);
    const metaTitle = res.presets.find((p) => p.id === 'meta-title');
    const xPost = res.presets.find((p) => p.id === 'x-post');
    expect(metaTitle?.over).toBe(true);
    expect(metaTitle?.remaining).toBe(-5);
    expect(xPost?.over).toBe(false);
    expect(xPost?.remaining).toBe(215);
  });
});
