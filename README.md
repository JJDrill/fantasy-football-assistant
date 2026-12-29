# Fantasy Football Assistant

A personal Claude Code assistant for the Yahoo Fantasy Football league **"Kicker? I Hardly
Know Her"** — lineup advice, waiver/trade help, and tracking the league's 15 weekly $10
side-challenges.

## Status

Yahoo's Fantasy Sports API access is pending approval (applied via
[sports.yahoo.com/developer/access](https://sports.yahoo.com/developer/access/); first
application got no reply, **resubmitted 2026-10-21**). Until approved, API calls return
`RBAC: access denied` — check with `node yahoo/smoke-test-leagues.js`. Until
that comes through, all five skills below work in a **manual mode** — they'll ask you to
paste or screenshot whatever they need from the Yahoo app instead of fetching it
automatically. Once API access is approved and OAuth is set up (see below), the same
skills switch to using live data automatically — no changes needed on your end.

## Skills

Invoke these from Claude Code by describing what you want, or by name. Each one is defined
in `.claude/skills/<name>/SKILL.md`.

| Skill | What it does |
|---|---|
| `challenge-tracker` | Tells you who's winning (or won) a given week's $10 side-challenge, per the rules in `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md`. |
| `lineup-advice` | Start/sit recommendations for your roster for a given week. |
| `waiver-targets` | Suggests free-agent pickups based on your roster needs. |
| `trade-analyzer` | Evaluates a specific trade offer (your side vs. theirs). |
| `weekly-recap` | Generates a flavorful, data-grounded recap/trash-talk writeup of your matchup. |
| `team-scout` | Weekly scouting: a summary row for every team, plus full reports on this and next week's opponents and live trade partners (`node yahoo/scout-league.js <week>`). Separately, `node yahoo/grade-league-decisions.js <week>` grades every manager's start/sit calls to test our lineup rules (`reference/league-decisions.md`). |
| `make-moves` | Makes lineup swaps you approved (starting slots and bench) in a visible Chrome window. Waiver claims (creating, ordering, canceling) are switched off for the rest of the 2026 season, so you make them by hand; first live use is next season, on a low-stakes claim you approve, with no other claim pending. Free-agent adds, plain drops, trades and IR moves stay with you. |

**Example prompts:**
- "Who's winning this week's challenge?"
- "Help me set my lineup for this week."
- "Should I add anyone off waivers?"
- "Is this trade fair: I give up X, get Y?"
- "Write me a recap of this week's matchup."

In manual mode, just answer whatever the skill asks for (usually a screenshot or copy/paste
of a roster, matchup, or scoreboard from the Yahoo app).

## Setup (for live data)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Register a Yahoo Developer app** at [developer.yahoo.com/apps/create](https://developer.yahoo.com/apps/create/):
   - Redirect URI: `urn:ietf:wg:oauth:2.0:oob` (Yahoo's app-creation form rejects the bare
     string `oob`, even though Yahoo's own docs reference it — use the full URN instead)
   - API Permissions: **Fantasy Sports**, Read access (only available after Yahoo approves
     your [Fantasy Sports API access request](https://sports.yahoo.com/developer/access/) —
     apply there first if you haven't)

3. **Create your local `.env`:**
   ```bash
   cp .env.example .env
   ```
   Fill in `YAHOO_CLIENT_ID` and `YAHOO_CLIENT_SECRET` from your app's details page. Leave
   `YAHOO_LEAGUE_KEY` blank for now.

4. **Run the OAuth login** (one-time, opens a URL for you to approve in a browser):
   ```bash
   node yahoo/setup-auth.js
   ```

5. **Discover your league key:**
   ```bash
   node yahoo/smoke-test-leagues.js
   ```
   Copy the `league_key` for "Kicker? I Hardly Know Her" into `.env` as `YAHOO_LEAGUE_KEY`.

## Setup (browser scraping — works now, no API approval needed)

While Yahoo's API access is pending, the skills can get live data via Playwright browser
automation instead:

1. `npm install` (installs `playwright` too)
2. `npx playwright install chromium` (one-time, downloads the browser binary)
3. `node yahoo/login.js` — opens a browser window, log into Yahoo once. Your session is
   saved in `yahoo/.playwright-profile/` (gitignored) and reused by every script below.
4. That's it — `challenge-tracker`, `lineup-advice`, `trade-analyzer`, `waiver-targets`,
   and `weekly-recap` will now use `node yahoo/get-*.js` / `node yahoo/run-challenge.js`
   automatically instead of asking you to paste screenshots.

**Note:** This setup is specific to the "Kicker? I Hardly Know Her" league (hardcoded league
ID and URL in `yahoo/pages/base-page.js`). To use this for a different league, you'd need to
update the league constants in that file.

If a script ever fails with `NOT_LOGGED_IN`, just run `node yahoo/login.js` again.

## Setup (approved lineup moves and claims)

The `make-moves` skill uses its own Google Chrome profile through the Playwright MCP server in `.mcp.json`. To sign in (once, and again
whenever Yahoo signs you out):

```bash
npm run yahoo:moves-login
```

Sign in to Yahoo in the window that opens, check that your team page shows, then close the window. If Chrome offers to sign the
browser itself in to Google or sync, decline. The profile lives in `%LOCALAPPDATA%\FantasyFootball\yahoo-moves-chrome-profile`, outside
the repo, and is separate from your normal browser and from the scripts' profile above. Start a new Claude session after first setup so the tools load.

## Project structure

```
yahoo/                  Yahoo OAuth + API client (auth.js, client.js) and the weekly
                         challenge evaluator engine (challenge-config.js, evaluate-challenge.js)
methodology/             Cross-season methodology (standing rules, source tiering, injury-cache protocol)
seasons/2026/Kicker I Hardly Know Her/reference/
                         League rules, weekly challenge definitions, and other
                         2026/this-league-specific reference data
.claude/skills/           The five skills listed above
docs/superpowers/         Design spec and implementation plan for this project
```

## Notes

- Secrets (`.env`, `yahoo/token.json`) are gitignored and never committed.
- The league's full rules are in
  `seasons/2026/Kicker I Hardly Know Her/reference/2026_League_Rules.pdf`; the 15 weekly
  challenges are summarized in
  `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md`.
