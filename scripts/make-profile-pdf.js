// Regenerates public/spandan-parakh-founder-profile.pdf from the /founder page.
// Usage: npm run build && node scripts/make-profile-pdf.js && npm run build
// Needs: playwright (any version) and a Chromium. Set CHROMIUM_PATH if needed.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const out = path.join(__dirname, '..', 'out');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain' };

const server = http.createServer((req, res) => {
  let p = path.join(out, decodeURIComponent(req.url.split('?')[0]));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(4174, async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const page = await browser.newPage();
  await page.goto('http://localhost:4174/founder/', { waitUntil: 'load' });
  await page.pdf({
    path: path.join(__dirname, '..', 'public', 'spandan-parakh-founder-profile.pdf'),
    format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' },
  });
  await browser.close();
  server.close();
});
