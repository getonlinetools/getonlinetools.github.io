export type UnitCategory =
  | 'length'
  | 'weight'
  | 'temperature'
  | 'volume'
  | 'area'
  | 'speed'
  | 'data';

export interface UnitDef {
  id: string;
  label: string;
  toBase: number;
}

export const UNIT_CATEGORIES: Record<UnitCategory, { label: string; units: UnitDef[] }> = {
  length: {
    label: 'Length',
    units: [
      { id: 'm', label: 'Metre (m)', toBase: 1 },
      { id: 'km', label: 'Kilometre (km)', toBase: 1000 },
      { id: 'cm', label: 'Centimetre (cm)', toBase: 0.01 },
      { id: 'mm', label: 'Millimetre (mm)', toBase: 0.001 },
      { id: 'mi', label: 'Mile (mi)', toBase: 1609.344 },
      { id: 'yd', label: 'Yard (yd)', toBase: 0.9144 },
      { id: 'ft', label: 'Foot (ft)', toBase: 0.3048 },
      { id: 'in', label: 'Inch (in)', toBase: 0.0254 }
    ]
  },
  weight: {
    label: 'Weight',
    units: [
      { id: 'kg', label: 'Kilogram (kg)', toBase: 1 },
      { id: 'g', label: 'Gram (g)', toBase: 0.001 },
      { id: 'mg', label: 'Milligram (mg)', toBase: 0.000001 },
      { id: 'lb', label: 'Pound (lb)', toBase: 0.45359237 },
      { id: 'oz', label: 'Ounce (oz)', toBase: 0.028349523125 },
      { id: 'st', label: 'Stone (st)', toBase: 6.35029318 }
    ]
  },
  temperature: {
    label: 'Temperature',
    units: [
      { id: 'c', label: 'Celsius (°C)', toBase: 1 },
      { id: 'f', label: 'Fahrenheit (°F)', toBase: 1 },
      { id: 'k', label: 'Kelvin (K)', toBase: 1 }
    ]
  },
  volume: {
    label: 'Volume',
    units: [
      { id: 'l', label: 'Litre (L)', toBase: 1 },
      { id: 'ml', label: 'Millilitre (mL)', toBase: 0.001 },
      { id: 'gal_us', label: 'US Gallon (gal)', toBase: 3.785411784 },
      { id: 'cup_us', label: 'US Cup (cup)', toBase: 0.2365882365 },
      { id: 'floz_us', label: 'US Fluid Ounce (fl oz)', toBase: 0.0295735295625 }
    ]
  },
  area: {
    label: 'Area',
    units: [
      { id: 'sqm', label: 'Square Metre (m²)', toBase: 1 },
      { id: 'sqkm', label: 'Square Kilometre (km²)', toBase: 1000000 },
      { id: 'sqft', label: 'Square Foot (ft²)', toBase: 0.09290304 },
      { id: 'acre', label: 'Acre', toBase: 4046.8564224 },
      { id: 'ha', label: 'Hectare (ha)', toBase: 10000 }
    ]
  },
  speed: {
    label: 'Speed',
    units: [
      { id: 'mps', label: 'Metres / sec (m/s)', toBase: 1 },
      { id: 'kmh', label: 'Kilometres / hr (km/h)', toBase: 1 / 3.6 },
      { id: 'mph', label: 'Miles / hr (mph)', toBase: 0.44704 },
      { id: 'kn', label: 'Knot (kn)', toBase: 0.5144444444 }
    ]
  },
  data: {
    label: 'Data',
    units: [
      { id: 'b', label: 'Byte (B)', toBase: 1 },
      { id: 'kb', label: 'Kilobyte (KB, 1000)', toBase: 1000 },
      { id: 'mb', label: 'Megabyte (MB, 1000²)', toBase: 1000000 },
      { id: 'gb', label: 'Gigabyte (GB, 1000³)', toBase: 1000000000 },
      { id: 'kib', label: 'Kibibyte (KiB, 1024)', toBase: 1024 },
      { id: 'mib', label: 'Mebibyte (MiB, 1024²)', toBase: 1048576 },
      { id: 'gib', label: 'Gibibyte (GiB, 1024³)', toBase: 1073741824 }
    ]
  }
};

export function convertUnit(
  category: UnitCategory,
  value: number,
  fromId: string,
  toId: string
): number | null {
  if (!Number.isFinite(value)) return null;

  if (category === 'temperature') {
    let celsius: number;
    if (fromId === 'c') celsius = value;
    else if (fromId === 'f') celsius = ((value - 32) * 5) / 9;
    else if (fromId === 'k') celsius = value - 273.15;
    else return null;

    if (toId === 'c') return celsius;
    if (toId === 'f') return (celsius * 9) / 5 + 32;
    if (toId === 'k') return celsius + 273.15;
    return null;
  }

  const units = UNIT_CATEGORIES[category].units;
  const fromUnit = units.find((u) => u.id === fromId);
  const toUnit = units.find((u) => u.id === toId);
  if (!fromUnit || !toUnit) return null;

  const baseValue = value * fromUnit.toBase;
  return baseValue / toUnit.toBase;
}

export function formatConverted(value: number): string {
  if (Math.abs(value) === 0) return '0';
  if (Math.abs(value) >= 1e9 || (Math.abs(value) > 0 && Math.abs(value) < 1e-6)) {
    return value.toExponential(6);
  }
  return Number(value.toPrecision(8)).toString();
}
