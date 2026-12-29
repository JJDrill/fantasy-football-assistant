// yahoo/render-report.js
//
// Renders a check report (post-game review or pre-game check) as one self-contained HTML file:
// inline CSS only, no scripts, no external fonts, phone-friendly, light and dark mode via
// prefers-color-scheme. The markdown week file stays the source of record; the skill writes the
// same facts into a small JSON spec and this script turns it into the page.
//
// Usage: node yahoo/render-report.js <spec.json> <out.html>
//
// Spec shape (every field optional except title):
// {
//   "title": "Week 14 post-game",
//   "subtitle": "Kicker? I Hardly Know Her · J's Pancakes vs. Knights Who Say Ni",
//   "banner": { "tone": "good|bad|warn|info", "headline": "W 133.14-112.36", "detail": "Now 5-9" },
//   "notices": [{ "tone": "warn", "text": "Provisional: ..." }],
//   "sections": [
//     { "heading": "Scorecard", "blocks": [
//       { "type": "text", "text": "Plain text with **bold**" },
//       { "type": "list", "items": ["one", "two"] },
//       { "type": "steps", "deadline": "Tue 12/29 11:59pm PT", "items": [{ "move": "Move Player A out of IR to WR", "reason": "..." }] },
//       { "type": "stats", "items": [{ "label": "Margin", "value": "+20.78" }] },
//       { "type": "table", "columns": ["A", "B"], "rows": [["1", "2"], { "tone": "good", "cells": ["3", "4"] }] },
//       { "type": "bars", "legend": ["Us", "Them"], "rows": [{ "label": "QB", "a": 36.1, "b": 29.4, "aNote": "Josh Allen", "bNote": "Sam Darnold" }] },
//       { "type": "code", "text": "copyable block" }
//     ] }
//   ],
//   "footer": "Generated ..."
// }

const fs = require('node:fs');
const path = require('node:path');

const TONES = new Set(['good', 'bad', 'warn', 'info']);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Escapes first, then turns **bold** into <strong>. Nothing else is interpreted.
function inline(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function tone(t) {
  return TONES.has(t) ? t : 'info';
}

function fmt(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return '';
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, '');
}

function renderTable(block) {
  const cols = block.columns || [];
  const head = cols.length ? `<thead><tr>${cols.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>` : '';
  const body = (block.rows || []).map((row) => {
    const cells = Array.isArray(row) ? row : row.cells || [];
    const cls = Array.isArray(row) || !row.tone ? '' : ` class="row-${tone(row.tone)}"`;
    return `<tr${cls}>${cells.map((c, i) => `<td${cols[i] ? ` data-label="${escapeHtml(cols[i])}"` : ''}>${inline(c)}</td>`).join('')}</tr>`;
  }).join('');
  return `<div class="table-wrap"><table>${head}<tbody>${body}</tbody></table></div>`;
}

// Horizontal bar chart, one row per label, up to two series (a, b). Pure SVG, colors from CSS.
function renderBars(block) {
  const rows = block.rows || [];
  if (!rows.length) return '';
  const twoSeries = rows.some((r) => typeof r.b === 'number');
  const max = Math.max(1, ...rows.flatMap((r) => [r.a, r.b].filter((v) => typeof v === 'number').map((v) => Math.max(0, v))));
  const labelW = 52;
  const valueW = 200; // room for a value plus a full name ("7 San Francisco 49ers DEF")
  const chartW = 490;
  const barH = 14;
  const gap = 3;
  const rowH = twoSeries ? barH * 2 + gap + 12 : barH + 12;
  const plotW = chartW - labelW - valueW;
  const height = rows.length * rowH + 4;
  const scale = (v) => Math.max(0, (Math.max(0, v) / max) * plotW);
  const parts = rows.map((r, i) => {
    const y = i * rowH + 4;
    const out = [`<text class="bar-label" x="0" y="${y + barH - 2}">${escapeHtml(r.label)}</text>`];
    const series = [['a', r.a, r.aNote], ['b', r.b, r.bNote]];
    series.forEach(([key, v, note], j) => {
      if (typeof v !== 'number') return;
      const by = y + j * (barH + gap);
      const w = scale(v);
      out.push(`<rect class="bar-${key}" x="${labelW}" y="${by}" width="${w.toFixed(1)}" height="${barH}" rx="3"><title>${escapeHtml(`${note ? `${note}: ` : ''}${fmt(v)}`)}</title></rect>`);
      out.push(`<text class="bar-value" x="${(labelW + w + 6).toFixed(1)}" y="${by + barH - 3}">${escapeHtml(`${fmt(v)}${note ? ` ${note}` : ''}`)}</text>`);
    });
    return out.join('');
  }).join('');
  const legend = (block.legend || []).slice(0, twoSeries ? 2 : 1)
    .map((name, j) => `<span class="legend-item"><span class="swatch swatch-${j ? 'b' : 'a'}"></span>${inline(name)}</span>`).join('');
  return `<figure class="bars">${legend ? `<figcaption>${legend}</figcaption>` : ''}`
    + `<svg viewBox="0 0 ${chartW} ${height}" width="100%" role="img" aria-label="${escapeHtml(block.title || 'Points by slot')}">${parts}</svg></figure>`;
}

