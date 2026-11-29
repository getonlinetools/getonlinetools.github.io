export function generateUuidList(count: number, uppercase = false): string[] {
  const safeCount = Math.max(1, Math.min(500, Math.floor(count || 1)));
  const out: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    const id = crypto.randomUUID();
    out.push(uppercase ? id.toUpperCase() : id);
  }
  return out;
}
