const { test } = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { profileDir, findChrome } = require('./moves-login');
const { PROFILE_DIR } = require('./browser');
const mcp = require('../.mcp.json');
const config = require('./moves-browser.json');

const args = mcp.mcpServers['yahoo-moves'].args;

test('the login command and the MCP server use the same dedicated profile', () => {
  const env = { LOCALAPPDATA: path.join('C:', 'x') };
  const arg = args.find((a) => a.startsWith('--user-data-dir=')).slice('--user-data-dir='.length);
  assert.strictEqual(path.normalize(arg.replace('${LOCALAPPDATA}', env.LOCALAPPDATA)), profileDir(env));
  assert.notStrictEqual(profileDir(env), PROFILE_DIR);
});

test('MCP server is version-pinned and names Chrome in a visible window', () => {
  assert.ok(args.some((a) => /^@playwright\/mcp@\d+\.\d+\.\d+$/.test(a)));
  assert.ok(args.includes('--browser=chrome'));
  assert.strictEqual(config.browser.launchOptions.channel, 'chrome');
  assert.strictEqual(config.browser.launchOptions.headless, false);
});

test('findChrome stops when Chrome is missing instead of falling back', () => {
  assert.throws(() => findChrome({ PROGRAMFILES: 'C:\\pf' }, () => false), /not found/);
});
