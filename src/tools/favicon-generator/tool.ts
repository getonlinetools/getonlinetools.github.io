export const FAVICON_SIZES = [16, 32, 48, 180, 192, 512];

export function buildFaviconHtmlSnippet(): string {
  return [
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">'
  ].join('\n');
}
