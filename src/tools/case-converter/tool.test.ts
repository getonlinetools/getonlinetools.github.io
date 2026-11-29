import { describe, it, expect } from 'vitest';
import { convertCase } from './tool';

describe('case-converter logic', () => {
  it('converts uppercase and lowercase', () => {
    expect(convertCase('Hello World', 'upper')).toBe('HELLO WORLD');
    expect(convertCase('Hello World', 'lower')).toBe('hello world');
  });

  it('converts sentence case across multiple sentences', () => {
    expect(convertCase('HELLO WORLD. HOW ARE YOU? FINE!', 'sentence')).toBe(
      'Hello world. How are you? Fine!'
    );
  });

  it('converts title case while keeping minor middle words lowercase', () => {
    expect(convertCase('the lord of the rings', 'title')).toBe('The Lord of the Rings');
  });

  it('converts alternating case on letters only', () => {
    expect(convertCase('ab cd', 'alternating')).toBe('Ab Cd');
  });
});
