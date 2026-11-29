import { describe, it, expect } from 'vitest';
import { convertUnit } from './tool';

describe('unit-converter logic', () => {
  it('converts length accurately', () => {
    expect(convertUnit('length', 1, 'mi', 'km')).toBeCloseTo(1.609344, 6);
  });

  it('converts temperature including negative values', () => {
    expect(convertUnit('temperature', -40, 'c', 'f')).toBeCloseTo(-40, 6);
    expect(convertUnit('temperature', 0, 'c', 'k')).toBeCloseTo(273.15, 6);
  });

  it('distinguishes decimal MB from binary MiB', () => {
    const res = convertUnit('data', 1, 'gb', 'mb');
    expect(res).toBeCloseTo(1000, 6);
    const bin = convertUnit('data', 1, 'gib', 'mib');
    expect(bin).toBeCloseTo(1024, 6);
  });
});
