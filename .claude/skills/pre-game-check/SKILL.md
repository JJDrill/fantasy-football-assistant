---
name: pre-game-check
description: Use when the user wants to prepare for an upcoming week/game in the "Kicker? I Hardly Know Her" Yahoo league — lineup set correctly, no inactive starters, trades accounted for, challenge rule known, plus (first check of the week) byes, waiver targets, trade scan and legal watch list.
---

# Pre-Game Check

Runs a full readiness checklist before a week's lineup locks: confirms the lineup, flags
inactive/out/bye starters, accounts for any recent trades, and surfaces the week's $10
challenge rule. Chains `lineup-advice` and `challenge-tracker` — for a deeper dive on
either individually, use those skills directly instead.

**Owner reports:** follow `methodology/owner-reports.md` for everything the owner reads (full player names always; moves as one numbered
list with reasons and a PT deadline; the weekly schedule).

## Steps

1. Determine the week (default: current).

2. **Check live-data availability** for everything this checklist needs:
   - `yahoo/get-matchup.js` (roster data, used by `lineup-advice`)
   - `yahoo/run-challenge.js` (challenge data, used by `challenge-tracker`)
   - `yahoo/get-alerts.js <week> [days=7]` (stands in for Yahoo app alerts). It returns
     `rosterTrendFlags` (players on your roster or your opponent's who appear in Yahoo's
     league-wide Transaction Trends, with adds/drops counts and a
     `dropping`/`adding` direction), `recentLeagueTransactions` (this league's adds,
     drops, trades and vetoed trades in the window), and `userTeamTransactions`.
     It also returns `userTeamNotes`: `pending` (your pending waiver claims, each with
     add/drop, claim order and process date; pending trades, both ones you proposed and
     offers to you, come through as `kind: "trade"` with Yahoo's raw text and link; anything
     else as `kind: "other"`), `waiverPriority`, and `irUsage`.
     Report pending claims in the checklist. Check that each claim's drop still makes
     sense, and that claim order matches what matters most given the waiver priority
     (the league uses a rolling list, so winning claim 1 drops you to the bottom before
     claim 2 processes). Also check the live roster for an IR-slotted player whose tag
     is no longer O/IR (e.g. reset to Q). Yahoo blocks every add until he's moved to BN
     (Error #845).

   Try each; note which succeed and which fall back (missing script, expired session,
   Yahoo API not yet approved — all expected until OAuth + Yahoo API approval is done).

   **"No matchup found" in Weeks 15-17 is not proof of no game** (added 2026-12-23, Wk16 check #2 proposal 5, owner
   approved; all seasons). When `get-matchup.js` (or `get-alerts.js`) says "No matchup found" in a playoff week, open our
   team page (`/f1/109715/2`) and look for "Week N vs <team>" before writing "no game". Seeds 5-8 play a Consolation
   Bracket in Wks 16-17. Wk16 check #1 wrote "eliminated, no game" because the scraper missed the consolation list; the
   owner caught it in Yahoo. If the team page shows an opponent, treat the script result as a scraper bug: fix it or work
   from the team page, and run the full check against that matchup.

3. **Ask only for what live data couldn't get, in ONE combined message, before any
   analysis.** When every script in Step 2 worked, ask nothing and go straight to Step 4
   (changed 2026-10-08: the user doesn't want to be asked about trades or concerns).
   - If live roster data is unavailable: ask the user to paste or screenshot their
     current roster (starters and bench, with positions).
   - If live challenge data is unavailable: ask for whatever this week's specific
     challenge rule requires per `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md` (e.g. Week 3 needs every
     team's starting kicker's points).
   - **Don't ask about trades.** Pending trades come from `get-alerts.js`
     (`userTeamNotes.pending`, `kind: "trade"`). Completed, vetoed and canceled ones come
     from its league transactions (a canceled trade appears as "Vetoed Trade"). Cross-check
     `trades.md`: an entry marked proposed that's no longer pending and didn't complete was
     rejected or canceled, so update its status. Only if `get-alerts.js` failed, ask: "Any
     trades proposed or waiting on a response that I should know about?"
   - **Don't ask about Yahoo app alerts.** Use `get-alerts.js` instead. Only if it
     fails, fall back to asking: "Any Yahoo app alerts (mass add/drop notifications,
     injury alerts, etc.) you want looked into?" Either way, evaluate each flag the
     same way: a mass-drop number alone is usually normal streaming churn (common for
     K/DEF, which get streamed weekly), or a reaction to news already known (e.g. a
     player already on IR). Check it against the player's actual injury/legal status,
     ECR and Vegas implied total before deciding whether it matters, and say so explicitly either
     way rather than letting the raw number imply concern.
   - **Log the owner's own moves** (added 2026-12-01, Wk12 post-game lesson 3, owner approved; all seasons, process).
     From `get-alerts.js` (`userTeamTransactions`) and the live roster/lineup in `get-matchup.js`, list any of our
     transactions or lineup changes since the last check that the week file doesn't record, and add a one-line entry
     (what, when, why if known). If the why isn't known, note "reason not given" rather than inferring one. (Wk12: the
     owner's Sun 9:14am K swap wasn't logged, so the post-game had to guess its reason.)
   - **Don't ask what's worrying the user.** The checklist already covers every injury tag,
     bye and close call. They'll say so if something else matters.

   If a message was needed, don't proceed to Step 4 until it's answered. Never ask a follow-up mid-checklist —
   if something else comes up while running Step 4, note it in the final summary instead
   of interrupting.

