# Fantasy Football Assistant

A personal Claude Code assistant for the Yahoo Fantasy Football league **"Kicker? I Hardly
Know Her"** — lineup advice, waiver/trade help, and tracking the league's 15 weekly $10
side-challenges.

## Status

Live data comes from **browser scraping**: Playwright scripts in `yahoo/` read the Yahoo
Fantasy website using a saved, logged-in browser session (see
[Setup](#setup-browser-scraping)). The skills call these scripts themselves; there's
nothing to paste.

The official Yahoo Fantasy Sports API is **not available**. Access was requested twice
(the second time on 2026-10-21) and never approved, so API calls return
`RBAC: access denied` even with a valid login. The OAuth code (`yahoo/auth.js`,
`yahoo/client.js`, `setup-auth.js`) is kept in case that ever changes; see
[Yahoo API (not available)](#yahoo-api-not-available).

## Skills

Invoke these from Claude Code by describing what you want, or by name. Each one is defined
in `.claude/skills/<name>/SKILL.md`.

Listed roughly in the order of a league week.

| Skill | What it does |
|---|---|
| `pre-game-check` | Gets you ready for the coming week: lineup set correctly, no inactive starters, trades accounted for, this week's challenge rule known. The first check of the week also covers byes, waiver targets, a trade scan and the legal watch list (players with arrests or possible suspensions). Run it several times a week (it commits after each check). |
| `lineup-advice` | Start/sit recommendations for your roster for a given week. |
| `waiver-targets` | Suggests free-agent pickups based on your roster needs. |
| `trade-analyzer` | Evaluates a specific trade offer (your side vs. theirs) and logs it. |
| `trade-finder` | Scans the whole league for trades worth proposing, instead of judging one offer. |
| `team-scout` | Weekly scouting: a summary row for every team, plus full reports on this and next week's opponents and live trade partners (`node yahoo/scout-league.js <week>`). Separately, `node yahoo/grade-league-decisions.js <week>` grades every manager's start/sit calls to test our lineup rules (`reference/league-decisions.md`). |
| `challenge-tracker` | Tells you who's winning (or won) a given week's $10 side-challenge, per the rules in `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md`. |
| `post-game-check` | Reviews a finished week: recap, challenge result, and a look at every decision we made, separating what we controlled from what was luck. |
| `weekly-recap` | Generates a flavorful, data-grounded recap/trash-talk writeup of your matchup. |

**Example prompts:**
- "Run the pre-game check for this week."
- "Help me set my lineup for this week."
- "Should I add anyone off waivers?"
- "Is this trade fair: I give up X, get Y?"
- "Find me some trades."
- "Scout the league for this week."
- "Who's winning this week's challenge?"
- "Do the post-game review for last week."
- "Write me a recap of this week's matchup."

If a script can't get something (for example, the Yahoo session has expired), the skill
falls back to asking you for a screenshot or copy/paste from the Yahoo app.

## Setup (browser scraping)

The skills get live data through Playwright browser automation:

1. `npm install` (installs `playwright` too)
2. `npx playwright install chromium` (one-time, downloads the browser binary)
3. Log into Yahoo once. The session is saved in `yahoo/.playwright-profile/` (gitignored)
   and reused by every script below.
   - **Yahoo-password accounts:** `node yahoo/login.js` opens a browser window; sign in there.
   - **"Sign in with Google" accounts (e.g. a Gmail address):** Google refuses sign-in from
     browsers that Playwright controls ("This browser or app may not be secure"), so
     `login.js` can't finish. Copy a logged-in session from another checkout instead. Only
     these files are needed (the full profile is several GB of cache):
     `Local State` plus `Default/{Network,Preferences,Local Storage,Session Storage,Web Data}`.
4. That's it. The skills now run the `node yahoo/*.js` scripts themselves (rosters, matchups,
   free agents, challenge standings) instead of asking you to paste screenshots.

**Note:** This setup is specific to the "Kicker? I Hardly Know Her" league (hardcoded league
ID and URL in `yahoo/pages/base-page.js`). To use this for a different league, you'd need to
update the league constants in that file.

If a script ever fails with `NOT_LOGGED_IN`, redo step 3.

## Yahoo API (not available)

Kept for reference. These steps only work once Yahoo approves Fantasy Sports API access for
your account, which hasn't happened (see [Status](#status)).

1. **Register a Yahoo Developer app** at [developer.yahoo.com/apps/create](https://developer.yahoo.com/apps/create/):
   - Redirect URI: `urn:ietf:wg:oauth:2.0:oob` (Yahoo's app-creation form rejects the bare
     string `oob`, even though Yahoo's own docs reference it — use the full URN instead)
   - API Permissions: **Fantasy Sports**, Read access (only available after Yahoo approves
     your [Fantasy Sports API access request](https://sports.yahoo.com/developer/access/) —
     apply there first if you haven't)

2. **Create your local `.env`:**
   ```bash
   cp .env.example .env
   ```
   Fill in `YAHOO_CLIENT_ID` and `YAHOO_CLIENT_SECRET` from your app's details page. Leave
   `YAHOO_LEAGUE_KEY` blank for now.

3. **Run the OAuth login** (one-time). It opens Yahoo's approval page in a Brave private
   window (or prints the link with `--no-open`), with your email pre-filled if `YAHOO_USERNAME`
   is set in `.env`. Before signing in, press F12, open the **Network** tab and tick
   **Preserve log**. After you sign in (and click **Agree**, if Yahoo asks; it skips that page
   for an app you've approved before), the page doesn't change and the console only says
   "Failed to launch 'urn:'". The browser hides the code there. Filter the Network tab on
   `authorize`, click the `oauth2/authorize` request (status 302), and read the **Location**
   response header: `urn:ietf:wg:oauth:2.0:oob?code=...`. Paste the part after `code=`
   (it expires in a few minutes):
   ```bash
   node yahoo/setup-auth.js
   ```

4. **Discover your league key:**
   ```bash
   node yahoo/smoke-test-leagues.js
   ```
   Copy the `league_key` for "Kicker? I Hardly Know Her" into `.env` as `YAHOO_LEAGUE_KEY`.

## Project structure

```
yahoo/                  Yahoo OAuth + API client (auth.js, client.js) and the weekly
                         challenge evaluator engine (challenge-config.js, evaluate-challenge.js)
methodology/             Cross-season methodology (standing rules, source tiering, injury-cache protocol)
seasons/2026/Kicker I Hardly Know Her/reference/
                         League rules, weekly challenge definitions, and other
                         2026/this-league-specific reference data
.claude/skills/           The skills listed above
docs/superpowers/         Design spec and implementation plan for this project
```

## Notes

- Secrets (`.env`, `yahoo/token.json`) are gitignored and never committed.
- The league's full rules are in
  `seasons/2026/Kicker I Hardly Know Her/reference/2026_League_Rules.pdf`; the 15 weekly
  challenges are summarized in
  `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md`.
