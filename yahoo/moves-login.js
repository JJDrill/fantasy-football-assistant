// Opens the dedicated Yahoo-moves Chrome profile so the owner can sign in to Yahoo by hand.
// Usage: npm run yahoo:moves-login   (skill: .claude/skills/make-moves)
//
// Starts chrome.exe directly, not through Playwright: Google refuses sign-in from an automated
// browser. Never falls back to another browser. The profile is the one .mcp.json gives to the
// Playwright MCP server, and is separate from yahoo/.playwright-profile (the scheduled scripts).
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { teamUrl } = require('./pages/base-page');

const USER_TEAM_ID = '2'; // J's Pancakes

function profileDir(env = process.env) {
  if (!env.LOCALAPPDATA) throw new Error('LOCALAPPDATA is not set (this setup is Windows only).');
  return path.join(env.LOCALAPPDATA, 'FantasyFootball', 'yahoo-moves-chrome-profile');
}

function findChrome(env = process.env, exists = fs.existsSync) {
  const found = [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA]
    .filter(Boolean)
    .map((base) => path.join(base, 'Google', 'Chrome', 'Application', 'chrome.exe'))
    .find((p) => exists(p));
  if (!found) throw new Error('Google Chrome was not found. Stopping; no other browser will be opened.');
  return found;
}

// While Chrome runs on Windows it holds <profile>/lockfile open exclusively.
function isProfileInUse(dir) {
  try {
    fs.closeSync(fs.openSync(path.join(dir, 'lockfile'), 'r+'));
    return false;
  } catch (err) {
    return err.code !== 'ENOENT';
  }
}

function main() {
  const chrome = findChrome();
  const dir = profileDir();
  if (isProfileInUse(dir)) {
    throw new Error('The Yahoo moves Chrome window is already open. Close it, then run this again.');
  }
  fs.mkdirSync(dir, { recursive: true });
  const args = [
    `--user-data-dir=${dir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-sync',
    '--new-window',
    teamUrl(USER_TEAM_ID),
  ];
  spawn(chrome, args, { detached: true, stdio: 'ignore' }).unref();
  console.log(`Opened Google Chrome with the Yahoo moves profile:\n  ${dir}`);
  console.log('Sign in to Yahoo in that window (choose "Stay signed in"), check that your team page shows, then close the window.');
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

module.exports = { profileDir, findChrome, isProfileInUse };
