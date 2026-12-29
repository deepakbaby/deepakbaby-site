// Renders the AI 2026 charts from data/ai2026/*.json.
//   assets/ai2026/<id>-{wide,narrow}.svg   themed with CSS variables, inlined by the ai-chart shortcode
//   static/charts/ai-2026/<id>.*           standalone PNG (light, dark), SVG and CSV downloads
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scaleLog, scaleTime } from 'd3-scale';
import { line, curveStepAfter } from 'd3-shape';
import { Resvg } from '@resvg/resvg-js';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const inlineDir = join(root, 'assets/ai2026');
const outDir = join(root, 'static/charts/ai-2026');
[inlineDir, outDir].forEach((d) => mkdirSync(d, { recursive: true }));

const LIGHT = { bg: '#ffffff', panel: '#f5f7fa', ink: '#16202c', muted: '#5a6878', grid: '#e3e8ee', ctx: '#93a1b0', blue: '#256a9f', amber: '#c2701c' };
const DARK = { bg: '#111827', panel: '#1b2536', ink: '#f1f5f9', muted: '#a3b1c2', grid: '#2a3648', ctx: '#73839a', blue: '#4f95d1', amber: '#cf7f2e' };
const VARS = Object.fromEntries(Object.keys(LIGHT).map((k) => [k, `var(--aic-${k})`]));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const money = (v) => (v < 10 && v % 1 ? `$${v.toFixed(2)}` : `$${v}`);
const text = (x, y, s, { size = 16, w = 400, fill, anchor = 'start' }) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
function wrap(s, max) {
  const out = [''];
  for (const word of s.split(' ')) {
    const next = `${out.at(-1)} ${word}`.trim();
    if (next.length > max) out.push(word); else out[out.length - 1] = next;
  }
  return out;
}
const para = (x, y, s, max, lh, o) => wrap(s, max).map((l, i) => text(x, y + i * lh, l, o)).join('');

const LOGO = { OpenAI: 'openai', Anthropic: 'anthropic', Microsoft: 'microsoft-color', Amazon: 'aws-color', Google: 'google-color', Nvidia: 'nvidia-color', AMD: 'amd', Broadcom: 'broadcom', 'SpaceX AI': 'spacex', Lambda: 'lambda', Oracle: 'server', Nscale: 'server' };
function logo(name, x, y, size, c) {
  const raw = readFileSync(join(here, 'logos', `${LOGO[name]}.svg`), 'utf8');
  const body = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '').replaceAll('currentColor', c.ink);
  const paint = LOGO[name] === 'server' ? `fill="none" stroke="${c.muted}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"` : `fill="${c.ink}"`;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 24 24" ${paint}>${body}</svg>`;
}
const tip = (s, inner) => `<g class="aic-mark" tabindex="0" role="img" aria-label="${esc(s)}" data-tip="${esc(s)}">${inner}</g>`;

