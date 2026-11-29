import { describe, it, expect } from 'vitest';
import { md5Bytes, digestBytes } from './tool';

describe('hash-generator logic', () => {
  it('computes RFC 1321 MD5 test vectors', () => {
    expect(md5Bytes(new TextEncoder().encode(''))).toBe('d41d8cd98f00b204e9800998ecf8427e');
    expect(md5Bytes(new TextEncoder().encode('abc'))).toBe('900150983cd24fb0d6963f7d28e17f72');
  });

  it('computes SHA-256 via SubtleCrypto', async () => {
    const hash = await digestBytes('SHA-256', new TextEncoder().encode('abc'));
    expect(hash).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});
