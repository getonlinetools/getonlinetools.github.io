import { describe, it, expect } from 'vitest';
import { calculateTypingMetrics } from './tool';

describe('typing-speed-test logic', () => {
  it('computes WPM and accuracy from typed characters and elapsed seconds', () => {
    const res = calculateTypingMetrics('hello world', 'hello worlx', 12);
    expect(res.correctChars).toBe(10);
    expect(res.incorrectChars).toBe(1);
    expect(res.accuracyPercent).toBe(91);
    expect(res.wpm).toBe(10);
  });
});
