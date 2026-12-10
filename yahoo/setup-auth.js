// yahoo/setup-auth.js
//
// One-time OAuth login. Opens Yahoo's approval page in a Brave private window
// (a plain window, no automation, so "Sign in with Google" works), with your
// email pre-filled from YAHOO_USERNAME. The link is always printed too; pass
// --no-open to skip launching Brave.
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawn } = require('child_process');
const { buildAuthorizeUrl, exchangeCodeForTokens } = require('./auth');

const BRAVE_CANDIDATES = [
  process.env.BRAVE_PATH,
  'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  'C:/Program Files (x86)/BraveSoftware/Brave-Browser/Application/brave.exe',
  process.env.LOCALAPPDATA &&
    path.join(process.env.LOCALAPPDATA, 'BraveSoftware/Brave-Browser/Application/brave.exe'),
].filter(Boolean);

function openInBravePrivateWindow(url) {
  const brave = BRAVE_CANDIDATES.find((p) => fs.existsSync(p));
  if (!brave) return false;
  spawn(brave, ['--incognito', url], { detached: true, stdio: 'ignore' }).unref();
  return true;
}

async function main() {
  const clientId = process.env.YAHOO_CLIENT_ID;
  const clientSecret = process.env.YAHOO_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    console.error('Missing YAHOO_CLIENT_ID / YAHOO_CLIENT_SECRET in .env — see Task 2.');
    process.exit(1);
  }

  const url = buildAuthorizeUrl(clientId, { loginHint: process.env.YAHOO_USERNAME });
  if (!process.argv.includes('--no-open') && openInBravePrivateWindow(url)) {
    console.log('1. Opened Yahoo\'s approval page in a Brave private window. Sign in there.');
    console.log('   If it didn\'t open (or you want another browser), use this URL:\n');
  } else {
    console.log('1. Open this URL in your browser and log in to Yahoo:\n');
  }
  console.log(url);
  console.log('\n2. Click "Agree". The page will NOT change. Instead Brave shows an error like:');
  console.log('     Failed to launch \'urn:?code=abc123...\' because the scheme does not have a');
  console.log('     registered handler.');
  console.log('   That is expected: the code is the part after "code=" (it expires in a few minutes).');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question('\n3. Paste that code here and press Enter: ', async (code) => {
    rl.close();
    try {
      await exchangeCodeForTokens({ clientId, clientSecret, code: code.trim() });
      console.log('\nSuccess — token saved to yahoo/token.json.');
    } catch (err) {
      console.error('\nToken exchange failed:', err.response?.data || err.message);
      process.exit(1);
    }
  });
}

main();
