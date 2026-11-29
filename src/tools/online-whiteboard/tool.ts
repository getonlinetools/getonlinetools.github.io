export type DrawTool = 'pen' | 'eraser' | 'rect' | 'line';

export function clampBrushSize(size: number): number {
  if (!Number.isFinite(size)) return 4;
  return Math.max(1, Math.min(48, Math.round(size)));
}
