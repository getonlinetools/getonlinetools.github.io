import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const tools = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/tools.json'), 'utf8'));

const BANNED_WORDS = [
  'delve', 'tapestry', 'testament', 'vibrant', 'pivotal', 'crucial', 'intricate',
  'meticulous', 'bolster', 'garner', 'interplay', 'multifaceted', 'foster',
  'utilize', 'commence', 'facilitate', 'paramount', 'groundbreaking', 'cutting-edge',
  'game-changing', 'transformative', 'revolutionize', 'seamless', 'harnessing',
  'spearheading', 'showcasing', 'highlighting', 'emphasizing', 'enhancing',
  'unprecedented', 'remarkable', 'stunning', 'profound', 'synergy', 'pain points',
  'moving forward', 'rest assured', 'it goes without saying', 'let\'s dive in',
  'without further ado', 'in a nutshell', 'unlock the power', 'elevate your',
  'streamline your', 'supercharge your', 'bridge the gap', 'i hope this helps'
];

const errors = [];
const warnings = [];

// 1. Registry checks
const slugSet = new Set();
const titleSet = new Set();
const metaSet = new Set();

for (const tool of tools) {
  if (slugSet.has(tool.slug)) errors.push(`Duplicate slug in tools.json: ${tool.slug}`);
  slugSet.add(tool.slug);

  if (titleSet.has(tool.title)) errors.push(`Duplicate title in tools.json: ${tool.title}`);
  titleSet.add(tool.title);

  if (metaSet.has(tool.meta)) errors.push(`Duplicate meta in tools.json: ${tool.meta}`);
  metaSet.add(tool.meta);

  if (tool.url !== `https://getonlinetools.github.io/${tool.slug}/`) {
    errors.push(`Invalid URL for ${tool.slug}: ${tool.url}`);
  }
}

for (const tool of tools) {
  for (const rel of tool.related || []) {
    if (!slugSet.has(rel)) {
      errors.push(`Tool ${tool.slug} references unknown related slug: ${rel}`);
    }
  }
}

if (!fs.existsSync(distDir)) {
  errors.push('dist/ directory not found. Run `npm run build` first.');
  reportAndExit();
}

function collectHtmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectHtmlFiles(full));
    else if (entry.name.endsWith('.html') && !/^google[a-z0-9]+\.html$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const htmlFiles = collectHtmlFiles(distDir);
const builtRoutes = new Set();
const graph = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const route = rel === 'index.html'
    ? '/'
    : rel === '404.html'
      ? '/404.html'
      : `/${rel.replace(/\/index\.html$/, '')}/`;

  builtRoutes.add(route);
  const rawHtml = fs.readFileSync(file, 'utf8');
  const bytes = Buffer.byteLength(rawHtml, 'utf8');
  if (bytes > 61440) {
    errors.push(`${route}: HTML size ${bytes} bytes exceeds 60 KB budget (61440 bytes)`);
  }

  const doc = parse(rawHtml);
  const h1s = doc.querySelectorAll('h1');
  if (h1s.length !== 1) {
    errors.push(`${route}: expected 1 <h1>, found ${h1s.length}`);
  }

  const title = doc.querySelector('title')?.text?.trim() || '';
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
  const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href')?.trim() || '';
  if (!title) errors.push(`${route}: missing <title>`);
  if (!desc) errors.push(`${route}: missing meta description`);
  if (!canonical.endsWith('/') && route !== '/404.html') {
    errors.push(`${route}: canonical must end with trailing slash (${canonical})`);
  }

  // Pip count <= 2
  const pipCount = doc.querySelectorAll('img[src*="/mascot/pip-"]').length;
  if (pipCount > 2) {
    errors.push(`${route}: Pip appears ${pipCount} times (max 2 allowed)`);
  }

  // Banned words & em-dash check on main text
  const mainEl = doc.querySelector('main');
  const mainText = (mainEl ? mainEl.text : doc.text).replace(/\s+/g, ' ').trim();
  const lowerText = mainText.toLowerCase();
  for (const word of BANNED_WORDS) {
    const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (re.test(lowerText)) {
      errors.push(`${route}: banned word/phrase detected: "${word}"`);
    }
  }
  const emDashes = (mainText.match(/—/g) || []).length;
  const wordCount = mainText.split(/\s+/).filter(Boolean).length;
  const maxDashes = Math.max(1, Math.floor(wordCount / 500));
  if (emDashes > maxDashes && route !== '/') {
    warnings.push(`${route}: ${emDashes} em dashes in ${wordCount} words (target 0, max 1 per 500 words)`);
  }

  // Tool page specific checks
  const slug = route.replace(/^\/|\/$/g, '');
  const toolEntry = tools.find((t) => t.slug === slug);
  if (toolEntry) {
    const answerWords = (doc.querySelector('.answer-copy')?.text || '').trim().split(/\s+/).filter(Boolean).length;
    if (answerWords < 40 || answerWords > 60) {
      errors.push(`${route}: Answer block is ${answerWords} words (must be 40-60)`);
    }

    const ldScript = doc.querySelector('script[type="application/ld+json"]');
    if (!ldScript) {
      errors.push(`${route}: missing JSON-LD script`);
    } else {
      const ld = JSON.parse(ldScript.text);
      const types = new Set((ld['@graph'] || []).map((n) => n['@type']));
      for (const reqType of ['WebApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']) {
        if (!types.has(reqType)) errors.push(`${route}: JSON-LD missing @type ${reqType}`);
      }
      const faqNode = (ld['@graph'] || []).find((n) => n['@type'] === 'FAQPage');
      if (!faqNode || !Array.isArray(faqNode.mainEntity) || faqNode.mainEntity.length !== 5) {
        errors.push(`${route}: FAQPage must have exactly 5 questions`);
      }
    }
  }

  // Collect outgoing internal links for orphan check
  const links = new Set();
  for (const a of doc.querySelectorAll('a[href]')) {
    const href = (a.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (href.startsWith('/')) {
      links.add(href === '/' ? '/' : `${href.replace(/\/+$/, '')}/`);
    }
  }
  graph.set(route, links);
}

// BFS from '/' to check for orphans
const visited = new Set(['/']);
const queue = ['/'];
while (queue.length > 0) {
  const curr = queue.shift();
  const neighbors = graph.get(curr) || new Set();
  for (const next of neighbors) {
    if (builtRoutes.has(next) && !visited.has(next)) {
      visited.add(next);
      queue.push(next);
    }
  }
}

for (const route of builtRoutes) {
  if (route === '/404.html') continue;
  if (!visited.has(route)) {
    errors.push(`Orphan page unreachable from '/': ${route}`);
  }
}

reportAndExit();

function reportAndExit() {
  console.log(`Checked ${builtRoutes.size} built routes and ${tools.length} registry entries.`);
  if (warnings.length > 0) {
    console.log('\nWarnings:');
    for (const w of warnings) console.log(`  - ${w}`);
  }
  if (errors.length > 0) {
    console.error('\nGate FAILED:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('Gate PASSED: all checks green.');
}
