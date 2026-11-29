export type JsonCheckResult =
  | { ok: true; formatted: string; minified: string; parsed: unknown }
  | { ok: false; error: string; line: number | null };

function extractErrorLine(input: string, message: string): number | null {
  const lineMatch = /line\s+(\d+)/i.exec(message);
  if (lineMatch) return Number(lineMatch[1]);

  const posMatch = /position\s+(\d+)/i.exec(message);
  if (posMatch) {
    const pos = Number(posMatch[1]);
    return input.slice(0, pos).split('\n').length;
  }
  return null;
}

export function processJson(input: string, indent = 2): JsonCheckResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { ok: false, error: 'Paste JSON text to format or validate it.', line: null };
  }

  try {
    const parsed = JSON.parse(trimmed);
    return {
      ok: true,
      formatted: JSON.stringify(parsed, null, indent),
      minified: JSON.stringify(parsed),
      parsed
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Invalid JSON syntax.';
    const line = extractErrorLine(trimmed, msg);
    return {
      ok: false,
      error: line ? `Syntax error near line ${line}: ${msg}` : `Syntax error: ${msg}`,
      line
    };
  }
}
