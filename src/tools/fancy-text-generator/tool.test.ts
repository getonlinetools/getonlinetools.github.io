import { describe, it, expect } from 'vitest';
import { generateFancyStyles } from './tool';

describe('fancy-text-generator logic', () => {
  it('generates multiple Unicode styles preserving non-ASCII safety', () => {
    const styles = generateFancyStyles('Hello 123');
    expect(styles.length).toBeGreaterThanOrEqual(6);
    expect(styles.find((s) => s.id === 'bold')?.text).not.toBe('Hello 123');
    expect(styles.find((s) => s.id === 'small-caps')?.text).toContain('ʜᴇʟʟᴏ');
  });
});
