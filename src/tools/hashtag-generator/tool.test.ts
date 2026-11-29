import { describe, it, expect } from 'vitest';
import { generateHashtagSets } from './tool';

describe('hashtag-generator logic', () => {
  it('builds core, niche, and community hashtag sets', () => {
    const sets = generateHashtagSets('home baking');
    expect(sets.core).toContain('#homebaking');
    expect(sets.niche.length).toBe(5);
    expect(sets.community.length).toBe(5);
  });
});
