import { describe, it, expect } from 'vitest';
import { celsiusToFahrenheit, fahrenheitToCelsius } from './tool';

describe('celsius-to-fahrenheit logic', () => {
  it('converts freezing, boiling, and -40 crossover', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(celsiusToFahrenheit(-40)).toBe(-40);
    expect(fahrenheitToCelsius(98.6)).toBe(37);
  });
});
