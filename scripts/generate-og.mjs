import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const rootDir = process.cwd();
const tools = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/tools.json'), 'utf8'));
const ogDir = path.join(rootDir, 'public/og');
fs.mkdirSync(ogDir, { recursive: true });

const pipWorkingSvg = fs.readFileSync(path.join(rootDir, 'public/mascot/pip-working.svg'), 'utf8');
const faviconSvg = fs.readFileSync(path.join(rootDir, 'public/favicon.svg'), 'utf8');

const CAT_COLORS = {
  'text-tools': '#FFC93C',
  'file-tools': '#FF6B4A',
  'money-calculators': '#FFD9A0',
  'date-time-calculators': '#7BD3A8',
  'converters': '#6EC1E4',
  'generators': '#FFB3C7'
};

const CAT_LABELS = {
  'text-tools': 'Text Tools',
  'file-tools': 'Files & Images',
  'money-calculators': 'Money Calculators',
  'date-time-calculators': 'Health, Date & Time',
  'converters': 'Converters',
  'generators': 'Generators & Fun'
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

// Generate raster favicons (32x32 and 180x180)
await page.setViewportSize({ width: 32, height: 32 });
await page.setContent(`<html><body style="margin:0;background:transparent;">${faviconSvg}</body></html>`);
await page.screenshot({ path: path.join(rootDir, 'public/favicon-32.png'), omitBackground: true });

await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(`<html><body style="margin:0;background:#FFF6E9;display:grid;place-items:center;height:180px;">${faviconSvg.replace('width="32" height="32"', 'width="148" height="148"')}</body></html>`);
await page.screenshot({ path: path.join(rootDir, 'public/apple-touch-icon.png') });

// Generate 1200x630 OG PNG for every tool
await page.setViewportSize({ width: 1200, height: 630 });

for (const tool of tools) {
  const color = CAT_COLORS[tool.category] || '#FFC93C';
  const catLabel = CAT_LABELS[tool.category] || tool.category;
  const html = `<!doctype html>
  <html>
  <body style="margin:0;width:1200px;height:630px;background:#FFF6E9;font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:48px;">
    <div style="width:100%;height:100%;background:#FFFFFF;border:5px solid #171412;border-radius:28px;box-shadow:12px 12px 0 #171412;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;">
      <div style="height:26px;background:${color};border-bottom:5px solid #171412;"></div>
      <div style="padding:44px 56px;display:flex;align-items:center;justify-content:space-between;gap:40px;flex:1;">
        <div style="flex:1;">
          <div style="display:inline-block;padding:8px 18px;border:3px solid #171412;border-radius:999px;background:${color};font-weight:800;font-size:22px;margin-bottom:24px;">${esc(catLabel)}</div>
          <h1 style="margin:0 0 18px;font-size:60px;line-height:1.1;color:#171412;font-weight:900;">${esc(tool.name)}</h1>
          <p style="margin:0;font-size:28px;line-height:1.4;color:#5C554D;font-weight:500;">${esc(tool.meta)}</p>
        </div>
        <div style="width:200px;flex-shrink:0;display:flex;justify-content:center;">
          ${pipWorkingSvg.replace('width="96" height="96"', 'width="180" height="180"')}
        </div>
      </div>
      <div style="padding:20px 56px;border-top:4px solid #171412;background:#FFF6E9;display:flex;justify-content:space-between;font-size:24px;font-weight:800;color:#171412;">
        <span>getonlinetools.github.io</span>
        <span>Free · No Sign-Up · Runs in Browser</span>
      </div>
    </div>
  </body>
  </html>`;

  await page.setContent(html);
  await page.screenshot({ path: path.join(ogDir, `${tool.slug}.png`) });
}

await browser.close();
console.log(`Generated ${tools.length} OG images in public/og/ + raster favicons.`);
