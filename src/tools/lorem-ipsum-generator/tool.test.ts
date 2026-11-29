import { describe, it, expect } from 'vitest';
import { generateLoremIpsum } from './tool';

describe('lorem-ipsum-generator logic', () => {
  it('generates exact word count', () => {
    const res = generateLoremIpsum('words', 15);
    expect(res.split(' ').length).toBe(15);
  });

  it('generates requested number of paragraphs', () => {
    const res = generateLoremIpsum('paragraphs', 3);
    expect(res.split('\n\n').length).toBe(3);
  });
});
