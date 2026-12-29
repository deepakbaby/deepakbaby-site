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

const LOGO = { OpenAI: 'openai', Anthropic: 'anthropic', Microsoft: 'microsoft-color', Amazon: 'aws-color', Google: 'google-color', Nvidia: 'nvidia-color', AMD: 'amd', Broadcom: 'broadcom', 'SpaceX AI': 'spacex', Lambda: 'lambda', Oracle: 'server', Nscale: 'server', Meta: 'meta-color', xAI: 'xai', Alibaba: 'qwen-color', DeepSeek: 'deepseek-color', Moonshot: 'moonshot', 'Z.ai': 'zai', Mistral: 'mistral-color', MiniMax: 'minimax-color', Xiaomi: 'xiaomimimo', Tencent: 'tencent-color', Reflection: 'reflection', LG: 'lg-color', 'Thinking Machines': 'cpu', Others: 'layers' };
const GENERIC = ['server', 'cpu', 'layers'];
function logo(name, x, y, size, c) {
  const raw = readFileSync(join(here, 'logos', `${LOGO[name]}.svg`), 'utf8');
  const body = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '').replaceAll('currentColor', c.ink);
  const paint = GENERIC.includes(LOGO[name]) ? `fill="none" stroke="${c.muted}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"` : `fill="${c.ink}"`;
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

