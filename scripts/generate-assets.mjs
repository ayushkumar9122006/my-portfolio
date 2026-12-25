// Regenerates public/og.png, public/apple-touch-icon.png and public/resume.pdf.
// Needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`
// (not a project dependency, so normal installs and Vercel builds stay small).
// Pass --skip-resume once you have replaced resume.pdf with your own file.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const font = readFileSync('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wdth-normal.woff2').toString('base64');
const face = `@font-face{font-family:B;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800;font-stretch:75% 100%}`;

const og = `<style>${face}body{margin:0;width:1200px;height:630px;background:radial-gradient(120% 90% at 85% 10%,#171d4a,#050505 62%);color:#f1eff8;font-family:B;font-stretch:82%;padding:72px;box-sizing:border-box;position:relative}
h1{font-size:104px;line-height:.93;margin:40px 0 0;font-weight:780}h1 span{color:#9b7bff}p{margin:0;font-size:30px;letter-spacing:.3em;color:#35e0ff}small{position:absolute;left:72px;bottom:56px;font-size:28px;color:#9c9aae}
svg{position:absolute;right:50px;top:150px;opacity:.75}</style>
<p>AYUSH KUMAR</p><h1>BUILDING<br>INTELLIGENCE.<br><span>ENGINEERING</span><br>IMPACT.</h1><small>AI Engineer · Software Developer · IIT Patna</small>
<svg width="330" height="330" fill="none" stroke="#9b7bff"><path d="M40 90L150 30L280 80L250 200L120 170L40 90M150 30L120 170L60 280L200 300L250 200L280 80M120 170L200 300"/>${[[40, 90], [150, 30], [280, 80], [250, 200], [120, 170], [60, 280], [200, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#35e0ff" stroke="none"/>`).join('')}</svg>`;

const icon = `<body style="margin:0">${readFileSync('public/favicon.svg', 'utf8').replace('<svg ', '<svg width="180" height="180" ').replace('rx="14"', 'rx="0"')}</body>`;

const resume = `<style>@page{size:A4;margin:14mm 16mm}body{font:10pt/1.45 Helvetica,Arial,sans-serif;color:#111;margin:0}h1{font-size:22pt;margin:0}h2{font-size:10pt;letter-spacing:.12em;text-transform:uppercase;border-bottom:1px solid #999;padding-bottom:2px;margin:14px 0 6px}
p{margin:2px 0}ul{margin:2px 0 6px;padding-left:16px}.row{display:flex;justify-content:space-between;gap:12px}a{color:#2b2bb5;text-decoration:none}</style>
<h1>Ayush Kumar</h1><p>AI Engineer | Software Developer | Full-Stack Developer</p>
<p><a href="https://github.com/ayushkumar9122006">github.com/ayushkumar9122006</a> · <a href="https://www.linkedin.com/in/ayush-kumar-bb342327b">linkedin.com/in/ayush-kumar-bb342327b</a></p>
<h2>Education</h2><div class="row"><b>Indian Institute of Technology Patna — B.Tech, Mechanical Engineering</b><span>2024 – 2028</span></div><p>CPI: 8.19</p><p><b>Nalanda Collegiate +2 School, Biharsharif</b> — Class 12, BSEB: 79%</p><p><b>St. Joseph Academy, Biharsharif</b> — Class 10, CBSE: 89%</p>
<h2>Leadership</h2><div class="row"><b>Head, Database Committee — AIR Cell, IIT Patna</b><span>2026 – 2027</span></div><ul><li>Led approximately 50 student volunteers.</li></ul><div class="row"><b>Associate, Database Committee — AIR Cell, IIT Patna</b><span>2025 – 2026</span></div>
<h2>Projects</h2>
<p><b>QuiZee</b> — JEE exam and analytics platform (React, FastAPI, PostgreSQL) · <a href="https://quizee-family.vercel.app">quizee-family.vercel.app</a></p><ul><li>Server-scored CBT exam screen, rank and percentile analytics, PDF question import.</li><li>Cut progress-page load from about 18 s to 0.5 s by optimising database access (benchmark: 2,000 students × 10 tests).</li></ul>
<p><b>Unsupervised Deepfake Video Detection</b> — PyTorch, scikit-learn</p><ul><li>KMeans/GMM pseudo-labels on about 126,000 face images; M2TR transformer with contrastive learning.</li></ul>
<p><b>Context Compression for AI Agents</b> — Python</p><ul><li>Graph-based conversation memory that compiles only active facts into the prompt.</li></ul>
<p><b>PDF-GPT</b> — Sentence Transformers, FAISS, Ollama</p><ul><li>Local question answering over PDF documents.</li></ul>
<p><b>OmniMind AI</b> (in development) — multimodal RAG with verified citations.</p>
<h2>Skills</h2><p><b>Languages:</b> Python, C, C++, JavaScript, SQL</p><p><b>Web:</b> React, Tailwind CSS, Vite, FastAPI, REST APIs, WebSockets</p><p><b>AI/ML:</b> PyTorch, scikit-learn, NumPy, Pandas, Sentence Transformers, FAISS, Ollama, RAG, NLP</p><p><b>Data and tools:</b> PostgreSQL, Neon, Supabase, Redis, Kafka, Docker, Git, Vercel, Render</p>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: 'public/apple-touch-icon.png' });
if (!process.argv.includes('--skip-resume')) {
  await page.setContent(resume);
  await page.pdf({ path: 'public/resume.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
}
await browser.close();
console.log('assets written');
