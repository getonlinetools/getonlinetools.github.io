import { describe, it, expect } from 'vitest';
import { fromText, fromBinary, fromHex } from './tool';

describe('binary-converter logic', () => {
  it('converts text to binary and hex and back', () => {
    const res = fromText('Hi');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.binary).toBe('01001000 01101001');
      expect(res.hex).toBe('48 69');
      expect(fromBinary(res.binary)).toEqual(res);
      expect(fromHex(res.hex)).toEqual(res);
    }
  });
});
