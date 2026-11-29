import { describe, it, expect } from 'vitest';
import { rollDice, flipCoins } from './tool';

describe('dice-roller logic', () => {
  it('rolls requested number of dice within [1, sides]', () => {
    const res = rollDice(20, 4);
    expect(res.rolls.length).toBe(4);
    expect(res.total).toBe(res.rolls.reduce((a, b) => a + b, 0));
    for (const r of res.rolls) {
      expect(r).toBeGreaterThanOrEqual(1);
      expect(r).toBeLessThanOrEqual(20);
    }
  });

  it('flips requested number of coins', () => {
    const flips = flipCoins(6);
    expect(flips.length).toBe(6);
    for (const f of flips) {
      expect(['Heads', 'Tails']).toContain(f);
    }
  });
});
