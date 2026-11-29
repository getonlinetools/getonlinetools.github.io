const KM_PER_MILE = 1.609344;

export function milesToKm(miles: number): number {
  return Number((miles * KM_PER_MILE).toFixed(3));
}

export function kmToMiles(km: number): number {
  return Number((km / KM_PER_MILE).toFixed(3));
}

export const RACE_DISTANCES = [
  { label: '5K run', km: 5, miles: kmToMiles(5) },
  { label: '10K run', km: 10, miles: kmToMiles(10) },
  { label: '10 miles', km: milesToKm(10), miles: 10 },
  { label: 'Half marathon', km: 21.0975, miles: 13.109 },
  { label: 'Marathon', km: 42.195, miles: 26.219 }
];
