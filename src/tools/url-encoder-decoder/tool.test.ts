import { describe, it, expect } from 'vitest';
import { encodeUrlText, decodeUrlText } from './tool';

describe('url-encoder-decoder logic', () => {
  it('distinguishes component vs full-URL encoding', () => {
    expect(encodeUrlText('https://example.com/?q=hello world', 'full')).toBe(
      'https://example.com/?q=hello%20world'
    );
    expect(encodeUrlText('hello & world', 'component')).toBe('hello%20%26%20world');
  });

  it('flags malformed percent-encoding', () => {
    expect(decodeUrlText('%E0%A4%A', 'component').ok).toBe(false);
  });
});
