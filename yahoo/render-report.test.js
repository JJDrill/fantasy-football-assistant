// yahoo/render-report.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { escapeHtml, inline, renderBars, renderTable, renderBlock, renderReport } = require('./render-report');

test('escapeHtml escapes markup and quotes', () => {
  assert.equal(escapeHtml(`<a href="x">J's</a> & co`), '&lt;a href=&quot;x&quot;&gt;J&#39;s&lt;/a&gt; &amp; co');
});

test('inline turns **bold** into <strong> after escaping', () => {
  assert.equal(inline('**W** <b>'), '<strong>W</strong> &lt;b&gt;');
});

test('renderTable adds data labels for the phone layout and row tones', () => {
  const html = renderTable({ columns: ['Slot', 'Pts'], rows: [['QB', '36.14'], { tone: 'bad', cells: ['FLEX', '7'] }] });
  assert.match(html, /<th>Slot<\/th>/);
  assert.match(html, /<td data-label="Pts">36.14<\/td>/);
  assert.match(html, /<tr class="row-bad">/);
});

test('renderBars draws one rect per value and scales the longest to the plot width', () => {
  const html = renderBars({ legend: ['Us', 'Them'], rows: [{ label: 'QB', a: 40, b: 20 }, { label: 'RB', a: 10 }] });
  assert.equal((html.match(/<rect /g) || []).length, 3);
  assert.match(html, /class="bar-a" x="52" y="4" width="238.0"/);
  assert.match(html, /class="bar-b" x="52" y="21" width="119.0"/);
  assert.match(html, /swatch-b/);
});

test('renderBars clamps negative values to zero width', () => {
  const html = renderBars({ rows: [{ label: 'DEF', a: -2 }, { label: 'K', a: 5 }] });
  assert.match(html, /class="bar-a" x="52" y="4" width="0.0"/);
});

test('renderBlock rejects unknown block types', () => {
  assert.throws(() => renderBlock({ type: 'chart3d' }), /unknown block type/);
});

test('renderReport is self-contained: inline CSS, dark mode, no scripts or external links', () => {
  const html = renderReport({
    title: 'Week 14 post-game',
    banner: { tone: 'good', headline: 'W 133.14-112.36' },
    notices: [{ tone: 'warn', text: 'Provisional' }],
    sections: [{ heading: 'Challenge', blocks: [{ type: 'code', text: '🥇 <tie>' }] }],
  });
  assert.match(html, /<style>/);
  assert.match(html, /prefers-color-scheme:dark/);
  assert.match(html, /name="viewport"/);
  assert.doesNotMatch(html, /<script|<link|https?:\/\//);
  assert.match(html, /🥇 &lt;tie&gt;/);
});

test('renderReport requires a title', () => {
  assert.throws(() => renderReport({}), /title is required/);
});
