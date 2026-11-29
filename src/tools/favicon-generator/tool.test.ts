import { describe, it, expect } from 'vitest';
import { buildFaviconHtmlSnippet, FAVICON_SIZES } from './tool';

describe('favicon-generator logic', () => {
  it('includes standard web and apple touch icon sizes', () => {
    expect(FAVICON_SIZES).toContain(16);
    expect(FAVICON_SIZES).toContain(32);
    expect(FAVICON_SIZES).toContain(180);
    expect(buildFaviconHtmlSnippet()).toContain('apple-touch-icon.png');
  });
});
