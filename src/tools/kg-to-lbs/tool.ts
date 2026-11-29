const LBS_PER_KG = 2.20462262185;

export function kgToLbs(kg: number): number {
  return Number((kg * LBS_PER_KG).toFixed(2));
}

export function lbsToKg(lbs: number): number {
  return Number((lbs / LBS_PER_KG).toFixed(2));
}

export function lbsToStoneAndLbs(totalLbs: number): { stone: number; lbs: number } {
  const stone = Math.floor(totalLbs / 14);
  const lbs = Number((totalLbs - stone * 14).toFixed(1));
  return { stone, lbs };
}

export const GYM_WEIGHT_TABLE = [40, 50, 60, 70, 80, 90, 100, 110, 120].map((kg) => ({
  kg,
  lbs: kgToLbs(kg),
  st: lbsToStoneAndLbs(kgToLbs(kg))
}));
