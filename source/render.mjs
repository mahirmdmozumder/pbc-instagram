// Draws every slide as HTML, screenshots it with Chrome, saves Instagram-ready JPEGs (1080x1350).
// Usage: node source/render.mjs [post-folder-prefix, or "" for all] [linkedin]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process'; import { pathToFileURL, fileURLToPath } from 'node:url';
import { slides as insta } from './slides.mjs';
import { linkedinSlides } from './linkedin-slides.mjs';
const slides = [...insta, ...linkedinSlides].filter((s) => process.argv[3] !== 'linkedin' || s.out.includes('/linkedin/'));
const here = path.dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ig-'));
const base = pathToFileURL(here + '/').href;
const css = fs.readFileSync(path.join(here, 'style.css'), 'utf8');
const brand = `<div class="brand"><img src="logo-mark.png"><span>PC Builders Canada</span></div>`;
for (const s of slides) {
  if (process.argv[2] && !s.out.startsWith(process.argv[2])) continue;
  const html = `<!doctype html><meta charset="utf-8"><base href="${base}"><style>${css}</style><body class="${s.cls || ''}">${s.html.replace('{{brand}}', brand)}</body>`;
  const h = path.join(tmp, 's.html'), p = path.join(tmp, 's.png'); fs.writeFileSync(h, html);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${path.join(tmp, 'prof')}`, '--window-size=1080,1350', '--force-device-scale-factor=1', '--virtual-time-budget=4000', `--screenshot=${p}`, pathToFileURL(h).href], { stdio: 'ignore' });
  const out = path.join(here, '..', 'posts', s.out); fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', p, '-vf', 'crop=1080:1350:0:0', '-pix_fmt', 'yuvj420p', '-q:v', '2', '-frames:v', '1', '-update', '1', out]);
  console.log(s.out);
}