4. **Run the rest of the checklist without further questions**, using whatever was
   gathered in Step 3:
   - Invoke the `lineup-advice` skill for start/sit recommendations against the
     roster. **Re-pull FantasyPros ECR (`yahoo/fantasypros-ecr.js`) at every check, not
     just the first** (added 2026-10-26). Never confirm a lineup on ranks more than ~24h
     old, and re-rank each slot's best bench or free-agent alternative. In Wk7, a check
     confirmed the lineup on 2-day-old ranks, and the re-pull 30 minutes later found
     Rodgers over Mahomes (+6.08).
   - Cross-check for inactive/out/bye starters: if live roster data included status
     flags, check them directly. Regardless of whether flags were present, get each
     starter's injury/availability status per the shared cache protocol in
     `methodology/injury-cache-convention.md` — reuse a fresh cached entry if one
     exists, otherwise `WebSearch` and record it there. Flag anything uncertain rather
     than asserting confidently. Cite sources for anything surfaced.
   - If a completed trade shows in the league transactions but not in the roster data,
     note it explicitly rather than trying to resolve it automatically; it needs a fresh
     roster fetch.
   - **Trades, always:** for any trade that comes up in this pass (one the user mentions,
     an incoming offer, a `trade-finder` candidate, or an idea you raise yourself), run
     `trade-analyzer` on it without asking. Then make sure `seasons/2026/Kicker I Hardly Know Her/trades.md`
     reflects it: new entries for new trades, and dated status updates for existing ones
     (proposed / accepted / vetoed / canceled / dropped).
   - Invoke the `challenge-tracker` skill for this week's $10 challenge rule — surfaced
     here because some challenge rules constrain lineup choices (e.g. a challenge scored
     on starting kicker points), worth knowing before locking the lineup.
   - **First pre-game check of the week only** (**Tue 8:00am PT**, moved from Wed 9:00am on 2026-12-29, owner approved, so claims go in
     before they process Tuesday night; see `methodology/owner-reports.md` section 1; moved here from
     `post-game-check` 2026-10-20). Later checks that week skip these unless something
     changed, like an injury or a trade response:
     - **Waivers lead this check.** Do these first and report them first: claim deadline (PT), IR players that block adds, targets, drops,
       and backup claims in order. Invoke `waiver-targets` (uses `yahoo/get-free-agents.js`).
     - **Bye planning:** list byes for this week and next week that hit our roster, and
       plan cover adds (when to add, who to drop).
     - **Yahoo's own suggestions** (added 2026-10-21): run `yahoo/get-yahoo-suggestions.js`
       (team page "Add/drop suggestions" tab, plus the sit/start tab text). Check each suggested
       add/drop against FantasyPros ECR, byes and planned cover adds, and give a one-line verdict
       on each. Yahoo works from its own projections, so treat these as names worth checking,
       not a signal. The trade tab is paid (Yahoo Fantasy Plus) and isn't read.
     - **Invoke `team-scout`** (added 2026-10-23; uses `yahoo/scout-league.js`): a summary row for every team, full
       reports only for this and next week's opponents and live trade partners, writing
       `scouting/week-NN.md` and logging its predictions in `reference/scouting-accuracy.md`. Its trade fits feed
       `trade-finder` below.
     - Invoke `trade-finder` (uses `yahoo/get-all-rosters.js`), and re-check every open
       or watch-list entry in `trades.md` against current rosters.
     - **Legal watch-list refresh:** check every open entry in
       `seasons/2026/Kicker I Hardly Know Her/reference/legal-watch-list.md` (`WebSearch` the player plus
       the concern), update the row, and mark it `Resolved` with a one-line outcome once
       settled. Only clear `Unverified` with a Tier 1 source (`methodology/trusted-sources.md`).
       Append any new off-field flag from this pass, rumors included (marked `Unverified`).
     - Pick up any "Hand-offs to pre-game" lines in the previous week's post-game review.
     - **Lock-day check: a fixed timed run, Sunday 8:45am PT, every week, every season** (added 2026-11-26, Wk11
       post-game lesson 1; **changed 2026-12-22, Wk15 post-game lesson 1, owner approved, all seasons**, after the
       check started late 4 times: Wk7, Wk8, Wk11, Wk15). It is no longer a note "for the owner/coordinator to
       trigger": a recurring Orca automation runs it at **8:45am PT every Sunday** (timezone America/Los_Angeles;
       after the ~8:30am PT inactives, 75 minutes before the 10am PT lock). It runs a full check with an ECR re-pull,
       inactives, kickoff times and weather. At check #1, confirm in the report that the automation is in place
       (state it as "Lock-day check: Sun MM/DD 8:45am PT, timed run"); if it's missing or disabled, say so at the top
       of the checklist and ask the owner to restore it. Don't write it up as a to-do to trigger by hand. Add a check
       before any Thursday/Saturday lock that involves a close call. **If any check starts after a lock, say so in its
       first line** and log it as a slip. A check that starts under 30 minutes before the lock confirms injuries only,
       and logs the skipped re-pull as a slip.
   - **Thursday 3:00pm check: confirm the claims first** (added 2026-12-29, owner approved). From `get-alerts.js` (`userTeamTransactions`,
     `pending`) and the live roster: which claim won, who was dropped, and where the new player landed. A claimed player lands on the
     bench, so give the step to start him if he should. If every claim failed, re-check who is a free agent now.
   - **Close out open to-dos, every check** (added 2026-10-20, after trade #17 was planned
     for "Sunday night" and quietly never sent). Re-read this week's file (and last week's,
     on the first check) for every "Still to do", "send after…", "Sunday:", checklist item
     or planned trade/claim. Mark each one in the week file as **done** (verified via
     `get-alerts.js` or `get-matchup.js`), **dropped** (with a one-line reason), or
     **carried over** (with a new date). Nothing stays open without a status. Mirror
     any trade status in `trades.md`.
   - **Carry every close-call option forward, every check** (added 2026-12-29, Wk16 post-game lesson 1, owner approved; all
     seasons). Every option in this week's close-call tables, **free agents included**, goes into each later check that week with a
     fresh ECR, injury tag and move cost, until the call is settled or the option locks. If one is ruled out, write why. **Recount the
     drops an add needs whenever one of our players can move to or from an IR slot** (ruled O, or his tag cleared). (Wk16: free agent
     Ollie Gordon II was the top-ranked FLEX option Friday morning and was cleared that day, but the next two checks left him out, and
     Saturday's still counted 2 drops when moving Chase Brown to IR made it 1. He came up again 65 minutes before lock: −10.3.)
   - Run the Yahoo scripts **one at a time**. They share a Playwright profile, and parallel
     runs give a false `NOT_LOGGED_IN`.

5. **Present one consolidated go/no-go checklist:**
   - **Moves, first:** every recommended change as one numbered step list, checked against the live roster, deadline in PT above it, or
     "No moves needed." (`methodology/owner-reports.md` section 3)
   - (First check of the week) **Waivers next:** claim deadline, IR blocks, targets, drops, backup claims in order
   - (Thursday) **Claim results:** won or failed, who was dropped, where the new player is
   - Lineup: confirmed / N changes suggested (in the step list)
   - Inactive starters: none found / list
   - Trades: none pending / pending trade X (with `trade-analyzer` verdict) / roster
     doesn't yet reflect completed trade X
   - This week's challenge rule: one-line summary
   - Open to-dos: each one's status (done / dropped / carried over)
   - (First check of the week) Byes and cover plan, Yahoo's add/drop
     suggestions with a verdict on each, top trade
     candidate (with its verdict) or "nothing worth pursuing", legal watch-list changes, and the `team-scout`
     summary (opponent's top strengths and weaknesses, league-wide findings)
   - Report: the absolute path of this check's HTML report (Step 6)

6. **HTML report, every check** (added 2026-12-14, owner approved). After the week file has this check's section, turn the same
   facts into a self-contained page, one per check. The markdown week file stays the source of record: copy from it, don't re-derive.
   - Write the spec to `seasons/2026/Kicker I Hardly Know Her/scouting/data/week-NN-pregame-N.json` (N = the check number; format at the
     top of `yahoo/render-report.js`), then run
     `node yahoo/render-report.js <spec.json> "seasons/2026/Kicker I Hardly Know Her/week-NN-pregame-N.html"`. The renderer does the
     styling (same look as the post-game report: inline CSS, no scripts or external fonts, phone layout, light/dark); don't hand-write HTML.
     Short verification passes (e.g. "owner moves verified") don't get a report unless the owner asks.
   - **Sections, in order:**
     1. **Banner, go/no-go:** `good` "GO: lineup set, nothing to change" or `bad` "NO-GO: N changes needed in Yahoo"; the detail
        gives the count and the first deadline in PT (e.g. "before Sun 12/13 10:00am PT"). `warn` notices for
        anything time-sensitive (waiver deadline, Thursday lock, a starter's game-time decision).
        **Moves** come right under the banner as their own section: one `steps` block (deadline, then a move and reason per step; an empty list
        prints "No moves needed."). On the first check, **section 5 (Waivers and claims) moves up to sit right after it**; on Thursday, the
        claim results do.
     2. **Lineup by slot:** table with slot, player, ECR (positional and FLEX), opponent and kickoff (PT), Yahoo tag/status,
        recommended action; row tone `bad` for a change needed, `warn` for a close call or a tagged starter, `good` otherwise.
     3. **Close calls:** for each, the options, ECR gap vs. the window, implied totals for both teams, usage, health tier, and
        the reasoning for the pick (from `lineup-advice`).
     4. **Opponent scouting:** forecast for both teams (`bars` us vs. them by slot is welcome), their strengths and weaknesses
        (first check of the week; later checks: "unchanged since check #1" plus any new tag on their starters).
     5. **Waivers and claims:** recommended adds/drops and claims with claim order and processing deadline (PT), pending claims
        from `get-alerts.js`, and Yahoo's suggestions with verdicts (first check).
     6. **Injuries and weather:** every tagged or on-report player (ours and the opponent's starters), with source and when
        checked; weather notes for our games.
     7. **Challenge:** this week's rule and whether it changes anything.
     8. **Next check:** when it runs (PT) and what it will look at (practice reports, inactives, ECR re-pull, claim results).
        Always list the Sunday 8:45am PT timed lock-day check.
   - **Open it** for the owner: on Windows, PowerShell `Start-Process "<absolute path to the .html>"` (macOS `open`, Linux
     `xdg-open`). Skip silently if no desktop session is available (e.g. a headless worker), and give the path in the checklist.

7. **Commit every check** (added 2026-11-03). After the week file and any reference files are updated, commit them on the
   current branch with a message naming the week and check (e.g. `Wk9 check #3 (Sat): ...`; full player names here too), even when the check found no
   changes ("no changes" is the record that the check happened), including that check's HTML report and spec. Then push the
   current branch (`git push`) (changed 2026-12-01: owner wants every check pushed). Don't open a PR unless asked.
