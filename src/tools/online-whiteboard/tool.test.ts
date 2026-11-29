import { describe, it, expect } from 'vitest';
import { clampBrushSize } from './tool';

describe('online-whiteboard logic', () => {
  it('clamps brush size within 1..48 px', () => {
    expect(clampBrushSize(0)).toBe(1);
    expect(clampBrushSize(100)).toBe(48);
    expect(clampBrushSize(6)).toBe(6);
  });
});
