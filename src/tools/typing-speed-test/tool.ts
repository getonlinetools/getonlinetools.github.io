export const TYPING_PASSAGES = [
  'Good tools stay out of your way and give you the answer on the first screen without asking for an email address or a password.',
  'When you measure typing speed, accuracy matters more than raw bursts because fixing two backspaced words costs more time than slowing down slightly.',
  'Browser software can format data, count words, convert units and build charts in memory on your own laptop without sending a single byte over the network.'
];

export interface TypingMetrics {
  wpm: number;
  accuracyPercent: number;
  correctChars: number;
  incorrectChars: number;
}

export function calculateTypingMetrics(
  target: string,
  typed: string,
  elapsedSeconds: number
): TypingMetrics {
  let correctChars = 0;
  let incorrectChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctChars += 1;
    else incorrectChars += 1;
  }

  const minutes = Math.max(elapsedSeconds, 1) / 60;
  const wpm = Math.max(0, Math.round(correctChars / 5 / minutes));
  const accuracyPercent = typed.length === 0 ? 100 : Math.round((correctChars / typed.length) * 100);
  return { wpm, accuracyPercent, correctChars, incorrectChars };
}
