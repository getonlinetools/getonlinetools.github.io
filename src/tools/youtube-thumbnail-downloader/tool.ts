export interface ThumbnailVariant {
  key: string;
  label: string;
  dimensions: string;
  url: string;
}

export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live');
      if (idx !== -1 && parts[idx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[idx + 1])) {
        return parts[idx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getThumbnailUrls(videoId: string): ThumbnailVariant[] {
  return [
    {
      key: 'maxresdefault',
      label: 'Full HD (Max resolution)',
      dimensions: '1280 × 720',
      url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
    },
    {
      key: 'sddefault',
      label: 'SD (Standard)',
      dimensions: '640 × 480',
      url: `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`
    },
    {
      key: 'hqdefault',
      label: 'HQ (High quality)',
      dimensions: '480 × 360',
      url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    },
    {
      key: 'mqdefault',
      label: 'MQ (Medium)',
      dimensions: '320 × 180',
      url: `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`
    }
  ];
}
