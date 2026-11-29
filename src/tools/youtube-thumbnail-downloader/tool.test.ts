import { describe, it, expect } from 'vitest';
import { extractYouTubeVideoId, getThumbnailUrls } from './tool';

describe('youtube-thumbnail-downloader logic', () => {
  it('extracts 11-char ID from watch, youtu.be, and shorts URLs', () => {
    expect(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?t=10')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeVideoId('https://youtube.com/shorts/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(extractYouTubeVideoId('dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
  });

  it('returns null for invalid URLs', () => {
    expect(extractYouTubeVideoId('https://example.com/video')).toBeNull();
  });

  it('builds YouTube CDN URLs for all variants', () => {
    const urls = getThumbnailUrls('dQw4w9WgXcQ');
    expect(urls.length).toBe(4);
    expect(urls[0].url).toContain('maxresdefault.jpg');
  });
});
