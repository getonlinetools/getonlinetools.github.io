import { describe, it, expect } from 'vitest';
import { encodeBase64Utf8, decodeBase64Utf8 } from './tool';

describe('base64-encoder-decoder logic', () => {
  it('encodes and decodes UTF-8 strings including non-ASCII', () => {
    const encoded = encodeBase64Utf8('Hello QuickTools ✓');
    const decoded = decodeBase64Utf8(encoded);
    expect(decoded).toEqual({ ok: true, output: 'Hello QuickTools ✓' });
  });

  it('supports URL-safe Base64 without padding', () => {
    const urlSafe = encodeBase64Utf8('a?b>c/d', true);
    expect(urlSafe).not.toContain('+');
    expect(urlSafe).not.toContain('/');
    expect(urlSafe).not.toContain('=');
    expect(decodeBase64Utf8(urlSafe)).toEqual({ ok: true, output: 'a?b>c/d' });
  });
});
