import { randomIntBelow } from '../password-generator/tool';

export const DICE_SIDES = [4, 6, 8, 10, 12, 20, 100] as const;

export function rollDice(sides: number, count: number): { rolls: number[]; total: number } {
  const safeSides = Math.max(2, Math.min(1000, Math.floor(sides || 6)));
  const safeCount = Math.max(1, Math.min(50, Math.floor(count || 1)));
  const rolls: number[] = [];
  let total = 0;
  for (let i = 0; i < safeCount; i++) {
    const r = randomIntBelow(safeSides) + 1;
    rolls.push(r);
    total += r;
  }
  return { rolls, total };
}

export function flipCoins(count: number): ('Heads' | 'Tails')[] {
  const safeCount = Math.max(1, Math.min(50, Math.floor(count || 1)));
  const out: ('Heads' | 'Tails')[] = [];
  for (let i = 0; i < safeCount; i++) {
    out.push(randomIntBelow(2) === 0 ? 'Heads' : 'Tails');
  }
  return out;
}
