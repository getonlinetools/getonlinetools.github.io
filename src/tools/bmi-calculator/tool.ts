export type BmiBand = 'Underweight' | 'Healthy weight' | 'Overweight' | 'Obesity';

export type BmiResult =
  | { ok: true; bmi: number; band: BmiBand; healthyRangeKg: [number, number] }
  | { ok: false; error: string };

export function getWhoBand(bmi: number): BmiBand {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Healthy weight';
  if (bmi < 30) return 'Overweight';
  return 'Obesity';
}

export function calculateBmiMetric(weightKg: number, heightCm: number): BmiResult {
  if (!Number.isFinite(weightKg) || weightKg <= 0 || weightKg > 500) {
    return { ok: false, error: 'Enter a weight between 1 and 500 kg.' };
  }
  if (!Number.isFinite(heightCm) || heightCm < 50 || heightCm > 280) {
    return { ok: false, error: 'Enter a height between 50 and 280 cm.' };
  }

  const heightM = heightCm / 100;
  const rawBmi = weightKg / (heightM * heightM);
  const bmi = Math.round(rawBmi * 10) / 10;
  const minHealthy = Math.round(18.5 * heightM * heightM * 10) / 10;
  const maxHealthy = Math.round(24.9 * heightM * heightM * 10) / 10;

  return {
    ok: true,
    bmi,
    band: getWhoBand(bmi),
    healthyRangeKg: [minHealthy, maxHealthy]
  };
}

export function calculateBmiImperial(weightLbs: number, feet: number, inches: number): BmiResult {
  if (!Number.isFinite(weightLbs) || weightLbs <= 0 || weightLbs > 1100) {
    return { ok: false, error: 'Enter a weight between 1 and 1,100 lbs.' };
  }
  if (!Number.isFinite(feet) || !Number.isFinite(inches) || feet < 1 || inches < 0 || inches >= 12) {
    return { ok: false, error: 'Enter feet (1 or more) and inches (0 to 11.9).' };
  }

  const totalInches = feet * 12 + inches;
  const weightKg = weightLbs * 0.45359237;
  const heightCm = totalInches * 2.54;
  return calculateBmiMetric(weightKg, heightCm);
}
