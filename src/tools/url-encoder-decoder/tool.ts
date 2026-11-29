export type UrlCodecResult =
  | { ok: true; output: string }
  | { ok: false; error: string };

export function encodeUrlText(input: string, mode: 'component' | 'full'): string {
  return mode === 'component' ? encodeURIComponent(input) : encodeURI(input);
}

export function decodeUrlText(input: string, mode: 'component' | 'full'): UrlCodecResult {
  try {
    const output = mode === 'component' ? decodeURIComponent(input) : decodeURI(input);
    return { ok: true, output };
  } catch {
    return { ok: false, error: 'Malformed percent-encoding (for example, an incomplete % sequence).' };
  }
}