// Lineup and roster moves (methodology/owner-reports.md section 3): one numbered list, one move per
// step, the deadline above it. An empty list says so instead of disappearing.
function renderSteps(block) {
  const items = block.items || [];
  if (!items.length) return '<p><strong>No moves needed.</strong></p>';
  for (const it of items) {
    if (!it.move || !it.reason) throw new Error('render-report: every step needs a move and a reason');
  }
  if (!block.deadline) throw new Error('render-report: steps need a deadline');
  return `<p class="deadline"><strong>Deadline: ${inline(block.deadline)}</strong></p>`
    + `<ol class="steps">${items.map((it) => `<li><strong>${inline(it.move)}</strong> - ${inline(it.reason)}</li>`).join('')}</ol>`;
}

function renderBlock(block) {
  switch (block.type) {
    case 'text': return `<p>${inline(block.text)}</p>`;
    case 'list': return `<ul>${(block.items || []).map((it) => `<li>${inline(it)}</li>`).join('')}</ul>`;
    case 'steps': return renderSteps(block);
    case 'stats': return `<div class="stats">${(block.items || []).map((it) => `<div class="stat${it.tone ? ` stat-${tone(it.tone)}` : ''}"><div class="stat-value">${inline(it.value)}</div><div class="stat-label">${inline(it.label)}</div></div>`).join('')}</div>`;
    case 'table': return renderTable(block);
    case 'bars': return renderBars(block);
    case 'code': return `<pre class="code">${escapeHtml(block.text)}</pre>`;
    default: throw new Error(`render-report: unknown block type "${block.type}"`);
  }
}

