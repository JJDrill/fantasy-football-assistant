# Week 16 — no matchup (eliminated, 6-9, 7th)

## Pre-game check #1 (2026-12-23, Wed PT; `pre-game-check`, first check of the week)

**Result: GO, nothing to set. We have no Week 16 game.** Yahoo shows no Wk16 matchup for us (eliminated; Wks 16-17 are the top 4's playoffs: Knights, Russini,
Brigid, Queen). No $10 challenge this week (Wk15 Longest Pass was the last one, per `reference/challenges.md`). Nothing asked of the owner.

Scripts (one at a time):
- `get-matchup 16`: **"No matchup found for team 2 in week 16"** (expected; same as the Wk15 post-game found).
- `get-alerts 16 7`: same error, so `get-alerts 15 3` was used for pending items, waiver priority, IR and league moves (same fallback as the Wk15 post-game).
- `get-all-rosters`: worked; used for our current roster and tags.
- Not run, because each needs a Wk16 matchup or has nothing to act on: `run-challenge` (no Wk16 challenge), `fantasypros-ecr` / `lineup-advice` (no lineup that
  scores), `get-free-agents` / `waiver-targets` and `get-yahoo-suggestions` (no game to improve, and adds are blocked anyway, see IR below), `scout-league` /
  `team-scout` (no opponent; the playoff teams' games don't affect us), `trade-finder` (trade deadline passed Fri 11/21).

### Owner moves since the last check (logged per Step 3)

None. `userTeamTransactions` is empty for 12/20-12/23, and the roster matches the Wk15 lineup as the owner left it.

### Pending items, waivers, IR (`get-alerts 15 3`)

- **No pending claims or trades.** Waiver priority **5** (was 8 before the Wk15 claim run).
- **IR 2 of 2, and both IR players are now tagged Q:** Quinshon Judkins (Q, was O) and Colston Loveland (Q, was O). A Q player can't hold an IR slot, so **Yahoo will
  block every add or claim (Error #845) until both are moved to BN**. That needs **one drop**: 14 named active players today (15 allowed), so the second move off IR needs
  a spot. This matters only if the owner wants to make any move in Wks 16-17; we have no games, so no action is recommended.
- Alerts on our players: Chiefs DEF dropping (26k, post-week streaming churn), Bucs DEF adding (20k), Woody Marks dropping (5.8k), Loveland adding (12k, back from IR).
  None matters to an eliminated team.
- League moves (12/20-12/23): Knights added Texans DEF / dropped Packers DEF; Queen added Mike Gesicki; Lil Unk Rayrays added Matt Gay / dropped Drew Stevens; Russini
  added Xavier Hutchinson (12/20).

### Current roster (`get-all-rosters`, 12/23)

QB Allen, RB Corum, RB Chase Brown (Q), WR St. Brown (Q), WR Pickens, TE Likely, W/R/T Concepcion, K McLaughlin, DEF Chiefs; BN Marks, Burden, Mahomes, Barner,
Buccaneers DEF; IR Judkins (Q), Loveland (Q). None of these points count this week.

### Early games (Thu 12/24, Fri 12/25), FYI only

None of our players' points count (no matchup), so no lock times matter. For the record, in PT: Thu 12/24 5:15pm HOU at PHI (Marks); Fri 12/25 10:00am GB at CHI
(Burden, Loveland), 1:30pm BUF at DEN (Allen), 5:15pm LAR at SEA (Corum, Barner). Sources: [CBS Sports](https://cbssports.com/nfl/news/2026-nfl-christmas-games-schedule-matchups-tv-channels),
[FBSchedules](https://fbschedules.com/nfl-schedule-2026-week-16-tv-slate-finalized/).

### Byes and cover plan

No byes matter: no Wk16 or Wk17 games for us. No cover adds.

### Legal watch list

Pickens (Unverified PED claim) re-checked 2026-12-23: nothing new, no Tier 1 report; he played Wk15. Row updated; stays open per protocol. No new flags.

### Hand-offs from the Wk15 post-game

| Hand-off | Status |
|---|---|
| None for 2026 lineups (no Wk16 matchup) | **Done**: confirmed, `get-matchup 16` finds no game |
| Season-end review items (coin-flip default to ECR favorite, RB usage-vs.-Vegas watch, health ladder, scouting types) | **Carried over** to the season-end review (not scheduled yet; owner's call when) |
| St. Brown, Brown tagged Q, cause not found | **Dropped**: matters only if games were still played; no games for us |

### Open to-dos

| Item | Status |
|---|---|
| Wk15 Longest Pass: Thu 12/24 stat corrections could change the Allen/Purdy 50-yd tie | **Carried over** to the one-off automation "Week 15 Longest Pass final" (Fri 12/25 9:00am PT, enabled) |
| Lock-day check | Sun 12/27 8:45am PT, timed run (automation enabled). **Nothing to check: no Wk16 game** (see recommendation below) |

### Automations (`orca automations list`, 12/23)

All enabled: Sun 8:45am final pre-game check (next 12/27), Wed 9am first pre-game check (next 12/30), Tue 7am post-game review (next 12/29), Thu 3pm re-check
(next 12/24), plus the one-off Wk15 Longest Pass final (12/25 9am). **Recommendation for the owner:** pause the four weekly ones until the 2027 season (they will run
Wks 16-17 with nothing to check), keeping the 12/25 Longest Pass run. Not changed here; the owner's call.

Report: `seasons/2026/Kicker I Hardly Know Her/week-16-pregame-1.html`.
