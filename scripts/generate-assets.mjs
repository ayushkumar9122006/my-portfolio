// Regenerates public/og.png and public/apple-touch-icon.png.
// Needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`
// (not a project dependency, so normal installs and Vercel builds stay small).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const font = readFileSync('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wdth-normal.woff2').toString('base64');
const face = `@font-face{font-family:B;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800;font-stretch:75% 100%}`;

const og = `<style>${face}body{margin:0;width:1200px;height:630px;background:radial-gradient(120% 90% at 85% 10%,#171d4a,#050505 62%);color:#f1eff8;font-family:B;font-stretch:82%;padding:72px;box-sizing:border-box;position:relative}
h1{font-size:104px;line-height:.93;margin:40px 0 0;font-weight:780}h1 span{color:#9b7bff}p{margin:0;font-size:30px;letter-spacing:.3em;color:#35e0ff}small{position:absolute;left:72px;bottom:56px;font-size:28px;color:#9c9aae}
svg{position:absolute;right:50px;top:150px;opacity:.75}</style>
<p>AYUSH KUMAR</p><h1>BUILDING<br>INTELLIGENCE.<br><span>ENGINEERING</span><br>IMPACT.</h1><small>Aspiring AI Engineer · Software Developer · IIT Patna</small>
<svg width="330" height="330" fill="none" stroke="#9b7bff"><path d="M40 90L150 30L280 80L250 200L120 170L40 90M150 30L120 170L60 280L200 300L250 200L280 80M120 170L200 300"/>${[[40, 90], [150, 30], [280, 80], [250, 200], [120, 170], [60, 280], [200, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#35e0ff" stroke="none"/>`).join('')}</svg>`;

const icon = `<body style="margin:0">${readFileSync('public/favicon.svg', 'utf8').replace('<svg ', '<svg width="180" height="180" ').replace('rx="14"', 'rx="0"')}</body>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
await browser.close();
console.log('assets written');
