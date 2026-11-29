export function celsiusToFahrenheit(c: number): number {
  return Number(((c * 9) / 5 + 32).toFixed(2));
}

export function fahrenheitToCelsius(f: number): number {
  return Number((((f - 32) * 5) / 9).toFixed(2));
}

export const COMMON_TEMPS = [
  { label: 'Freezing water', c: 0, f: 32 },
  { label: 'Cool room', c: 15, f: 59 },
  { label: 'Room temperature', c: 20, f: 68 },
  { label: 'Warm summer day', c: 30, f: 86 },
  { label: 'Normal body temp', c: 37, f: 98.6 },
  { label: 'Fever threshold', c: 38, f: 100.4 },
  { label: 'Simmering / baking low', c: 150, f: 302 },
  { label: 'Moderate oven', c: 180, f: 356 },
  { label: 'Hot oven', c: 220, f: 428 },
  { label: 'Boiling water', c: 100, f: 212 }
];
