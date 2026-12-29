// Renders the post's cover images (1200 x 630): hero.png for the site, share.png with the title for link previews.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../content/posts/ai-2026-review');
const INK = '#16202c', RED = '#d70015';
// One logo for a story from each month of the calendar chart.
const MONTHS = [['JAN', 'xai'], ['FEB', 'briefcase'], ['MAR', 'openai'], ['APR', 'deepseek-color'], ['MAY', 'anthropic'], ['JUN', 'landmark'], ['JUL', 'openai'], ['AUG', 'google-color'], ['SEP', 'openai'], ['OCT', 'moonshot'], ['NOV', 'nvidia-color'], ['DEC', 'lock']];
const LINE = ['briefcase', 'landmark', 'lock'];

function logo(name, x, y, size) {
  const body = readFileSync(join(here, 'logos', `${name}.svg`), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '').replaceAll('currentColor', INK);
  const paint = LINE.includes(name) ? `fill="none" stroke="${INK}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"` : `fill="${INK}"`;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint}>${body}</svg>`;
}
function grid(x0, y0, cols, w, h, gap) {
  return MONTHS.map(([m, l], i) => {
    const x = x0 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap), size = Math.min(w, h) * 0.44;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * 0.17}" fill="#fff"/><text x="${x + w / 2}" y="${y + h * 0.25}" font-size="${h * 0.16}" font-weight="600" letter-spacing="1" fill="${RED}" text-anchor="middle">${m}</text>` + logo(l, x + (w - size) / 2, y + h * 0.39, size);
  }).join('');
}
const page = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" font-family="Inter"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1d3f5e"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/>${body}</svg>`;
const fonts = ['Regular', 'SemiBold', 'Bold'].map((f) => join(here, 'fonts', `Inter-${f}.ttf`));
const save = (name, body) => writeFileSync(join(out, name), new Resvg(page(body), { fitTo: { mode: 'width', value: 1200 }, font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Inter' } }).render().asPng());

save('hero.png', grid(198, 72, 4, 189, 150, 16));
save('share.png', `<text x="64" y="282" font-size="100" font-weight="700" fill="#fff" letter-spacing="-3">AI in 2026</text><text x="68" y="350" font-size="42" fill="#cbd5e1">The Year in Review</text><text x="68" y="420" font-size="25" font-weight="600" fill="#8fbce0">deepakbaby.in</text>` + grid(640, 77, 4, 113, 148, 16));
