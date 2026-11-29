export function normalizeRotation(currentDeg: number, deltaDeg: number): number {
  return (((currentDeg + deltaDeg) % 360) + 360) % 360;
}
