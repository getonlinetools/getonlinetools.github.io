export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

export function validateVideoFile(sizeBytes: number, mimeType: string): { ok: true } | { ok: false; error: string } {
  if (sizeBytes > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: 'Video exceeds the 50 MB browser limit. Trim a shorter clip first so your browser tab stays responsive.'
    };
  }
  if (mimeType && !mimeType.startsWith('video/')) {
    return { ok: false, error: 'Select a valid video file (MP4, WebM or MOV).' };
  }
  return { ok: true };
}

export function computeGifFrameTimes(startSec: number, endSec: number, fps: number): number[] {
  const s = Math.max(0, startSec);
  const e = Math.max(s + 0.2, Math.min(s + 15, endSec));
  const safeFps = Math.max(2, Math.min(15, Math.round(fps || 8)));
  const step = 1 / safeFps;
  const times: number[] = [];
  for (let t = s; t <= e; t += step) {
    times.push(Number(t.toFixed(3)));
  }
  return times;
}
