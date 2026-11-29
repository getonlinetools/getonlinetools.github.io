import { describe, it, expect } from 'vitest';
import { findAndReplace } from './tool';

describe('find-and-replace logic', () => {
  it('replaces plain text case-insensitively and counts matches', () => {
    const res = findAndReplace('Cat and cat and catalog', 'cat', 'dog', {
      matchCase: false,
      wholeWord: true,
      useRegex: false
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.output).toBe('dog and dog and catalog');
      expect(res.count).toBe(2);
    }
  });

  it('handles invalid regex gracefully', () => {
    const res = findAndReplace('abc', '[unclosed', 'x', {
      matchCase: true,
      wholeWord: false,
      useRegex: true
    });
    expect(res.ok).toBe(false);
  });
});