// ---------- chart 3: releases by lab ----------
const LANES = ['OpenAI', 'Anthropic', 'Google', 'Meta', 'xAI', 'Thinking Machines', 'Alibaba', 'DeepSeek', 'Z.ai', 'Moonshot', 'Mistral', 'Others'];
const key = (items, x, y, c, size, gap) => items.map(([col, l], i) => `<circle cx="${x + i * gap + size / 2}" cy="${y - size / 3}" r="${size / 2.4}" fill="${col}"/>` + text(x + i * gap + size + 8, y, l, { size, fill: c.muted })).join('');
function months(x, y0, y1, c, fs, list) {
  return list.map(([m, l]) => { const px = x(day(`2026-${m}-01`)); return `<line x1="${px}" x2="${px}" y1="${y0}" y2="${y1}" stroke="${c.grid}"/>` + text(px + 5, y1 + fs + 5, l, { size: fs, fill: c.muted }); }).join('');
}
const QTRS = [['01', 'Jan'], ['04', 'Apr'], ['07', 'Jul'], ['10', 'Oct']];
function releases(data, c, layout) {
  const small = layout === 'narrow', W = small ? 420 : 1480, lane = small ? 58 : 49, top = 40, rad = small ? 5 : 7.5;
  const x = scaleTime([day('2026-01-01'), day('2026-12-31')], small ? [8, 404] : [250, 1390]);
  const end = top + LANES.length * lane;
  let s = key([[c.blue, 'Closed'], [c.amber, 'Open weights']], small ? 6 : 250, 16, c, small ? 14 : 16, small ? 100 : 130) + months(x, top, end, c, small ? 12 : 16, QTRS);
  if (!small) s += text(1478, 16, 'Releases', { size: 15, fill: c.muted, anchor: 'end' });
  LANES.forEach((name, i) => {
    const rows = data.rows.filter((r) => (name === 'Others' ? !LANES.includes(r.lab) : r.lab === name));
    const y = top + i * lane, cy = small ? y + 41 : y + lane / 2;
    s += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="${c.grid}"/>`;
    s += logo(name, 4, small ? y + 7 : cy - 13, small ? 17 : 26, c) + text(small ? 28 : 44, small ? y + 21 : cy + 6, name, { size: small ? 14 : 18, w: 600, fill: c.ink });
    s += text(W - 4, small ? y + 21 : cy + 6, rows.length, { size: small ? 14 : 18, w: 700, fill: c.ink, anchor: 'end' });
    const groups = [];
    for (const r of rows) {
      const px = x(day(r.date)), g = groups.at(-1);
      if (g && px - g.x < rad * 1.9) g.rows.push(r); else groups.push({ x: px, rows: [r] });
    }
    for (const g of groups) g.rows.forEach((r, j) => {
      const step = Math.min(rad * 1.75, (small ? 26 : 42) / g.rows.length), py = cy + (j - (g.rows.length - 1) / 2) * step;
      s += tip(`${r.model} (${r.lab}), ${nice(r.date)}, ${r.weights === 'open' ? 'open weights' : 'closed'}`, `<circle cx="${g.x}" cy="${py}" r="${rad}" fill="${r.weights === 'open' ? c.amber : c.blue}" stroke="${c.bg}" stroke-width="2"/>`);
    });
  });
  return { w: W, h: end + (small ? 24 : 30), body: s };
}

// ---------- chart 4: US and China frontier ----------
function frontier(data, c, layout) {
  const small = layout === 'narrow', W = small ? 420 : 1480, H = small ? 430 : 660, fs = small ? 12 : 16;
  const x = scaleTime([day('2026-01-01'), day('2026-12-31')], [small ? 30 : 46, W - (small ? 92 : 210)]);
  const lo = 144, hi = 179, y = (v) => 40 + ((hi - v) / (hi - lo)) * (H - 70);
  let s = key([[c.blue, 'US'], [c.amber, 'China']], small ? 30 : 46, 14, c, small ? 14 : 16, small ? 70 : 90);
  for (let v = 145; v <= 175; v += 5) s += `<line x1="${x.range()[0]}" x2="${x.range()[1]}" y1="${y(v)}" y2="${y(v)}" stroke="${c.grid}"/>` + text(x.range()[0] - 7, y(v) + 5, v, { size: fs - 1, fill: c.muted, anchor: 'end' });
  s += QTRS.map(([m, l]) => text(x(day(`2026-${m}-01`)), H - 6, l, { size: fs, fill: c.muted })).join('');
  const px = (r) => x(r.date < '2026-01-01' ? day('2026-01-01') : day(r.date));
  const what = (r) => `${r.model} (${r.lab}), ${r.date < '2026-01-01' ? 'best at 1 Jan' : nice(r.date)}: ${r.score.toFixed(1)}, range ${r.low.toFixed(1)} to ${r.high.toFixed(1)}`;
  for (const r of data.rows.filter((q) => q.kind === 'other' && q.score > lo)) s += tip(what(r), `<circle cx="${px(r)}" cy="${y(r.score)}" r="${small ? 3 : 4.5}" fill="${r.side === 'US' ? c.blue : c.amber}" fill-opacity="0.28"/>`);
  for (const [side, col] of [['US', c.blue], ['China', c.amber]]) {
    const pts = data.rows.filter((r) => r.side === side && r.kind === 'record'), last = pts.at(-1);
    s += `<path d="${line().x(px).y((r) => y(r.score)).curve(curveStepAfter)([...pts, { ...last, date: '2026-12-31' }])}" fill="none" stroke="${col}" stroke-width="${small ? 3 : 4}" stroke-linejoin="round"/>`;
    for (const r of pts) s += tip(what(r), `<circle cx="${px(r)}" cy="${y(r.score)}" r="14" fill="transparent"/><circle cx="${px(r)}" cy="${y(r.score)}" r="${small ? 4.5 : 6}" fill="${col}" stroke="${c.bg}" stroke-width="2"/>`);
    s += text(x.range()[1] + 10, y(last.score) + 1, last.model.replace('Claude ', ''), { size: fs + 1, w: 700, fill: c.ink }) + text(x.range()[1] + 10, y(last.score) + (small ? 15 : 22), `${side} best, ${last.score.toFixed(0)}`, { size: fs - 1, fill: c.muted });
  }
  // Name each record: US above and to the left of its point, China below and to the right.
  const crowded = ['Claude Fable 5', 'GLM-5.1', 'Kimi K2.6'];
  for (const side of ['US', 'China']) data.rows.filter((r) => r.side === side && r.kind === 'record').slice(0, -1).forEach((r, i) => {
    if (small && crowded.includes(r.model)) return;
    const name = r.model.replace('Claude ', ''), up = (side === 'US' && !(small && i === 0)) || r.model === 'GLM-5.1', size = small ? 11 : 15, off = small ? 6 : 10;
    const start = !up || i === 0, lx = start ? px(r) + (i === 0 ? 0 : off) : Math.max(px(r) - off, x.range()[0] + name.length * size * 0.58);
    s += `<text x="${lx}" y="${y(r.score) + (up ? -off : size + off - 2)}" font-size="${size}" font-weight="600" fill="${c.ink}" text-anchor="${start ? 'start' : 'end'}" paint-order="stroke" stroke="${c.bg}" stroke-width="4" stroke-linejoin="round">${name}</text>`;
  });
  for (const r of data.rows.filter((q) => q.kind === 'limited')) s += tip(`${what(r)}. Limited access`, `<circle cx="${px(r)}" cy="${y(r.score)}" r="${small ? 4.5 : 6}" fill="${c.bg}" stroke="${c.blue}" stroke-width="2.5"/>`) + text(px(r) - 12, y(r.score) + 5, `${r.model}, limited access`, { size: fs - 1, fill: c.muted, anchor: 'end' });
  // The lag: level reached by the latest Chinese best, and when the US first passed it.
  const cn = data.rows.filter((r) => r.side === 'China' && r.kind === 'record').at(-1), us = data.rows.find((r) => r.side === 'US' && r.kind === 'record' && r.score >= cn.score);
  const ly = y(cn.score) - (small ? 7 : 10), a = px(us), b = px(cn);
  s += `<path d="M${a},${ly - 6}V${ly}H${b}V${ly - 6}" fill="none" stroke="${c.ink}" stroke-width="1.5"/>` + `<text x="${(a + b) / 2}" y="${ly + (small ? 16 : 24)}" font-size="${fs + 1}" font-weight="700" fill="${c.ink}" text-anchor="middle" paint-order="stroke" stroke="${c.bg}" stroke-width="5" stroke-linejoin="round">6 months</text>`;
  return { w: W, h: H, body: s };
}

// ---------- chart 5: total and active parameters ----------
function params(data, c, layout) {
  const small = layout === 'narrow', cols = small ? 2 : 6, W = small ? 420 : 1480, cw = W / cols;
  const R = (v) => Math.sqrt(v / 2800) * (small ? 82 : 100);
  const amt = (v) => (v >= 1000 ? `${+(v / 1000).toFixed(2)}T` : `${Math.round(v)}B`);
  let s = key([[c.ctx, 'Total'], [c.blue, 'Active per token']], small ? 6 : 10, 16, c, small ? 14 : 16, small ? 90 : 110);
  let y = 34, base = 0;
  data.rows.forEach((r, i) => {
    // Rows are sorted by size, so the first model in each row sets its height.
    if (i % cols === 0) { base = y + 2 * R(r.total_bn); y = base + (small ? 92 : 128); }
    const cx = (i % cols) * cw + cw / 2, ro = R(r.total_bn), ri = R(r.active_bn), pct = ((100 * r.active_bn) / r.total_bn).toFixed(0);
    s += tip(`${r.model} (${r.lab}, ${r.country}): ${amt(r.total_bn)} total, ${amt(r.active_bn)} active (${pct}%)`, `<circle cx="${cx}" cy="${base - ro}" r="${ro}" fill="${c.ctx}" fill-opacity="0.25"/><circle cx="${cx}" cy="${base - ri}" r="${ri}" fill="${c.blue}"/>` + text(cx, base - ri * 2 - (small ? 8 : 12), `${pct}%`, { size: small ? 17 : 22, w: 700, fill: c.ink, anchor: 'middle' }));
    const fs = small ? 14 : 18, ls = small ? 20 : 28;
    s += logo(r.lab, cx - ls / 2, base + 10, ls, c) + text(cx, base + (small ? 47 : 60), r.model, { size: fs, w: 600, fill: c.ink, anchor: 'middle' }) + text(cx, base + (small ? 65 : 84), `${amt(r.active_bn)} of ${amt(r.total_bn)}`, { size: fs - 2, fill: c.muted, anchor: 'middle' });
  });
  return { w: W, h: y - (small ? 20 : 36), body: s };
}

// ---------- chart 6: open-weight models by country and license ----------
function licenses(data, c, layout) {
  const small = layout === 'narrow', W = small ? 420 : 1480, per = small ? 2 : 5, gap = small ? 6 : 10, left = small ? 4 : 225, tw = (W - left - gap * (per - 1)) / per - (small ? 2 : 0), th = small ? 34 : 44;
  let y = 44, s = key([[c.blue, 'Standard license'], [c.amber, 'Custom license']], left, 16, c, small ? 14 : 16, small ? 150 : 180);
  for (const [country, name] of [['China', 'China'], ['US', 'United States'], ['France', 'France']]) {
    const rows = data.rows.filter((r) => r.country === country).sort((a, b) => b.terms.localeCompare(a.terms) || a.lab.localeCompare(b.lab) || a.date.localeCompare(b.date));
    const custom = rows.filter((r) => r.terms === 'custom').length;
    if (small) { s += text(6, y + 16, `${name}: ${rows.length}`, { size: 17, w: 700, fill: c.ink }) + text(414, y + 16, `${custom} custom`, { size: 14, fill: c.muted, anchor: 'end' }); y += 28; } else s += text(0, y + 44, rows.length, { size: 48, w: 700, fill: c.ink }) + text(0, y + 72, name, { size: 20, w: 600, fill: c.ink }) + (rows.length > 9 ? text(0, y + 98, `${custom} with custom licenses`, { size: 16, fill: c.muted }) : text(0, y + 94, `${custom} with custom licenses`, { size: 16, fill: c.muted }));
    rows.forEach((r, i) => {
      const tx = left + (i % per) * (tw + gap), ty = y + Math.floor(i / per) * (th + gap), col = r.terms === 'standard' ? c.blue : c.amber, ls = small ? 17 : 24;
      s += tip(`${r.model} (${r.lab}), ${nice(r.date)}: ${r.license}`, `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="6" fill="${c.panel}"/><rect x="${tx}" y="${ty + 6}" width="${small ? 4 : 5}" height="${th - 12}" rx="2" fill="${col}"/>` + logo(r.lab, tx + (small ? 10 : 14), ty + (th - ls) / 2, ls, c) + text(tx + (small ? 33 : 46), ty + th / 2 + (small ? 4 : 5), r.model.replace(/^(Tencent|Amazon) /, '').replace(/^DeepSeek-/, 'DeepSeek ').replace(/^Qwen (?=\d)/, 'Qwen'), { size: small ? 12 : 15, w: 600, fill: c.ink }));
    });
    y += Math.max(Math.ceil(rows.length / per) * (th + gap), small ? 0 : 104) + (small ? 14 : 26);
  }
  return { w: W, h: y - (small ? 14 : 26), body: s };
}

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

for (const [file, render] of [['releases', releases], ['frontier', frontier], ['params', params], ['licenses', licenses], ['prices', prices], ['deals', deals]]) {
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
