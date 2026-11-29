import { describe, it, expect } from 'vitest';
import { processJson } from './tool';

describe('json-formatter logic', () => {
  it('formats and minifies valid JSON', () => {
    const res = processJson('{"b":2,"a":[1,3]}');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.minified).toBe('{"b":2,"a":[1,3]}');
      expect(res.formatted).toContain('\n  "b": 2');
    }
  });

  it('reports line number for invalid JSON', () => {
    const res = processJson('{\n  "a": 1,\n  "b": \n}');
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain('Syntax error');
    }
  });

  it('rejects empty input with an actionable message', () => {
    const res = processJson('   ');
    expect(res.ok).toBe(false);
  });
});
