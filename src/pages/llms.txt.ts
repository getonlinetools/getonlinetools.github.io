import type { APIRoute } from 'astro';
import categories from '../data/categories.json';
import tools from '../data/tools.json';

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# QuickTools',
    '',
    '> Free browser-based online tools at https://getonlinetools.github.io/.',
    '> Every tool runs locally in the visitor\'s browser with no sign-up and no file uploads.',
    '> Flat tool URLs: https://getonlinetools.github.io/<tool-slug>/',
    '',
    '## Categories',
    ...categories.map((c) => `- [${c.name}](https://getonlinetools.github.io/${c.slug}/): ${c.shortDesc}`),
    '',
    '## Tools'
  ];

  for (const cat of categories) {
    lines.push('', `### ${cat.name}`);
    const catTools = tools.filter((t) => t.category === cat.slug);
    for (const t of catTools) {
      lines.push(`- [${t.name}](${t.url}): ${t.meta}`);
    }
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
