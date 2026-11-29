export function generateHashtagSets(topic: string): {
  core: string[];
  niche: string[];
  community: string[];
} {
  const words = topic
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return { core: [], niche: [], community: [] };
  }

  const joined = words.join('');
  const camel = words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');

  return {
    core: [`#${joined}`, `#${words[0]}`, `#${camel}`, `#${joined}Tips`, `#${joined}Guide`],
    niche: [`#${joined}Daily`, `#${joined}Life`, `#${joined}Ideas`, `#${joined}2026`, `#learn${camel}`],
    community: [`#${joined}Community`, `#${joined}Lovers`, `#${joined}Creators`, `#${joined}Hub`, `#${joined}Notes`]
  };
}
