export type ActivityKey = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export const ACTIVITY_MULTIPLIERS: Record<ActivityKey, { label: string; factor: number }> = {
  sedentary: { label: 'Sedentary (desk job, little exercise)', factor: 1.2 },
  light: { label: 'Lightly active (light exercise 1–3 days/week)', factor: 1.375 },
  moderate: { label: 'Moderately active (moderate exercise 3–5 days/week)', factor: 1.55 },
  active: { label: 'Very active (hard exercise 6–7 days/week)', factor: 1.725 },
  very_active: { label: 'Extra active (physical job or twice-daily training)', factor: 1.9 }
};

export type CalorieResult =
  | {
      ok: true;
      bmr: number;
      maintenance: number;
      mildCut: number;
      cut: number;
      mildBulk: number;
    }
  | { ok: false; error: string };

export function calculateCalories(
  sex: 'male' | 'female',
  age: number,
  weightKg: number,
  heightCm: number,
  activity: ActivityKey
): CalorieResult {
  if (!Number.isFinite(age) || age < 15 || age > 100) {
    return { ok: false, error: 'Age must be between 15 and 100 years for Mifflin-St Jeor.' };
  }
  if (!Number.isFinite(weightKg) || weightKg < 25 || weightKg > 350) {
    return { ok: false, error: 'Weight must be between 25 and 350 kg.' };
  }
  if (!Number.isFinite(heightCm) || heightCm < 100 || heightCm > 250) {
    return { ok: false, error: 'Height must be between 100 and 250 cm.' };
  }

  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  const bmr = Math.round(sex === 'male' ? base + 5 : base - 161);
  const maintenance = Math.round(bmr * ACTIVITY_MULTIPLIERS[activity].factor);

  return {
    ok: true,
    bmr,
    maintenance,
    mildCut: Math.max(1200, maintenance - 250),
    cut: Math.max(1200, maintenance - 500),
    mildBulk: maintenance + 250
  };
}
