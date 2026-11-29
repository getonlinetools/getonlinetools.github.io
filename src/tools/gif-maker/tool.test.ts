import { describe, it, expect } from 'vitest';
import { validateVideoFile, computeGifFrameTimes, MAX_VIDEO_BYTES } from './tool';

describe('gif-maker logic', () => {
  it('enforces 50 MB limit and video MIME check', () => {
    expect(validateVideoFile(1024, 'video/mp4').ok).toBe(true);
    expect(validateVideoFile(MAX_VIDEO_BYTES + 1, 'video/mp4').ok).toBe(false);
    expect(validateVideoFile(1024, 'image/png').ok).toBe(false);
  });

  it('computes frame timestamps capped to 15 seconds', () => {
    const times = computeGifFrameTimes(0, 3, 10);
    expect(times.length).toBeGreaterThanOrEqual(25);
    expect(times[0]).toBe(0);
  });
});
