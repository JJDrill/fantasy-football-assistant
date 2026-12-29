---
name: post-game-check
description: Use when the user wants a post-game review of a completed week in the "Kicker? I Hardly Know Her" Yahoo league — recap, challenge result, and a deep dive on every decision we made that week, separating what we controlled from what was luck.
---

# Post-Game Check

A **backward-looking** review of one completed week: what happened, which of our decisions
were good or bad **given what we knew when we made them**, and what was just chance.

**Scope (changed 2026-10-20):** no next-week planning. No trade scans, waiver targets, bye
planning, lineup sketches or legal-watch refreshes. Those belong to `pre-game-check`.
If something forward-looking turns up, give it **one line** under "Hand-offs to pre-game"
and stop there.

Chains `weekly-recap` and `challenge-tracker`.

**Owner reports:** follow `methodology/owner-reports.md` for everything the owner reads (full player names always; moves as one numbered
list with reasons and a PT deadline; the weekly schedule).

## Steps

1. Determine the week (default: most recently completed).

2. **Check live-data availability.** Run these **one at a time**: they share one
   Playwright profile, and parallel runs give a false `NOT_LOGGED_IN`.
   - `yahoo/get-matchup.js <week>` and `yahoo/get-scoreboard.js <week>` (box score, final)
   - `yahoo/run-challenge.js <week>` (challenge result, plus every team's starters/bench)
   - `yahoo/get-alerts.js <next week> 7` (our adds/drops/trades during the week, with timestamps)
   - **"No matchup found" in Weeks 15-17 is not proof of no game** (added 2026-12-23, Wk16 proposal 5, owner approved;
     all seasons). If `get-matchup.js` or `get-alerts.js <next week>` says "No matchup found" for a playoff week, open our
     team page (`/f1/109715/2`) and look for "Week N vs <team>" before writing "no game" or "no next-week matchup" in
     the hand-offs. Seeds 5-8 play a Consolation Bracket in Wks 16-17. The Wk15 post-game read `get-alerts 16`'s error as
     "eliminated, no Wk16 game", but we had a consolation game.
   - Sleeper weekly stats (`yahoo/sleeper-stats.js` → `getWeekStats`) for snaps, carries
     and targets
   - **Any game still live (usually MNF)?** (owner decision 2026-12-15, all seasons; Wk14's first run missed Gospel's Meyers
     and Maria's Little and graded "Gospel under 110" a hit, but it finished 110.18) Sweep the **whole league**, not just the
     teams you happen to notice: from `scout-league.js <week>` (every team's starters with `team`/`opponent`), list every
     starter on **every** team whose NFL team is in a live game, DEF and K included. Mark everything those points touch as
     **provisional**: each affected scouting row, challenge entry and `grade-league-decisions` pair, plus our matchup if
     either side has one. Name the teams and players in the week file's provisional notice. **Re-run the review once the
     game is final**, settle every provisional mark, and note which ones changed.

3. **Ask only for what live data couldn't get, in ONE message, before any analysis.**
   - No box score: ask for both teams' starters and bench points and the final score.
   - No challenge data: ask for whatever the week's rule needs, per
     `seasons/2026/Kicker I Hardly Know Her/reference/challenges.md`.
   - When everything worked, ask nothing. Never ask follow-ups mid-review; put open
     questions in the summary instead.

4. **Rebuild the decision log.** Read that week's file
   (`seasons/2026/Kicker I Hardly Know Her/week-NN.md`) and list every decision we made:
   each start/sit call, add/drop, waiver claim, trade sent or accepted, and any call where we
   chose to do nothing. For each one, note **what we knew at decision time**: ECR,
   usage, injury designation and practice trend, Vegas, and the reasoning written down then.
   Don't use anything learned afterward.

5. **Grade each decision on process first, then outcome.** Put each one in one cell:

   |  | Good result | Bad result |
   |---|---|---|
   | **Good process** | **Right call, paid off** | **Right call, bad luck**: keep doing it |
   | **Bad process** | **Wrong call, got away with it**: don't repeat it | **Wrong call, cost us** |

   - **Process** = was it the best call on the information available then, under our
     rules (`methodology/rules.md` for all seasons, `season-lessons.md` "This season's rules", health
     tiers)? A coin flip (a 1-3 spot ECR gap) called with a sensible tiebreak is good
     process **whichever way it lands**.
   - **Outcome** = points vs. the alternative, from the box score.
   - Mark each one **controllable** or **chance**. Chance includes TDs, in-game injuries,
     game script, and opponent players going off. Something we couldn't have known before
     lock isn't our mistake. Don't relitigate it with hindsight.
   - Only a "Wrong call" cell (cost us, or got away with it) can produce a lesson. "Right call, bad luck" cells confirm
     the process and **must not** change a rule.

6. **Margin analysis.**
   - Our bench vs. our starters: the best possible lineup in hindsight, and the gap.
     Then the gap **we could have known about** before lock. These differ, and only the
     second one counts against us.
   - Opponent: their bench mistakes, and whether the result hinged on them.
   - For a loss: the smallest set of swaps that flips it, each tagged knowable or chance.
     For a win: what would have flipped it the other way.

7. **Recap and challenge.**
   - Invoke `weekly-recap` (the short, fun version).
   - Invoke `challenge-tracker` for the final result (note it's pre-stat-correction).
   - **Top 3, league-wide** (added 2026-11-03): from `run-challenge.js` (every team's starters and bench), rank every eligible
     entry under that week's rule and post a table of the **top 3** with team, player, the stat the rule scores and the
     gap to 1st, so we can see how close it was. Add our best entry as a 4th row if we're not in the top 3. If the rule turns on
     a stat Yahoo doesn't show (e.g. yards, longest play), pull it from Sleeper (`getWeekStats`). Make **two versions**
     (added 2026-11-03):
     - **For us:** the markdown table above, with our row. It goes under "Challenge" in the week file and in the summary.
     - **To share with the league:** top 3 only, no row for us, as plain text in a fenced code block so it copies cleanly from
       the terminal and pastes into any group chat (markdown tables don't survive chat apps). One line per place, medals for
       rank, the stat line in plain words, and the gap to 1st. Example:
       ```
       🏈 Wk8 Jerry Rice Week: top starting WR
       🥇 Knights Who Say Ni: Tee Higgins, 32.5 (10 rec, 155 yds, 2 TD)
       🥈 Queen of the Damned: Ja'Marr Chase, 25.6 (11 rec, 141 yds, 1 TD), 6.9 back
       🥉 Dusty Bottoms: Michael Wilson, 22.8 (8 rec, 111 yds, 1 TD), 9.7 back
       (Pre-stat-correction)
       ```
       Save it in the week file too, under "Challenge", as "Shareable".
     - **Ties** (owner decision, 2026-12-05): start from `run-challenge.js`'s `challenge` output (`places`, `ranked`,
       `shareable`). It ranks with shared places (two tied for 1st, then 3rd) and names no winner when 1st is tied.
       Both versions must show the tie: every tied entry gets its own line, marked "TIE for 1st/2nd/3rd", and a tie for
       1st adds the "⚠️ TIE: ask the commissioner" line. You may add stat-line detail to the generated block, but never
       drop a tied entry or the tie marks. Only Week 6 has a tiebreak (team score), and the script applies it.

8. **Update the tracking logs** (record outcomes; these don't make next-week decisions):
   - **Source accuracy:** for each close call logged in
     `seasons/2026/Kicker I Hardly Know Her/reference/source-accuracy.md`, fill in actual points
     **and points excluding TDs** (−6 per rushing/receiving TD, Sleeper `rush_td`/`rec_td`),
     score each source ✓/✗/— both ways, and update both running records. A call where
     the two verdicts differ was decided by a TD: grade it as chance. Add the process grade from
     Step 5 in the notes, so a single result doesn't read as a rule change.
   - **Injury-risk tier tracker** in `seasons/2026/Kicker I Hardly Know Her/reference/season-lessons.md`:
     one row for every starter the week's `lineup-advice` pass gave a health tier: practice
     trend, final report, injury type, recently returned, play risk, limited risk, tier,
     **snap % that game vs. his average over the previous 2-3 healthy games** (Sleeper
     `off_snp`/`tm_off_snp`; a 10+ point drop = "Limited", "In-game" if he left injured,
     else "Full"), points, positional average, above/below. If a high-tier player was
     **benched**, log how he did in a note, since that's the ladder's other test.
   - **Cross-week audit** (same file): one line per week covering the margin analysis
     and any real "Wrong call" lessons.
   - **Matchup grades are retired** (2026-10-11, 7/21). Don't score them.
   - **Trades executed that week:** add a dated "how it played out" line to the entry in
     `trades.md` (both sides' points that week). Don't scan for new trades.
   - **Waiver log** (added 2026-10-24; league grading can't see roster moves): one row per add we
     made that week in `reference/waiver-log.md` (DEF and K streams included), from `get-alerts.js`
     `userTeamTransactions`. Record his ECR when added (from that week's pre-game notes, or archived
     FantasyPros `?week=N`), whether he started, his points (and excluding TDs), the dropped player's
     points that week, and the best player we could have had instead (the top scorer at that position
     who was a free agent at add time, if `get-free-agents.js` notes or the week file show it; else
     "—"). Grade it like a decision: process first (was it the best add on what we knew?), then
     outcome. For an earlier add still rostered, update its "Since" column (weeks started, points per start).
   - **Scouting accuracy** (added 2026-10-23, for learning): fill in Actual and Result
     (**hit / miss / push**, with the numbers) for that week's rows in
     `reference/scouting-accuracy.md`, then update its hit-rate-by-type table. Use the
     scoring rules in that file's header. Under each `## Other-team analysis: <team>` section in
     `scouting/week-NN.md`, add a short `### How it played out`: the hits and misses, and which
     misses were bad reads vs. luck. `scout-league.js <week>` re-run after the week gives every
     team's final roster points, which settles most rows.
   - **League-wide start/sit grading** (added 2026-10-23; the main evidence for our lineup rules):
     run `node yahoo/grade-league-decisions.js <week>` (on its own, not alongside another Yahoo
     script), then `node yahoo/grade-league-decisions.js --summary`. Add a dated section to
     `reference/league-decisions.md` with the new cumulative table, and say what moved: is the
     favorite still ~50% inside the coin-flip windows and well above it outside, and is the TE
     watch item (favorite only ~50% even outside the window) holding? Note any of our own calls
     that went against ECR outside a window. The summary also prints a **QB/DEF/K** table (added 2026-10-24:
     starters compared across teams, plus average points by ECR tier). Update that section too, and say
     whether DEF rankings are still near a coin flip (~55%), kickers still look random, and close QBs
     (gap under ~8) are still a coin flip, which would mean widening the QB window. **Wk13 post-game (2026 only):**
     revisit the QB implied-total tiebreak (owner chose "watch" on 2026-11-26, Wk11 lesson 3; 0-3 for us through Wk11):
     report our record on it since, plus league-wide QB pairs under ~8, and propose keep / drop / change. **Done 2026-12-08:
     kept, watch closed** (owner decision). **Wks 14-15 (2026 only): usage vs. Vegas in close RB calls** (owner chose "watch"
     2026-12-08, Wk13 lesson 2): for every RB coin flip, grade the call and record both teams' implied totals and which side
     usage and Vegas favored in `reference/source-accuracy.md`; bring the running record (Vegas 2-0 through Wk13) to the
     **season-end review**, which decides the candidate rule in `season-lessons.md` Rule 1 (RB line). Same check for RB
     pairs with a gap of 4-8: **done 2026-11-17** (RB window widened to ~8; keep reporting whether gaps 9-15 stay well above 50%). And for WR
     pairs within ~20 spots: if still near 55% from Wk10, propose a WR window (~10-20) in Rule 1. And
     for TE pairs where neither TE is top 3: if still near 50% at every gap from Wk10, propose "TE
     outside the top 3: every call is a toss-up; decide on targets, then health tier" in Rule 1. And
     for FLEX: `--summary` prints an RB-vs-WR table (split by which one FLEX ECR preferred, with a
     within-25-spots column). From Wk10, if WR-favored pairs are still near 50% and RB-favored near 70%,
     **and the close column now leans RB too**, propose making suggestion 7 ("lean RB in a close FLEX
     call") a Rule; if the close column still looks like a coin flip, propose dropping the lean instead; if FLEX pairs at gap 11-25 are still near
     60%, consider widening the FLEX window toward ~20. From Wk10,
     if the better-ranked kicker is still winning under ~50%, propose promoting "kickers are
     interchangeable" (`season-lessons.md` suggestion 6) to `methodology/rules.md` in Step 9.
   - **Our game, re-scored** (added 2026-10-24): the grader saves `matchup` in that week's decisions
     file, and `--summary` prints every week as a table: the margin, each side's swaps to the lineup ECR
     would have set, and the margin if both had followed ECR. Use it in Step 6 (margin analysis): a loss
     that flips only because of **our** swaps outside a coin-flip window is a "Wrong call, cost us"; one
     that flips only on **their** swaps is chance. Add the week's row to the "Our games, re-scored" table
     in `season-lessons.md`.
   - **Manager habits:** refresh the "Manager habits" table in `league-decisions.md` from `--summary`.
   - **Playoff odds** (added 2026-10-24): run `node yahoo/playoff-odds.js <week>` (on its own; it uses the Yahoo
     profile) and update the odds table in `season-lessons.md` (playoffs section). This records where we stand;
     pricing a trade with `--boost` is `pre-game-check`'s job.

9. **Lessons learned → process updates.** This is the main output of the review. For each
   "Wrong call" cell, and for any pattern now showing in the running records
   (source accuracy, scouting accuracy, waiver log, league-wide start/sit grading, health-tier tracker, cross-week audit), ask: **does a rule or skill need
   to change?** Check it against `methodology/rules.md` (all seasons), "This season's rules" in `season-lessons.md`, and the
   `lineup-advice` / `pre-game-check` / `waiver-targets` skills. For each candidate change, give:
   - the evidence (which weeks or calls, and the sample size),
   - the exact proposed wording and where it goes,
   - a recommendation: change now / watch (needs more weeks) / no change,
   - **scope** (added 2026-10-23): **all seasons** (`methodology/rules.md`; holds with any roster and
     league, marked Structural or Provisional) or **this season** (`season-lessons.md`; marked Rule or
     Suggestion). Also say if a this-season rule has earned promotion, or an all-seasons rule is contradicted.
   One week's "Right call, bad luck" result is never evidence for a change. Say "no process changes
   this week" when that's the honest answer. **Propose, don't apply.** The user decides,
   and changes are made after they say yes.

10. **Write the review into the week file** as a `## Post-game review` section, then
   **present one summary**:
   - **Result:** score, record, 2-3 sentence recap
   - **Decision scorecard:** every decision in its cell (Right call, paid off / Right call, bad
     luck / Wrong call, got away with it / Wrong call, cost us), with points gained or lost vs. the alternative
   - **Controllable vs. chance:** the margin, what we could have known, and what was luck
   - **Moves:** this review normally recommends none. If one can't wait for the 8:00am check, use the numbered step format
   - **Lessons learned and proposed process updates** (from Step 9): each with evidence and
     a change now / watch / no change recommendation. "None this week" is a fine answer
   - **Challenge:** winner, the top-3 table with our row (stat and gap to 1st), where we finished, and the shareable
     top-3 block (code block, ready to paste)
   - **Scouting accuracy:** this week's hit rate, by type, and the biggest miss
   - **Hand-offs to pre-game:** one line each, no analysis (e.g. "Luther Burden III's snaps
     dropped, check before Wk7"). The first pre-game check runs an hour later (Tue 8:00am PT) and sets up claims, so **always hand off**
     anything that affects them: IR players whose tag cleared, injuries to starters, and recommended adds that weren't made
   - **Report:** the absolute path of the HTML report (Step 11)

11. **HTML report** (added 2026-12-14, owner approved). After the week file's `## Post-game review` is written, turn the same facts
   into a polished, self-contained page. The markdown week file stays the source of record: copy numbers from it, don't re-derive them.
   - Write the spec to `seasons/2026/Kicker I Hardly Know Her/scouting/data/week-NN-report.json` (format at the top of
     `yahoo/render-report.js`), then run `node yahoo/render-report.js <spec.json> "seasons/2026/Kicker I Hardly Know Her/week-NN-report.html"`.
     The renderer does the styling (inline CSS, no scripts or external fonts, phone layout, light/dark via `prefers-color-scheme`);
     don't hand-write HTML.
   - **Sections, in order:** banner = result (`good` for a win, `bad` for a loss; headline "W 133.14-112.36", detail = record and
     opponent); a `warn` notice if anything was provisional (MNF live, pre-stat-correction), naming **every** team in the league with a
   starter still playing (from the Step 2 sweep), their live players, and which challenge entries and scouting rows hang on them (owner
   decision 2026-12-15); **Lineups**: a `bars` block of points by
     slot, us (`a`) vs. the opponent (`b`), **full** player names in `aNote`/`bNote`, then a table of both starting lineups with points;
     **Decision scorecard**: table (decision, cell, pts vs. alternative, controllable/chance), row tone `good` = Right call, paid off,
     `warn` = Right call, bad luck, `bad` = either Wrong call; **Best possible lineup**: stats (actual, hindsight-best, gap, knowable
     gap) and the swaps as a list; **Challenge**: the top-3 table with our row, and the shareable block as `code`; **Scouting
     accuracy**: hit rate and biggest miss; **Proposed process changes**: each as a yes/no question with the recommendation ("None
     this week" is fine); **Hand-offs to next week**: list.
   - **Open it** for the owner: on Windows, PowerShell `Start-Process "<absolute path to week-NN-report.html>"` (macOS `open`,
     Linux `xdg-open`). Skip silently if no desktop session is available (e.g. a headless worker), and give the path in the summary.

12. **Commit the review promptly** (added 2026-11-03; the Tue 8:00am PT check waits for it, since both use the Yahoo browser profile), and again after applying any approved process updates. Commit on the current
   branch with a message naming the week (e.g. `Wk9 post-game: ...`), including the HTML report and its spec. Then push the current
   branch (`git push`) (changed 2026-12-01: owner wants every check pushed). Don't open a PR unless asked.
