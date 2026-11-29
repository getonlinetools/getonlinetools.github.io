export type FindReplaceResult =
  | { ok: true; output: string; count: number }
  | { ok: false; error: string };

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function findAndReplace(
  text: string,
  find: string,
  replaceWith: string,
  options: { matchCase: boolean; wholeWord: boolean; useRegex: boolean }
): FindReplaceResult {
  if (!find) {
    return { ok: true, output: text, count: 0 };
  }

  let patternSource = options.useRegex ? find : escapeRegExp(find);
  if (options.wholeWord && !options.useRegex) {
    patternSource = `\\b${patternSource}\\b`;
  }

  let regex: RegExp;
  try {
    regex = new RegExp(patternSource, options.matchCase ? 'g' : 'gi');
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Invalid regular expression.';
    return { ok: false, error: `Invalid regex pattern: ${msg}` };
  }

  let count = 0;
  const output = text.replace(regex, (...args) => {
    count += 1;
    if (options.useRegex) {
      const fullMatch = args[0] as string;
      const groups = args.slice(1, -2) as string[];
      return replaceWith.replace(/\$\$|\$&|\$(\d+)/g, (token, num) => {
        if (token === '$$') return '$';
        if (token === '$&') return fullMatch;
        const idx = Number(num) - 1;
        return groups[idx] ?? '';
      });
    }
    return replaceWith;
  });

  return { ok: true, output, count };
}