const CSS = `
:root{--bg:#f7f7f5;--card:#fff;--fg:#1d1d1f;--muted:#5f6368;--line:#e2e2de;--a:#2f6fdf;--b:#d9822b;
--good:#1f7a3f;--good-bg:#e7f4ec;--bad:#b3261e;--bad-bg:#fbe9e7;--warn:#8a5a00;--warn-bg:#fff4d6;--info:#2f5d9e;--info-bg:#e8f0fb;--code:#f0f0ec}
@media (prefers-color-scheme:dark){:root{--bg:#121316;--card:#1c1d21;--fg:#ececef;--muted:#a3a7ad;--line:#2e3036;--a:#6fa0ff;--b:#f0a35c;
--good:#6fd39a;--good-bg:#183223;--bad:#ff8a80;--bad-bg:#3a1c1a;--warn:#ffd27a;--warn-bg:#3a2e12;--info:#9cc0ff;--info-bg:#1a2740;--code:#24262b}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-text-size-adjust:100%}
main{max-width:860px;margin:0 auto;padding:16px 14px 40px}
header h1{font-size:1.45rem;margin:4px 0 2px}
header .sub{color:var(--muted);margin:0 0 12px}
.banner{border-radius:12px;padding:14px 16px;margin:10px 0 12px}
.banner .headline{font-size:1.6rem;font-weight:700;line-height:1.2}
.banner .detail{margin-top:4px}
.tone-good{background:var(--good-bg);color:var(--good)}.tone-bad{background:var(--bad-bg);color:var(--bad)}
.tone-warn{background:var(--warn-bg);color:var(--warn)}.tone-info{background:var(--info-bg);color:var(--info)}
.notice{border-radius:10px;padding:10px 12px;margin:8px 0}
section{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:12px 0}
section h2{font-size:1.1rem;margin:2px 0 8px}
p{margin:6px 0}ul{margin:6px 0;padding-left:20px}li{margin:3px 0}ol.steps{margin:6px 0;padding-left:26px}ol.steps li{margin:7px 0}
.table-wrap{overflow-x:auto;margin:6px 0}
table{border-collapse:collapse;width:100%;font-size:.92rem}
th,td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--muted);font-weight:600;white-space:nowrap}
tr.row-good td:first-child{box-shadow:inset 3px 0 0 var(--good)}tr.row-bad td:first-child{box-shadow:inset 3px 0 0 var(--bad)}
tr.row-warn td:first-child{box-shadow:inset 3px 0 0 var(--warn)}tr.row-info td:first-child{box-shadow:inset 3px 0 0 var(--info)}
.stats{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}
.stat{flex:1 1 120px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}
.stat-value{font-size:1.25rem;font-weight:700}.stat-label{color:var(--muted);font-size:.85rem}
.stat-good .stat-value{color:var(--good)}.stat-bad .stat-value{color:var(--bad)}.stat-warn .stat-value{color:var(--warn)}
figure.bars{margin:6px 0}figcaption{display:flex;gap:14px;font-size:.85rem;color:var(--muted);margin-bottom:4px}
.swatch{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}
.swatch-a,.bar-a{background:var(--a);fill:var(--a)}.swatch-b,.bar-b{background:var(--b);fill:var(--b)}
.bar-label{fill:var(--fg);font-size:14px;font-weight:600}.bar-value{fill:var(--muted);font-size:13px}
pre.code{background:var(--code);border-radius:8px;padding:10px 12px;white-space:pre-wrap;word-break:break-word;font:13px/1.45 ui-monospace,Consolas,Menlo,monospace}
footer{color:var(--muted);font-size:.8rem;margin-top:18px}
@media (max-width:560px){
 table,thead,tbody,tr,td{display:block;width:100%}thead{display:none}
 tr{border-bottom:1px solid var(--line);padding:6px 0}td{border:0;padding:2px 0}
 td[data-label]::before{content:attr(data-label) ": ";color:var(--muted);font-weight:600}
}`;

function renderReport(spec) {
  if (!spec || !spec.title) throw new Error('render-report: spec.title is required');
  const banner = spec.banner
    ? `<div class="banner tone-${tone(spec.banner.tone)}"><div class="headline">${inline(spec.banner.headline)}</div>${spec.banner.detail ? `<div class="detail">${inline(spec.banner.detail)}</div>` : ''}</div>`
    : '';
  const notices = (spec.notices || []).map((n) => `<div class="notice tone-${tone(n.tone)}">${inline(n.text)}</div>`).join('');
  const sections = (spec.sections || []).map((s) => `<section><h2>${inline(s.heading)}</h2>${(s.blocks || []).map(renderBlock).join('')}</section>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${escapeHtml(spec.title)}</title>
<style>${CSS}</style>
</head>
<body>
<main>
<header><h1>${inline(spec.title)}</h1>${spec.subtitle ? `<p class="sub">${inline(spec.subtitle)}</p>` : ''}</header>
${banner}${notices}${sections}
${spec.footer ? `<footer>${inline(spec.footer)}</footer>` : ''}
</main>
</body>
</html>
`;
}

function main(argv) {
  const [specPath, outPath] = argv;
  if (!specPath || !outPath) {
    console.error('Usage: node yahoo/render-report.js <spec.json> <out.html>');
    process.exit(2);
  }
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, renderReport(spec), 'utf8');
  console.log(path.resolve(outPath));
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { escapeHtml, inline, renderBars, renderTable, renderSteps, renderBlock, renderReport };
