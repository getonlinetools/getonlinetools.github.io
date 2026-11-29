export interface IngredientDef {
  id: string;
  label: string;
  gramsPerCup: number;
}

export const INGREDIENTS: IngredientDef[] = [
  { id: 'all-purpose-flour', label: 'All-purpose flour', gramsPerCup: 120 },
  { id: 'bread-flour', label: 'Bread flour', gramsPerCup: 127 },
  { id: 'granulated-sugar', label: 'Granulated white sugar', gramsPerCup: 200 },
  { id: 'brown-sugar', label: 'Brown sugar (packed)', gramsPerCup: 213 },
  { id: 'powdered-sugar', label: 'Powdered / icing sugar', gramsPerCup: 115 },
  { id: 'butter', label: 'Butter', gramsPerCup: 227 },
  { id: 'water-milk', label: 'Water / milk', gramsPerCup: 237 },
  { id: 'oats', label: 'Rolled oats', gramsPerCup: 90 },
  { id: 'cocoa', label: 'Cocoa powder', gramsPerCup: 85 },
  { id: 'honey', label: 'Honey / maple syrup', gramsPerCup: 340 }
];

export function cupsToGrams(cups: number, ingredientId: string): number | null {
  const ing = INGREDIENTS.find((i) => i.id === ingredientId);
  if (!ing || !Number.isFinite(cups) || cups < 0) return null;
  return Number((cups * ing.gramsPerCup).toFixed(1));
}

export function gramsToCups(grams: number, ingredientId: string): number | null {
  const ing = INGREDIENTS.find((i) => i.id === ingredientId);
  if (!ing || !Number.isFinite(grams) || grams < 0) return null;
  return Number((grams / ing.gramsPerCup).toFixed(2));
}
