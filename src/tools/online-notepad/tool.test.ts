import { describe, it, expect } from 'vitest';
import { countNoteStats, sanitizeNoteTitle, buildNoteHtml } from './tool';

describe('online-notepad logic', () => {
  it('counts words, characters, and lines for empty text', () => {
    expect(countNoteStats('')).toEqual({ words: 0, characters: 0, lines: 0 });
  });

  it('counts multi-line notes accurately', () => {
    expect(countNoteStats('Line one\nLine two here')).toEqual({
      words: 5,
      characters: 22,
      lines: 2
    });
  });

  it('sanitizes filenames and falls back when blank', () => {
    expect(sanitizeNoteTitle('  ')).toBe('untitled-note');
    expect(sanitizeNoteTitle('Meeting: Q1/2026?')).toBe('Meeting- Q1-2026-');
  });

  it('escapes HTML entities in exported HTML', () => {
    const html = buildNoteHtml('<Script>', 'a < b & c > d');
    expect(html).toContain('&lt;Script&gt;');
    expect(html).toContain('a &lt; b &amp; c &gt; d');
  });
});