// ---------- chart 1: price steps ----------
const TIERS = { OpenAI: ['Astra', 'Sol', 'Terra', 'Luna'], Anthropic: ['Fable', 'Opus', 'Sonnet', 'Haiku'] };
const day = (d) => new Date(`${d}T00:00:00Z`);
const nice = (d) => day(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

function pricePanel(data, lab, box, c, small) {
  const right = small ? 92 : 128;
  const x = scaleTime([day('2026-01-01'), day('2026-12-31')], [box.x + (small ? 42 : 56), box.x + box.w - right]);
  const y = scaleLog([0.4, 62], [box.y + box.h - 30, box.y + 58]);
  const fs = small ? 12 : 16;
  let s = logo(lab, box.x, box.y, small ? 22 : 30, c) + text(box.x + (small ? 30 : 42), box.y + (small ? 17 : 23), lab, { size: small ? 17 : 22, w: 700, fill: c.ink });
  for (const t of [0.5, 1, 2, 5, 10, 20, 50]) {
    s += `<line x1="${x.range()[0]}" x2="${x.range()[1]}" y1="${y(t)}" y2="${y(t)}" stroke="${c.grid}"/>`;
    s += text(x.range()[0] - 8, y(t) + 5, money(t), { size: fs - 1, fill: c.muted, anchor: 'end' });
  }
  for (const [m, l] of [['01', 'Jan'], ['04', 'Apr'], ['07', 'Jul'], ['10', 'Oct']])
    s += text(x(day(`2026-${m}-01`)), box.y + box.h - 4, l, { size: fs - 1, fill: c.muted });
  const path = line().x((d) => x(day(d.date))).y((d) => y(d.output)).curve(curveStepAfter);
  TIERS[lab].forEach((tier, i) => {
    const pts = data.rows.filter((r) => r.lab === lab && r.tier === tier);
    const col = i === 0 ? c.amber : i === 3 ? c.blue : c.ctx;
    const hot = i === 0 || i === 3;
    const end = pts.at(-1);
    s += `<path d="${path([...pts, { ...end, date: '2026-12-31' }])}" fill="none" stroke="${col}" stroke-width="${hot ? 4 : 2.5}" stroke-linejoin="round"/>`;
    for (const p of pts) {
      const [px, py] = [x(day(p.date)), y(p.output)];
      const when = p.date === '2026-01-01' ? 'price at 1 Jan' : nice(p.date);
      s += tip(`${p.model} (${when}): ${money(p.output)} output, ${money(p.input)} input per million tokens`,
        `<circle cx="${px}" cy="${py}" r="14" fill="transparent"/><circle cx="${px}" cy="${py}" r="${hot ? 6 : 4.5}" fill="${col}" stroke="${c.bg}" stroke-width="2"/>`);
    }
    const pct = Math.round((1 - end.output / pts[0].output) * 100);
    const lx = x.range()[1] + 12;
    s += text(lx, y(end.output) + (small ? 0 : 1), `${tier} ${money(end.output)}`, { size: fs, w: 700, fill: c.ink });
    s += text(lx, y(end.output) + (small ? 14 : 20), `down ${pct}%`, { size: fs - 1, fill: c.muted });
  });
  return s;
}
function prices(data, c, layout) {
  if (layout === 'narrow') {
    return { w: 420, h: 850, body: ['OpenAI', 'Anthropic'].map((l, i) => pricePanel(data, l, { x: 6, y: 8 + i * 425, w: 408, h: 405 }, c, true)).join('') };
  }
  return { w: 1480, h: 660, body: ['OpenAI', 'Anthropic'].map((l, i) => pricePanel(data, l, { x: i * 760, y: 4, w: 720, h: 652 }, c, false)).join('') };
}

// ---------- chart 2: compute / investment loop ----------
const ORDER = ['Microsoft', 'Amazon', 'Google', 'Broadcom', 'SpaceX AI', 'Nvidia', 'AMD', 'Oracle', 'Nscale', 'Lambda'];
const kindCol = (k, c) => (k === 'compute' ? c.blue : c.amber);
const dealTip = (r) => (r.kind === 'compute' ? `${r.lab} buys from ${r.supplier}: ${r.label}. ${r.detail}` : `${r.supplier} invests in ${r.lab}: ${r.label}. ${r.detail}`);
function legend(x, y, c, size, stack) {
  return [['compute', 'Compute contracts: lab pays supplier'], ['investment', 'Investment: supplier pays lab']].map(([k, l], i) => {
    const [px, py] = stack ? [x, y + i * 22] : [x + i * 380, y];
    return `<rect x="${px}" y="${py - size + 3}" width="${size + 6}" height="${size - 2}" rx="3" fill="${kindCol(k, c)}"/>` + text(px + size + 16, py, l, { size, fill: c.muted });
  }).join('');
}
function dealsWide(data, c) {
  const W = 1480, H = 660, k = 0.4, slotMin = 24, gap = 8, top = 34;
  const boxW = 210, bx = (W - boxW) / 2, nodeW = 150;
  const links = data.rows.map((r) => ({ ...r, t: r.usd_bn ? Math.max(r.usd_bn * k, 2) : 2 }));
  links.forEach((l) => { l.slot = Math.max(l.t, slotMin); });
  const of = (lab, sup) => links.filter((l) => l.lab === lab && l.supplier === sup).sort((a, b) => a.kind.localeCompare(b.kind));
  const sum = (a) => a.reduce((t, l) => t + l.slot, 0);
  const hs = ORDER.map((n) => Math.max(sum(of('OpenAI', n)), sum(of('Anthropic', n)), 36));
  const scale = (H - top - gap * (ORDER.length - 1)) / hs.reduce((a, b) => a + b, 0);
  let y = top, s = '', labels = '';
  ORDER.forEach((name, i) => {
    const h = hs[i] * Math.min(scale, 1.12);
    for (const lab of ['OpenAI', 'Anthropic']) {
      const ls = of(lab, name);
      let yy = y + (h - sum(ls)) / 2;
      ls.forEach((l) => { l.sy = yy + l.slot / 2; yy += l.slot; });
    }
    labels += `<rect x="${bx}" y="${y}" width="${boxW}" height="${h}" rx="8" fill="${c.panel}"/>` + logo(name, bx + 16, y + h / 2 - 13, 26, c) + text(bx + 56, y + h / 2 + 6, name, { size: 18, w: 600, fill: c.ink });
    y += h + gap;
  });
  const bottom = y - gap;
  for (const lab of ['OpenAI', 'Anthropic']) {
    const left = lab === 'OpenAI';
    const ls = links.filter((l) => l.lab === lab).sort((a, b) => a.sy - b.sy);
    const total = ls.reduce((t, l) => t + l.t + 5, -5);
    const nx = left ? 0 : W - nodeW;
    const aim = ls.reduce((t, l) => t + l.sy * l.t, 0) / ls.reduce((t, l) => t + l.t, 0);
    const ny = Math.max(top, Math.min(aim - total / 2, bottom - total) - 14);
    let yy = ny + 14;
    for (const l of ls) {
      const x0 = left ? nodeW : W - nodeW, x1 = left ? bx : bx + boxW, mx = (x0 + x1) / 2, y0 = yy + l.t / 2;
      yy += l.t + 5;
      const d = `M${x0},${y0}C${mx},${y0} ${mx},${l.sy} ${x1},${l.sy}`;
      const lx = left ? bx - 12 : bx + boxW + 12;
      s += tip(dealTip(l), `<path class="aic-flow" d="${d}" fill="none" stroke="${kindCol(l.kind, c)}" stroke-width="${l.t}" stroke-opacity="${l.t > 6 ? 0.45 : 0.9}"/>` +
        `<text x="${lx}" y="${l.sy + (l.t >= 10 ? 5.5 : l.kind === 'investment' && ls.some((o) => o !== l && o.supplier === l.supplier) ? 15.5 : -5)}" font-size="${l.t < 14 ? 14.5 : 16}" font-weight="700" fill="${c.ink}" text-anchor="${left ? 'end' : 'start'}" paint-order="stroke" stroke="${c.bg}" stroke-width="${l.t < 10 ? 4 : 0}" stroke-linejoin="round">${esc(l.label)}</text>`);
    }
    labels += `<rect x="${nx}" y="${ny}" width="${nodeW}" height="${total + 28}" rx="12" fill="${c.panel}"/>` + logo(lab, nx + nodeW / 2 - 28, ny + total / 2 - 36, 56, c) + text(nx + nodeW / 2, ny + total / 2 + 50, lab, { size: 21, w: 700, fill: c.ink, anchor: 'middle' });
  }
  return { w: W, h: H + 6, body: legend(0, 14, c, 16) + s + labels };
}
function dealsNarrow(data, c) {
  const k = 215 / 250;
  let y = 62, s = legend(6, 16, c, 14, true);
  for (const name of ORDER) {
    s += logo(name, 6, y, 22, c) + text(38, y + 17, name, { size: 17, w: 700, fill: c.ink });
    y += 32;
    for (const lab of ['OpenAI', 'Anthropic']) {
      const ls = data.rows.filter((r) => r.lab === lab && r.supplier === name).sort((a, b) => a.kind.localeCompare(b.kind));
      if (!ls.length) continue;
      s += text(6, y + 13, lab, { size: 14, fill: c.muted });
      for (const l of ls) {
        const w = l.usd_bn ? Math.max(l.usd_bn * k, 3) : 0;
        s += tip(dealTip(l), `<rect x="0" y="${y - 3}" width="420" height="22" fill="transparent"/>` + (w ? `<rect x="88" y="${y}" width="${w}" height="16" rx="${Math.min(4, w / 2)}" fill="${kindCol(l.kind, c)}"/>` : `<circle cx="94" cy="${y + 8}" r="4.5" fill="none" stroke="${kindCol(l.kind, c)}" stroke-width="2"/>`) + text(88 + (w || 14) + 8, y + 13, l.label, { size: 14, w: 600, fill: c.ink }));
        y += 22;
      }
    }
    y += 16;
    if (name !== ORDER.at(-1)) s += `<line x1="0" x2="420" y1="${y - 9}" y2="${y - 9}" stroke="${c.grid}"/>`;
  }
  return { w: 420, h: y, body: s };
}
const deals = (data, c, layout) => (layout === 'narrow' ? dealsNarrow(data, c) : dealsWide(data, c));

// ---------- output ----------
const FONT = "Inter, -apple-system, 'Segoe UI', sans-serif";
function check(d) {
  for (const r of d.rows) if (!d.sources[r.source]) throw new Error(`${d.id}: no source for ${JSON.stringify(r)}`);
}
function inline(d, render, layout) {
  const { w, h, body } = render(d, VARS, layout);
  // Close every shape explicitly: Hugo's minifier drops the slash in `/>`, so browsers would nest the rest of the chart inside it.
  const safe = body.replace(/<(\w+)((?:\s[^<>]*?)?)\s*\/>/g, '<$1$2></$1>');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${FONT}" role="group" aria-label="${esc(d.title)}">${safe}</svg>`;
}
function slide(d, render, c) {
  const { w, h, body } = render(d, c, 'wide');
  const top = 142, k = Math.min(1480 / w, 664 / h), x = (1600 - w * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" font-family="${FONT}"><rect width="1600" height="900" fill="${c.bg}"/>` +
    text(60, 70, d.title, { size: 40, w: 700, fill: c.ink }) + text(60, 108, d.subtitle, { size: 21, fill: c.muted }) +
    `<svg x="${x}" y="${top}" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}">${body}</svg>` +
    para(60, 838, d.note, 215, 18, { size: 14, fill: c.muted }) +
    text(60, 882, d.credit, { size: 14, fill: c.muted }) + text(1540, 882, 'deepakbaby.in  |  CC BY 4.0', { size: 14, w: 600, fill: c.ink, anchor: 'end' }) + '</svg>';
}
const fonts = ['Regular', 'SemiBold', 'Bold'].map((f) => join(here, 'fonts', `Inter-${f}.ttf`));
const png = (svg) => new Resvg(svg, { fitTo: { mode: 'width', value: 3200 }, font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Inter' } }).render().asPng();
const csv = (d) => [[...d.columns, 'source_url'], ...d.rows.map((r) => [...d.columns.map((k) => r[k] ?? ''), d.sources[r.source][1]])]
  .map((r) => r.map((v) => (/[",\n]/.test(v) ? `"${String(v).replaceAll('"', '""')}"` : v)).join(',')).join('\n') + '\n';

for (const [file, render] of [['prices', prices], ['deals', deals]]) {
  const d = JSON.parse(readFileSync(join(root, 'data/ai2026', `${file}.json`), 'utf8'));
  check(d);
  for (const l of ['wide', 'narrow']) writeFileSync(join(inlineDir, `${d.id}-${l}.svg`), inline(d, render, l));
  const light = slide(d, render, LIGHT);
  writeFileSync(join(outDir, `${d.id}.svg`), light);
  writeFileSync(join(outDir, `${d.id}.png`), png(light));
  writeFileSync(join(outDir, `${d.id}-dark.png`), png(slide(d, render, DARK)));
  writeFileSync(join(outDir, `${d.id}.csv`), csv(d));
  console.log('built', d.id);
}
