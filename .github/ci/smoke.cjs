// Loads the main pages at iPhone width and fails on JS errors, console errors,
// or any file from this site that fails to load. Needs `playwright` (chromium).
//   node .github/ci/smoke.cjs   (from the repo root)
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = process.cwd();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.webmanifest': 'application/manifest+json' };
const PAGES = ['/', '/commute/', '/commute/privacy.html', '/florabella/', '/florabella/v2/', '/iloveboston/'];

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
(async () => {
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
let failed = 0;
for (const url of PAGES) {
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('JS error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
  page.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 400) errs.push(`${r.status()} ${r.url().replace(base, '')}`); });
  await page.goto(base + url, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const text = await page.evaluate(() => (document.body.innerText || '').trim().length);
  const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  if (!text) errs.push('page is blank');
  if (wide) errs.push('sideways scroll at 390px wide');
  console.log(`${errs.length ? 'FAIL' : 'ok  '} ${url} (${text} chars)`);
  errs.forEach((e) => console.log('     ' + e));
  if (errs.length) failed++;
  await page.close();
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
})();
