# Week 13 — vs. Russini's Source (9-3)

## Pre-game check #1 (2026-12-01, Tue ~6:30pm PT; `pre-game-check`, first check of the week)

Scripts (one at a time): `get-matchup 13` (twice, see below), `get-alerts 13 3`, `fantasypros-ecr.js` (Wk13, **12/1-12/2, only 10-11 experts**: early-week ranks),
`get-free-agents` (DEF, TE, RB, WR, K, QB), `get-matchup 14` (byes), `get-yahoo-suggestions`, `scout-league 13`, `run-challenge 13`. **All worked; nothing asked of
the owner.** Sleeper Wks 10-12 usage (the Yahoo-ID join in `sleeper-stats.js` misses most of our players, so usage was matched by Sleeper id by name; tooling note
below). Vegas from Covers (lines as of 12/1); kickoffs from CBS Sports. **No pending claims or trades; waiver priority 5; IR 0 of 2 (now 1 of 2, see below).**
All free agents are on waivers until **Wed 12/2**; claims process overnight (last three weeks: ~1:06-1:22am PT Wed). The trade deadline passed Fri 11/21.

### Owner moves since the last check (logged per Step 3)

| When | Move | Why |
|---|---|---|
| Sun 11/29 9:14am PT | McLaughlin (TB K) added, Shrader dropped | Already logged in `week-12.md` (owner: saw Shrader mass-dropped) |
| **Tue 12/1, evening** (between this check's first `get-matchup 13` and the `scout-league` pull) | **Loveland (O) moved from TE to IR** | Reason not given (matches the post-game hand-off: he's O and IR-eligible). **It left the Wk13 TE slot empty**: Likely is still on BN |

**IR check:** Yahoo tags Loveland **O**, so he's IR-eligible, and he's now in IR slot 1 of 2. That frees a bench spot (14 active of 15). When he's healthy he has to
come back to a bench spot, which will need a drop. If Yahoo resets his tag to Q while he sits on IR, every add fails (Error #845) until he's moved off IR.

### Kickoffs (PT)

| Kickoff | Game | Ours |
|---|---|---|
| **Thu 12/3 5:15pm** | KC at LAR | **Corum**, Mahomes (BN) |
| Sun 10:00am | DET at ATL (dome) | St. Brown |
| Sun 10:00am | JAX at CHI | Burden, Jaguars DEF |
| Sun 10:00am | CIN at CLE | Brown, Concepcion (BN), Judkins (BN) |
| Sun 10:00am | SF at NYG | Likely |
| Sun 10:00am | LAC at TB | McLaughlin (and the Bucs DEF if claimed) |
| Sun 10:00am | GB at NO (dome) | Tyson (BN) |
| Sun 1:05pm | MIA at DEN | Gordon |
| Sun 1:25pm | BUF at NE | Allen |
| **Mon 12/7 5:15pm** | DAL at SEA | Pickens |

### Lineup (ECR 12/1-12/2): **3 changes recommended**

| Slot | Yahoo has | Recommended | ECR (FLEX) | Vegas implied | Decided by |
|---|---|---|---|---|---|
| QB | Allen | Allen | QB1 (1-1) | BUF ~26 (−9.5, 42.5 at NE) | ECR. Mahomes QB10, outside the window |
| RB | Brown | **Corum** (in for Brown; **before Thu 5:15pm PT**) | **RB10** (FLEX18) | LAR ~20.5 (+2.5, 43.5 vs. KC) | ECR: 11+ spots clear of Brown (RB21), Gordon (RB23), Judkins (RB26), outside the ~8 window. Usage backs it: 74% snaps, 32 carries in Wk12 (Kyren 49%) |
| RB | Gordon | Gordon (lean; Brown is the alternative; settle at the Sunday re-pull) | RB23 (FLEX43) | MIA **~10.5** (+15.5, 36.5 at DEN) | **RB coin flip** (Brown RB21, Gordon RB23, Judkins RB26, all within ~8) → usage: Gordon 71% → 72% → **84%** snaps, 16 carries + 7 targets in Wk12; Brown **59% two weeks running**, 6 and 12 carries. **Vegas disagrees hard:** CIN ~25.5 vs. MIA ~10.5, the lowest implied total on the slate. Logged as a usage-vs.-Vegas test case |
| WR | St. Brown | St. Brown | WR3 (FLEX7) | DET ~29 (52.5, dome) | ECR |
| WR | Pickens | Pickens | WR13 (FLEX30) | DAL ~22.5 (+6.5, 51.5 at SEA) | ECR. Plays MNF |
| TE | **(empty)** | **Likely** | TE3 (FLEX50) | NYG ~20 (+6.5, 46.5 vs. SF) | **A top-3 TE starts**, and he's our only active TE. Faces Russini's 49ers DST6 |
| W/R/T | Burden | Burden | WR16 / FLEX32 | CHI ~25.5 (−3.5, 47.5 vs. JAX) | **FLEX coin flip** with Brown (FLEX40, 8 back) if Gordon takes RB2. Same 10:00am kickoff, both no tag → stays with the FLEX ECR favorite. Gordon (FLEX43) is 11 back, just outside. Judkins (49), Concepcion (55) outside |
| K | McLaughlin | McLaughlin | K8 | TB ~24 (−7.5, 40.5 vs. LAC) | **TB plays Wk13** (confirmed). Kickers interchangeable; doesn't face our DEF |
| DEF | Jaguars | **Buccaneers (waiver claim)** | DST3 vs. Jaguars DST17 | LAC ~16.5 vs. the Bucs; CHI ~25.5 vs. the Jaguars | ECR + Vegas: 14 DST spots and 9 implied points. See Moves |

**The RB2 call (Gordon vs. Brown) can wait until Sunday:** both play at 10am or later Sunday, so only Corum has to move before Thursday. By the rules as applied all
season (Wk12 check #1 kept Gordon on usage over a Vegas lean to Corum), it's Gordon. But a 15-point implied-total gap is far bigger than Wk12's 4.5, and early-week
ECR (10-11 experts) hasn't absorbed the line yet. **Re-pull ECR Sunday morning:** if Brown moves 3+ spots clear of Gordon, start Brown; if they stay within ~2, follow the
usage tiebreak (Gordon). Whoever loses RB2 is then compared with Burden at FLEX (window ~10, later kickoff: Gordon 1:05pm PT beats Burden 10am).

**Bench ranked:** Brown RB21 / FLEX40 (RB2 coin flip, above). Judkins RB26 / FLEX49 (42-47% snaps; Sampson out-snaps him). Concepcion WR23 / FLEX55 (84% snaps, 8
targets, Wk12). Tyson WR30 / FLEX71 (82% snaps, 7 targets in Wk12, up from 50%). Mahomes QB10 (Thu). Loveland on IR.

### Usage (Sleeper, Wks 10-12: snaps / carries / targets / half-PPR pts)

| Player | Wk10 | Wk11 | Wk12 |
|---|---|---|---|
| Corum | 51% / 17 / 4 / 19.4 | bye | **74% / 32 / 3 / 27.5** |
| *Kyren Williams (LAR)* | 51% / 12 / 5 / 4.2 | bye | 49% / 12 / 5 / 14.5 |
| Gordon | 71% / 20 / 5 / 13.5 | 72% / 11 / 3 / 7.7 | **84% / 16 / 7 / 14.8** |
| Brown | 73% / 10 / 9 / 24.3 | 59% / 6 / 8 / 6.1 | 59% / 12 / 2 / 3.5 |
| Judkins | 47% / 10 / 5 / 14.6 | bye | 42% / 12 / 2 / 7.6 |
| St. Brown | 66% / 0 / 5 / 23.8 | 79% / 0 / 6 / 12.2 | 86% / 0 / 10 / 18.1 |
| Pickens | 89% / 0 / 18 / 38.0 | 75% / 1 / 10 / 20.3 | 77% / 0 / 9 / 9.2 |
| Burden | bye | 59% / 1 / 3 / 2.3 | 80% / 1 / 7 / 6.0 |
| Concepcion | 79% / 1 / 8 / 10.2 | bye | 84% / 1 / 8 / 8.8 |
| Tyson | 71% / 0 / 13 / 13.5 | 50% / 1 / 2 / 1.5 | 82% / 0 / 7 / 5.3 |
| Likely | 88% / 0 / 11 / 23.2 | 76% / 0 / 3 / 4.0 | 79% / 0 / 2 / 3.5 |
| Loveland | bye | 93% / 0 / 3 / 10.4 | 9% / 0 / 1 / −1.0 (injured) |

**Role changes:** **Corum took over the LAR backfield** (74% vs. Kyren 49%, 32 carries); ECR has caught it (RB10). **Gordon's snaps rose to 84%** (snaps +12 over 2
games, short of the +15 in the Wk12 rising-role watch item). **Brown is flat at 59%** for two weeks after 63-73%; no 2026 news found explaining it. Likely's targets
have dropped (11 → 3 → 2) while his snaps held (76-79%). Burden up to 80% snaps.

### Moves (decisions for the owner)

1. **Start Likely at TE now** (the slot is empty since Loveland went to IR). No lock pressure until Sunday 10am, but there's no reason to wait.
2. **Start Corum before Thu 12/3 5:15pm PT** (KC at LAR). Put him in for Brown; Gordon vs. Brown at RB2 gets settled Sunday.
3. **Waiver claims, before processing overnight Tue → Wed (~1am PT 12/2):**
   - **Claim 1: Buccaneers DEF (DST3, vs. LAC ~16.5), drop Jaguars (DST17, at CHI ~25.5).** The Jaguars have scored 3, 3, 4 the last three weeks (8.2 per start
     overall) and are being dropped league-wide (11.6k). Keeping the open bench spot covers a TE emergency (below). The Bucs share a team with McLaughlin, which is
     fine (the K tiebreak only avoids a kicker facing our DEF).
   - **Claim 2 (fallback): Packers DEF (DST5, at NO ~19), drop Jaguars.** If claim 1 wins, Yahoo cancels this one (the Jaguars are already gone).
   - We're at priority 5 on a rolling list; winning a claim sends us to the back. If both fail, any DEF left unclaimed is an instant free-agent add from Wednesday.
4. **No TE claim.** Likely is our only active TE, but the open bench spot means we can add a free agent (Pitts TE11, Parkinson, Barner) instantly from Wednesday if
   Likely draws a tag Thu/Fri. Pitts as a standing backup is the alternative if you'd rather not wait (claim 3, no drop needed).

**Byes:** Wk13 none (Shrader's IND bye is moot; McLaughlin's TB plays). **Wk14: Pickens (DAL).** Cover: Concepcion (WR23 this week) as WR2/FLEX, or an RB at FLEX.
No add needed. Wk14 opponent: **Knights (10-2)**.

### Waiver scan (`waiver-targets`; everyone below is on waivers until Wed 12/2)

| Free agent | ECR (FLEX) | Verdict |
|---|---|---|
| **Buccaneers DEF** | **DST3** (vs. LAC ~16.5) | **Claim 1** (above) |
| Packers DEF / Steelers DEF | DST5 (at NO ~19) / DST8 (vs. HOU ~21.5, SNF) | Packers = claim 2; Steelers pass |
| Kyle Pitts Sr. (ATL TE) | TE11 / FLEX77 | Optional TE2 (above); otherwise add only if Likely gets hurt |
| Jason Myers (SEA K) | K6 | Pass: kickers interchangeable, McLaughlin K8 plays |
| Malachi Fields (NYG WR) / Mumpfield | WR34 / FLEX78; WR37 | Pass: behind Concepcion (FLEX55) and Tyson (71) |
| Dylan Sampson (CLE RB) / Marks / Gainwell | RB36-38 / FLEX82-89 | Pass: behind Judkins (49). Sampson out-snaps Judkins but RB36 |
| QB: Milton (QB11), Darnold (QB12) | — | Pass: Mahomes is the backup |

Acquisition cap: 60 a season; 11 adds logged since Wk7 (earlier adds weren't counted), so it isn't a constraint.

### Yahoo add/drop suggestions

| Yahoo suggests | ECR | Verdict |
|---|---|---|
| Add/drop tab | — | **Empty** this week |
| Sit/start tab: "Blake Corum", "Ollie Gordon II" (names only) | Corum RB10, Gordon RB23 | **Agree**, read as start Corum over Gordon. We start Corum; Gordon vs. Brown is the separate Sunday call |

### Trades

**Deadline passed Fri 11/21.** No pending trades (`get-alerts`), nothing in the league's transactions. `trade-finder` skipped; every `trades.md` entry was closed
out 11/25.

### Alerts (`get-alerts 13 3`)

- **Jaguars DEF dropping (11.6k):** matches their ECR fall to DST17 (at CHI, ~25.5 against them) and 3-4 point weeks. Real signal here, backed by ECR + Vegas, which
  is why we're claiming the Bucs. The drop count alone wouldn't be a reason.
- **Loveland dropping (8.5k):** he's O with a knee injury and no timetable found. He's on our IR, so he costs no roster spot. Hold.
- **McLaughlin dropping (4.5k):** kicker churn after a 2-point week. He's K8, TB plays at home, ~24 implied. **Not a reason to swap** (the Wk12 lesson).
- Opponent: **49ers DEF adding (7.2k)**, Russini's starter (DST6) against our Likely. Kincaid adding (Russini's bench TE).
- League: Knights dropped Watson (QB, IR) 11/30; Dusty added Gesicki and dropped Juwan Johnson (Q) 11/29; Knights added Josh Cameron, dropped Boswell 11/28.

### Challenge: "Come On!" (Wk13)

Rule: **"Highest-scoring team that still loses its matchup."** No lineup constraint: maximize points either way. We're the week's biggest underdog by forecast
(~116 fixed vs. Russini 135.6), so a strong score in a loss is a live path to $10. `run-challenge 13` ran (pre-game, standings only). Result at the Wk13 post-game.

### Scouting (`team-scout`, `scouting/week-13.md`)

Russini forecast **135.6** as set; ours **101.9 as set** (empty TE slot, Corum on BN), **~116 with Likely and Corum in**. **His strengths:** Gibbs (RB1, 45.7 last
week) in the slate's top total (DET ~29), Irving RB4 and Pollard (RB11, 80-96% snaps) at FLEX, 49ers DST6 against our Likely. **His weaknesses:** WRs only WR10-12
(Golden 4.4 last game; Collins in a 40.5-total SNF game), Kelce TE6 on Thursday (9.1 last week). **League-wide:** we're at 0.5% (effectively out), so the $10
challenges are what's left; Brian is starting two IND players on bye; Queen is starting an O-tagged QB; Wk14 opponent Knights (136.0/game) have Walker (RB6) and
D. Smith (WR6) on their bench.

### Legal watch list (refreshed 12/1)

- **Jacobs (Dusty):** no NFL decision found; newest coverage is still Oct. Unchanged.
- **Pickens (ours):** nothing new; no Tier 1 report. Stays Unverified.
- No new off-field flags.

### Open to-dos

| Item | Status |
|---|---|
| Wk12 hand-off: vs. Russini (9-3) | **Done**: scouted (forecast ~116 fixed vs. 135.6) |
| Wk12 hand-off: Loveland IR eligibility + TE plan | **Done**: tagged O → IR-eligible; **owner moved him to IR tonight** (1 of 2). TE plan: Likely (TE3) starts, free-agent TE if Likely gets tagged |
| Wk12 hand-off: re-rank the RBs (Corum 74%, Brown 59% twice) | **Done**: Corum RB10 starts; Brown RB21 vs. Gordon RB23 is a coin flip, leaning Gordon on usage. **Carried over → Sunday re-pull** for the final call |
| Wk12 hand-off: K, confirm TB plays Wk13 | **Done**: LAC at TB, Sun 10:00am PT. McLaughlin stays |
| Start Corum (Thursday game) | **Carried over → owner, before Thu 12/3 5:15pm PT** |
| Fill the empty TE slot (Likely) | **Carried over → owner, now** |
| DEF claims (Bucs, then Packers; drop Jaguars) | **Carried over → owner, before ~1am PT Wed 12/2** |
| Wk12 stat-correction re-run (Uncle Rico 1.24-pt margin) | **Carried over → Thu 12/3 8am PT** (post-game re-run, per `week-12.md`) |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** (no QB call this week: Allen QB1 vs. Mahomes QB10) |
| `run-challenge.js` blank `inc` | **Carried over → before Wk15** |
| Practice reports (Likely, Brown, Gordon) and weather (BUF at NE, SF at NYG, JAX at CHI, LAC at TB, MIA at DEN, DAL at SEA) | **Carried over → lock-day check**: searches found no 2026 Wk13 reports; forecasts too early |
| Lock-day check | **Scheduled: Sun 12/6 8:43am PT** (session-only reminder in this Claude session; it fires only if the session is still open). Thursday needs no check: Corum isn't a close call, he just has to be moved in |

**Tooling note:** `sleeper-stats.js` `buildYahooIdIndex` found Yahoo ids only for Allen and Mahomes; Sleeper's player file has `yahoo_id: null` for every other
player we roster. Usage above was pulled by Sleeper id. If `scout-league`/`run-challenge` depend on the join for non-QBs, they may be missing data (scout-league's
usage looked complete, so it likely joins by name too). Worth a look before Wk15.

**Fixed 2026-12-03:** that join was also why `run-challenge.js` left `int`, `inc` and `lng` blank. It now matches on name + position + team (or Yahoo ID), and lists anyone it can't
match under `missingStats` instead of guessing. Our roster: 15 of 15 matched (was 4); league: 155 of 155 (was 52). Wk4, 6, 7 and 9 challenge results are unchanged.
**Wk15 longest pass (`lng`) works:** all 129 QB games in Wks 9-12 match ESPN.

### Owner decisions (2026-12-01, after check #1)

| Decision | Owner's answer | Status |
|---|---|---|
| Start Likely in the empty TE slot | **Yes**: the owner is doing it now | **Owner's move, not yet verified**: confirm at the next check |
| Start Corum over Chase Brown (before Thu 12/3 5:15pm PT) | **Yes** | **Owner's move, not yet verified**: confirm at the next check |
| RB2: Gordon vs. Brown | **Lean Gordon** | **Open → Sunday lock-day check** (12/6 8:43am PT) makes the final call after the ECR re-pull |
| DEF claims: Buccaneers DEF (claim 1), Packers DEF (claim 2, fallback), both dropping Jaguars | **Yes**: the owner places both claims in Yahoo before waivers process ~1am PT Wed 12/2 | **Owner's move**: which claim won gets checked at the next check |
| Pitts as a standing backup TE (claim 3) | **No** | **No claim**. Add a free-agent TE (Pitts, Parkinson, Barner) only if Likely gets tagged |

**To-do for the next check:** verify with `get-alerts.js` / `get-matchup.js` that Likely is in the TE slot, Corum is starting, and which DEF claim won
(Bucs or Packers; Jaguars gone either way).

### Setup verification (2026-12-01, Tue evening PT, before waivers ~1am PT Wed 12/2)

Owner asked to "make sure everything is set up correctly." Scripts, one at a time: `get-matchup 13`, `get-alerts 13`. Both worked. **Every check passes; nothing
to fix in Yahoo.**

| Check | Result | Live data |
|---|---|---|
| TE: Likely starting, slot not empty; Loveland in IR | **OK** | TE = Likely (no tag); IR = Loveland (O) |
| RB: Corum starting over Brown | **OK** | RB = Corum, Brown on BN. Thu 5:15pm PT lock is covered |
| RB2 = Gordon (for now) | **OK** | RB = Gordon. Final Gordon-vs.-Brown call still at the Sun 12/6 8:43am PT check |
| Claim 1: Buccaneers DEF, drop Jaguars | **OK** | `pending` order 1: add Tampa Bay, drop Jacksonville, processes Dec 2 |
| Claim 2: Packers DEF, drop Jaguars | **OK** | `pending` order 2: add Green Bay, drop Jacksonville. Cancels if claim 1 wins |
| No Pitts claim | **OK** | Only the two DEF claims are pending |
| Other slots match check #1 | **OK** | QB Allen, WR St. Brown + Pickens, W/R/T Burden, K McLaughlin, DEF Jaguars (until the claim processes) |
| No empty starting slot; no starter on bye or tagged O/IR/D | **OK** | All 9 starters filled, none tagged; no Wk13 byes (TB plays) |
| IR eligibility (Error #845 risk) | **OK** | Loveland still tagged O (qualifies); IR 1 of 2 |
| Roster room for the claims | **OK** | 14 active of 15 (one open BN); both claims are 1-for-1 swaps anyway |

No owner moves since check #1 beyond the ones above (last transaction is still the 11/29 McLaughlin add). Waiver priority 5. **Next:** the Wed check confirms
which DEF claim won and that the winner landed in the DEF slot (a claimed player can land on BN; if so, move him to DEF before Sun 10:00am PT kickoff).

### Pre-game check #2 (2026-12-02, Wed ~9:00am PT; after waivers processed 1:17am PT)

Scripts, one at a time: `get-alerts 13 2`, `get-matchup 13`, `fantasypros-ecr.js` (**12/02, 14-16 experts**). All worked; nothing asked of the owner. Not the first
check of the week, so byes, waivers, Yahoo suggestions, scouting, trade scan and the legal list are skipped (nothing changed that would reopen them).

**Owner moves since the last check (logged per Step 3):**

| When | Move | Why |
|---|---|---|
| Wed 12/2 1:17am PT | **Buccaneers DEF added (waiver, claim 1), Jaguars DEF dropped** | Owner's claim from check #1 (DST3 vs. DST17). Claim 2 (Packers) cancelled automatically: no pending claims remain |

**Verification:**

| Check | Result | Live data |
|---|---|---|
| Which DEF claim won | **Buccaneers (claim 1)** | `userTeamTransactions`: add Tampa Bay (Waiver), drop Jacksonville, Dec 2 1:17am. `pending` is empty, so the Packers claim is gone |
| New DEF in the DEF slot | **NO: the Bucs landed on BN and the DEF slot is EMPTY** | `get-matchup 13`: DEF = (empty), BN = Buccaneers. **Owner must move the Bucs into DEF before Sun 12/6 10:00am PT** (LAC at TB). An empty DEF scores 0 |
| Likely at TE | **OK** | TE = Likely, no tag |
| Corum starting over Brown | **OK** | RB = Corum, RB = Gordon; Brown on BN. Thu 5:15pm PT lock covered |
| No other empty/tagged starters | **OK** (except DEF above) | QB Allen, WR St. Brown + Pickens, W/R/T Burden, K McLaughlin; none tagged. Loveland (O) on IR, 1 of 2 |
| Roster room | 14 active of 15 | One open BN spot remains for an emergency TE add |
| Waiver priority | 7 (was 5) | Rolling list after the Bucs win |

**ECR re-pull (12/02, more experts than 12/1):** essentially unchanged. Corum RB10 (FLEX18), Brown RB21 (FLEX40), Gordon RB23 (FLEX44), Judkins RB25; Likely TE3;
Burden WR16 (FLEX34); St. Brown WR3, Pickens WR13; Allen QB1, Mahomes QB10; McLaughlin K7; Bucs DST3. **RB2 Gordon vs. Brown is still 2 spots apart: a coin flip,
leaning Gordon on usage.** Final call stays at the Sunday 8:43am PT re-pull (start Brown only if he moves 3+ spots clear). Burden vs. Brown at FLEX: 6 back, still
the ECR favorite Burden.

**Injuries:** no Yahoo tags on any starter. Searches (Likely, Brown, Gordon, Corum) returned only earlier-season or 2025 items; Wednesday practice reports aren't out
yet. Nothing to act on. Cache rows updated below.

**Alerts (`get-alerts 13 2`):** Tyson dropping (10.1k drops): he's our WR30 bench WR with no tag; drop churn alone isn't a signal, and he isn't a starter. Hold.
McLaughlin and Bucs now *adding* (27k, 127k): consistent with their ranks. 49ers DEF (Russini) adding. League: Knights added Steelers DEF and Milton (waivers),
then dropped the Browns DEF and swapped Milton for Darnold; Queen added Worthy and Bryce Young; Rayrays added Braelon Allen for Jadarian Price. Nothing affects us.

**Trades:** none pending; deadline passed.

**Challenge:** "Come On!" (highest score in a loss). No lineup constraint; maximize points.

**Open to-dos:**

| Item | Status |
|---|---|
| Start Likely at TE | **Done** (verified `get-matchup`) |
| Start Corum over Brown before Thu 5:15pm PT | **Done** (verified) |
| DEF claims (Bucs 1, Packers 2, drop Jaguars) | **Done**: Bucs won, Jaguars dropped, Packers claim cancelled |
| **Move the Bucs from BN into the DEF slot** | **New → owner, before Sun 12/6 10:00am PT** (do it now; no reason to wait) |
| RB2 Gordon vs. Brown | **Carried over → Sun 12/6 8:43am PT lock-day check** |
| Wk12 stat-correction re-run | **Carried over → Thu 12/3 8am PT** |
| Practice reports + weather | **Carried over → lock-day check** |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** |
| `run-challenge.js` blank `inc`; `sleeper-stats.js` Yahoo-ID join | **Carried over → before Wk15** |
| Lock-day check | **Still scheduled Sun 12/6 8:43am PT** (session-only reminder from check #1; if that session closed, it needs re-scheduling) |

### Pre-game check #3 (2026-12-03, Thu ~1:15pm PT; before KC at LAR, lock 5:15pm PT)

Scripts, one at a time: `get-matchup 13`, `get-alerts 13 7`, `run-challenge 13`, `fantasypros-ecr.js` (**12/03, 21-26 experts**); `get-scoreboard 12` and `run-challenge 12` for the
Wk12 to-do. All worked; nothing asked of the owner. First-check-only steps skipped. **Nothing has to change before tonight's lock.**

**Tonight (KC at LAR; KC −1.5, 43.5 → LAR ~21, KC ~22.5):**

| Player | Slot | Status | ECR | Verdict |
|---|---|---|---|---|
| **Corum** | RB (correct) | Not on the Rams' final injury report; no Yahoo tag | **RB9** (8-13), FLEX16 | **Start.** Next-best RB for the slot is Brown, RB21. Props: 69.5-71.5 rushing yards, TD about −110 to −125 |
| Mahomes | BN (correct) | Full practice all week (knee, elbow), no designation | QB10 | Sit: Allen is QB1, no tag, not on the Bills' report |

- **Kyren Williams plays** (toe: limited Mon-Wed, no designation). Experts still have Corum well ahead, RB9 vs. RB18.
- **Russini:** Kelce starts at TE (TE6, full practice, no designation); Downs (KC) is on BN, Adams (LAR) on IR.

**Owner moves since check #2:** none (no new transactions or lineup changes).

**Rest of the lineup:**

| Slot | Player | ECR (FLEX) | Note |
|---|---|---|---|
| QB | Allen | QB1 | BUF ~26.5 |
| RB | Gordon | RB22 (40) | **New Q tag**: ankle, limited Wed. See below |
| WR | St. Brown, Pickens | WR3, WR13 | No tags |
| TE | Likely | TE3 | Not on the Giants' Wed report (groin no longer listed) |
| W/R/T | Burden | WR16 (39) | Level with Brown (38) and Gordon (40): settle Sunday |
| K | McLaughlin | K7 | Missed both field goals in Wk12; kickers are random, hold |
| **DEF** | **(empty)** | — | **Bucs (DST3) are still on BN. Owner must move them before Sun 10:00am PT** |

**RB2, Gordon vs. Brown: still a coin flip (RB22 vs. RB21), but Gordon's Q tag adds a timing problem.** Miami plays at 1:05pm PT, so its inactives come out ~11:35am, after Brown,
Judkins, Burden, Concepcion and Tyson have locked at 10:00am. If Gordon were scratched then, no bench player could replace him. **Plan:** no designation on Friday's report → keep
Gordon (usage tiebreak); Q or worse on Friday's report → start Brown. Vegas already favors Brown (CIN ~24.75 vs. MIA ~10).

**Bench:** Brown RB21 / FLEX38. Judkins RB25 / FLEX49. Concepcion WR23 / FLEX54, **new Q tag** (hamstring, limited Wed). Tyson WR31 / FLEX69.

**Alerts:** Loveland dropping (5.7k): still O, not practicing; the Bears expect him back this season, so hold on IR. Bucs DEF and McLaughlin adding: matches their ranks. Russini's 49ers DEF
adding. League: Maria added Pitts and dropped the Rams DEF; Queen dropped Dobbins and Shough and swapped Worthy for Mumpfield. Pitts was one of our emergency TE options; Parkinson and
Barner were the others (availability not re-checked).

**Trades:** none pending; deadline passed. **Claims:** none pending; priority 7; IR 1 of 2. **Challenge:** "Come On!" (highest score in a loss): no lineup constraint.

**Open to-dos:**

| Item | Status |
|---|---|
| **Move the Bucs from BN to DEF** | **Carried over → owner, before Sun 12/6 10:00am PT** (do it today) |
| RB2 Gordon vs. Brown; FLEX | **Carried over → Fri injury report, then the Sun 12/6 8:43am PT check** |
| Wk12 stat-correction re-run | **Done**: no score moved as of Thu 1:15pm PT (see `week-12.md`) |
| Practice reports | **Done for Wed**; final reports carried over → Sunday check |
| Weather | **Carried over → Sunday check** (early forecast: rain for JAX at CHI, flurries for MIA at DEN) |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** |
| `run-challenge.js` blank `inc`; `sleeper-stats.js` Yahoo-ID join | **Done 12/3** (see the tooling note under check #1) |
| Confirm Wk12 stat corrections (Uncle Rico) | **New → Fri 12/4 or later**: check Yahoo's Stat Corrections page for Wk12 (link in `week-12.md` re-run #3) |
| Wk15 Longest Pass: no tiebreak in the rules | **New → owner, before Wk15**: ask the commissioner how a tie is settled |
| Lock-day check | **Sun 12/6 8:43am PT**: the reminder lives only in the check #1 session, not verified from here. Re-schedule it if that session is closed |

Sources: [Rams final report](https://www.therams.com/team/injury-report/), [Dolphins report](https://www.miamidolphins.com/team/injury-report/),
[Browns report](https://www.clevelandbrowns.com/team/injury-report/), [Giants report](https://www.giants.com/team/injury-report/), ESPN scoreboard (lines, forecasts),
[Action Network](https://www.actionnetwork.com/nfl/chiefs-vs-rams-player-props-for-patrick-mahomes-blake-corum-konata-mumpfield) and
[Sports Betting Dime](https://www.sportsbettingdime.com/news/nfl/chiefs-vs-rams-touchdown-picks-player-props-bet-tnf/) (props).

### Pre-game check #4 (2026-12-03, Thu ~3:05pm PT; re-check before KC at LAR, lock 5:15pm PT)

Scripts, one at a time: `get-matchup 13`, `get-alerts 13 7`, `fantasypros-ecr.js` (**12/03, 23-31 experts**), `run-challenge 13`. All worked; nothing asked of the owner.
First-check-only steps skipped. **Lineup is set for tonight: no changes.**

**Owner moves since check #3:** **Buccaneers DEF moved from BN to DEF** (Thu afternoon; fills the empty slot, as the checks asked). No other lineup changes or transactions.

| Check | Result |
|---|---|
| Bucs in the DEF slot | **OK**: DEF = Buccaneers (DST3). All 9 starting slots are filled and no starter is tagged |
| Corum starting | **OK**: RB, no tag, not on the Rams' final report. RB10 (8-13; was RB9), FLEX16. Next-best RB is Brown, RB21 |
| Mahomes | **OK**: BN, no designation. QB10 vs. Allen QB1 |
| Tonight's game | Unchanged: KC −1.5, 43.5 (LAR ~21). Kyren Williams (toe) still has no designation. Tonight's inactives weren't out yet (due ~3:45pm PT) |

**News since check #3:**

- **Gordon (RB2): Q tag removed; full practice Thursday** (ankle, limited Wed). This eases the late-scratch worry from check #3, and Friday's report settles it. ECR unchanged
  (Brown RB21 / FLEX38, Gordon RB22 / FLEX40, Burden FLEX39). Implied totals: CIN ~24.75, MIA ~10. RB2 and FLEX stay with Sunday's check.
- **Concepcion (BN):** still Q, limited again Thursday (hamstring).
- **Loveland (IR):** still O, no practice again Thursday. Hold.
- **Bucs DEF's opponent:** Herbert (LAC QB, concussion) practiced in full Thursday. Already in the line (TB −6, 41.5 → LAC ~17.75); the Bucs stay DST3.
- **Russini:** Golden (WR, starting) is Q (ankle, limited Wed and Thu). Kelce plays tonight, no designation.

**Alerts:** same names as check #3 (Loveland dropping; Bucs, McLaughlin and 49ers DEF adding). Nothing to act on. **Trades and claims:** none pending; priority 7; IR 1 of 2.
**Challenge:** "Come On!" (highest score in a loss): no lineup constraint.

**Open to-dos:**

| Item | Status |
|---|---|
| Move the Bucs from BN to DEF | **Done** (verified `get-matchup`) |
| RB2 Gordon vs. Brown; FLEX | **Carried over → Sun 12/6 lock-day check**, using Friday's report |
| Final practice reports; weather | **Carried over → Sun 12/6 lock-day check** |
| Confirm Wk12 stat corrections (Uncle Rico) | **Carried over → Fri 12/4 or later** |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** |
| Wk15 Longest Pass: no tiebreak in the rules | **Carried over → owner, before Wk15** |
| Lock-day check | **Sun 12/6 8:30am PT**, covered by FF's scheduled checks (replaces the session-only reminder) |

Sources: [Rams](https://www.therams.com/team/injury-report/), [Dolphins](https://www.miamidolphins.com/team/injury-report/), [Browns](https://www.clevelandbrowns.com/team/injury-report/),
[Bears](https://www.chicagobears.com/team/injury-report/), [Bucs](https://www.buccaneers.com/team/injury-report/) and [Saints](https://www.neworleanssaints.com/team/injury-report/) injury reports; ESPN scoreboard (lines).

### Pre-game check #5 (2026-12-05, Sat night PT; before Sunday's 10:00am PT locks)

Scripts, one at a time: `get-matchup 13`, `get-alerts 13 3`, `fantasypros-ecr.js` (**12/06, 19-20 experts**), `run-challenge 13`. All worked; nothing asked of the owner.
First-check-only steps skipped (nothing changed that reopens them). **Nothing has to change in Yahoo before Sunday's locks.**

**Owner moves since check #4:** none (`userTeamTransactions` empty for the last 3 days; lineup matches check #4).

**Thursday result:** Corum 12.0 (started). Mahomes 15.2 on BN (Allen is QB1; correct sit on the ranks).

**RB2 and FLEX (the open call):**

| Player | Final report (Fri) | ECR 12/06 (RB / FLEX) | Implied total | Kickoff (PT) |
|---|---|---|---|---|
| Gordon (starting RB2) | **No designation**: limited Wed, full Thu and Fri; off the final report | **RB21** / FLEX39 | MIA ~10.5 (+14.5, 35.5 at DEN); snow ~51%, ~32°F | 1:05pm |
| Burden (starting FLEX) | Not on the Bears' final report | WR15 / **FLEX36** | CHI ~25.5; **rain near-certain, wind mid-teens sustained, gusts mid-20s** | 10:00am |
| Brown (BN) | Not on the Bengals' report | RB23 / FLEX37 | CIN ~24-25 (line not confirmed this pull) | 10:00am |
| Judkins / Concepcion / Tyson (BN) | Concepcion **off the final report** (Q cleared) | FLEX51 / 59 / 75 | — | 10:00am |

- **RB2 = Gordon.** Thursday's rule (no game status → keep Gordon) applies, and the re-pull now has Gordon *ahead* (RB21 vs. RB23, flipped from Thu). Within the ~8 RB window, so
  usage breaks it: Gordon 84% snaps in Wk12 vs. Brown 59% twice. **Usage-vs.-Vegas disagreement stays logged** (MIA ~10.5 vs. CIN ~24.5): grade it at the post-game.
- **FLEX = Burden.** Burden FLEX36 vs. Brown 37: a 1-spot coin flip; same 10:00am kickoff, so the later-kickoff tiebreak doesn't separate them; both healthy. Stays with the FLEX ECR
  favorite. **Weather flag:** Chicago's rain and wind (sustained ~15, gusts ~25) is at the threshold for a WR. The 12/06 ranks were set with that forecast public, and there's no
  rule that lets weather flip a FLEX coin flip, so it's flagged, not acted on. If the owner wants to lean on the weather, Brown for Burden is a defensible swap (both lock 10am).
  Judkins (15 back), Concepcion (23 back) and Tyson are outside the ~10 window.
- **Late-scratch risk:** Gordon locks 1:05pm, after every bench RB/WR has locked at 10am. With no designation, the risk is low; if he's a surprise inactive (~11:35am PT) there's
  no bench swap, only an empty-slot zero.

**Every other starter:**

| Slot | Player | Status | ECR 12/06 | Weather / note | Better option? |
|---|---|---|---|---|---|
| QB | Allen | No tag; not on report | QB1 | BUF at NE: partly cloudy, light wind, low 40s | No (Mahomes QB11, already played) |
| RB | Corum | Played Thu (12.0) | — | — | Locked |
| WR | St. Brown | No tag | WR2 | DET at ATL, dome | No |
| WR | Pickens | No tag (Monday game; Cowboys' report not out yet) | WR11 | DAL at SEA: ~45°F, 2mph, 5% rain | No |
| TE | Likely | No tag; no Wk13 report entry found (was off the Wed/Thu reports) | **TE3** | SF at NYG: forecast not found → re-check Sunday | No (top-3 TE starts) |
| K | McLaughlin | No tag | K7 | LAC at TB: forecast not found → re-check Sunday | No (kickers interchangeable) |
| DEF | **Buccaneers** | **In the DEF slot (verified)** | DST3 | vs. LAC (Herbert full practice) | No |

**Alerts (`get-alerts 13 3`):** Tyson now *adding* (5.6k adds vs. 4.3k drops): churn, bench WR75, no action. Loveland dropping (4.1k): still O, on IR, hold. Bucs DEF and McLaughlin
adding, 49ers DEF (Russini) adding: match ranks. League: Queen added Malachi Fields and Josh Cameron (12/5 7:47pm); Dusty added Emanuel Wilson, dropped Antonio Williams (O).
Nothing affects us. **Claims:** none pending; priority 7; IR 1 of 2 (Loveland still tagged O, so no Error #845 risk). **Trades:** none pending; deadline passed.

**Russini:** Golden (starting WR) still Q in Yahoo. Kelce scored 4.9 Thursday.

**Challenge:** "Come On!" (highest score in a loss). `run-challenge 13` ran (standings; no missing stats). No lineup constraint: maximize points.

**Open to-dos:**

| Item | Status |
|---|---|
| RB2 Gordon vs. Brown; FLEX | **Done**: Gordon (no designation; RB21 vs. RB23; usage) and Burden (FLEX36 vs. 37, ECR favorite). No change |
| Final practice reports | **Done** (Fri reports above) |
| Weather | **Done** for CHI, DEN, NE, SEA; **carried over → Sun lock-day check** for NYG and TB (not found tonight) |
| Confirm Wk12 stat corrections (Uncle Rico) | **Done**: Yahoo made no Wk12 corrections (`week-12.md`, commit 5cf016f) |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** |
| Usage-vs.-Vegas test case (Gordon vs. Brown) | **Carried over → Wk13 post-game** (log in `reference/source-accuracy.md`) |
| Wk15 Longest Pass: no tiebreak in the rules | **Carried over → owner, before Wk15** |
| Lock-day check | **Sun 12/6 8:30am PT** (FF's scheduled checks): confirm inactives, NYG/TB weather, Gordon still active |

Sources: [Dolphins final report](https://www.miamidolphins.com/news/injury-report-week-13-dolphins-at-broncos), [NBC Sports: Gordon cleared](https://www.nbcsports.com/fantasy/football/player-news/2026-12-04/dolphins-ollie-gordon-cleared-for-week-13),
[Bengals Wk13 report](https://www.bengals.com/news/week-13-2026-injury-report-browns-bengals), [Yahoo: Concepcion cleared](https://sports.yahoo.com/nfl/articles/kc-concepcion-cleared-week-13-201327551.html),
[NFL.com Wk13 statuses](https://www.nfl.com/news/nfl-week-13-injury-report-2026-season), [Patriots-Bills report](https://www.patriots.com/news/week-13-injury-report-patriots-vs-bills),
[SI: Dolphins-Broncos odds](https://www.si.com/betting/dolphins-vs-broncos-prediction-odds-spread-injuries-trends-for-nfl-week-13-01m8sc6xtaw9),
[Fantasy Footballers weather](https://www.thefantasyfootballers.com/analysis/nfl-week-13-weather-conditions-fantasy-football-6/), [nflweather.com Wk13](https://www.nflweather.com/week/2026/week-13),
[FantasyAlarm weather](https://www.fantasyalarm.com/articles/nfl/nfl-weather/nfl-week-13-weather-report-fantasy-football-dfs-impact/199621).

### Pre-game check #6 (2026-12-06, Sun ~8:30-8:50am PT; lock-day check, 10:00am PT locks)

Scripts, one at a time: `get-matchup 13`, `get-alerts 13 1`, `fantasypros-ecr.js` (**12/06, 30 experts**; up from 19-20 last night), `run-challenge 13`. All worked; nothing asked of
the owner. Started ~85 minutes before the 10am lock, so the full ECR re-pull ran (not a slip). **No changes: nothing has to change in Yahoo.**

**Owner moves since check #5:** none (`userTeamTransactions` empty; lineup identical to check #5).

**ECR re-pull (12/06, 30 experts), every slot's best alternative re-ranked:**

| Slot | Starter | ECR | Best alternative (bench) | Verdict |
|---|---|---|---|---|
| QB | Allen | QB1 | Mahomes QB11 (already played, 15.2) | Keep |
| RB | Corum | — | — | Locked (12.0 Thu) |
| RB | Gordon | **RB22** / FLEX41 | Brown **RB21** / FLEX39; Judkins RB28 / FLEX52 | Keep Gordon (see below) |
| WR | St. Brown | WR2 | — | Keep |
| WR | Pickens | WR11 | Concepcion WR26, Tyson WR35 | Keep |
| TE | Likely | TE3 | (none on roster; Loveland O on IR) | Keep (top-3 TE starts) |
| FLEX | Burden | WR15 / **FLEX37** | Brown FLEX39, Gordon FLEX41 | Keep |
| K | McLaughlin | K4 (up from K7) | — | Keep |
| DEF | Buccaneers | DST3 | — | Keep |

- **RB2 and FLEX together:** Brown and Gordon flipped back (RB21 vs. RB22, one spot), and Burden / Brown / Gordon sit at FLEX37 / 39 / 41, all inside the ~10-spot coin-flip window.
  Two rules give the same answer. RB rule: within ~8 spots, usage breaks it, and Gordon's 84% Wk12 snap share beats Brown's 59%. FLEX rule: in a coin flip across all three, the
  **later kickoff** starts, so Gordon (1:05pm) plays and Burden (FLEX ECR favorite) beats Brown for the 10am spot. Judkins (FLEX52) is 15 back, outside the window.
- **Usage-vs.-Vegas disagreement stays logged** (MIA ~10.5 vs. CIN ~24.5) for the post-game. New: **Burrow is listed questionable** (CBS tracker); if he sits, CIN's total drops,
  which only weakens the case for Brown.
- **Burden weather flag stands:** JAX at CHI is still one of the slate's worst games (heavy rain, gusts 20-30+ mph). The 30-expert ranks still have him FLEX37, ahead of Brown. Flagged,
  not acted on (no rule lets weather flip a FLEX coin flip). Brown for Burden stays a defensible owner call; both lock at 10am.
- **Jaguars inactives:** Tuten, Parker Washington and Brenton Strange are out for JAX (Black and Teal). Nothing changes for Burden.

**Inactives / status:** all eight starters left to play have no Yahoo tag (`get-matchup` 8:31am PT). The 10am inactive lists were not yet fully posted in search results at ~8:45am PT;
none of the sources lists St. Brown, Burden, Likely or McLaughlin as out. ESPN reports **Concepcion will play** (bench). **Gordon's inactives come ~11:35am PT**, after every bench
RB/WR locks at 10am. With no designation the risk is low; if he's a surprise inactive there's no bench swap.

**Weather (carried over from check #5):** SF at NYG: sunny, ~50°F, ~9% rain, east wind ~9 mph. LAC at TB: ~82°F, ~0% rain, light wind. Both low impact; no change for Likely or McLaughlin.

**Alerts (`get-alerts 13 1`):** Loveland dropping (2.8k drops): still O, on our IR, hold. Bucs DEF, McLaughlin and 49ers DEF (Russini) adding: streaming churn that matches their ranks.
League: only the 12/5 moves already logged (Queen: Fields, Cameron; Dusty: Wilson for Antonio Williams). **Claims:** none pending; priority 7. **IR:** 1 of 2, Loveland still O, so
no Error #845 risk. **Trades:** none pending; deadline passed.

**Russini:** Golden still Q in Yahoo (their starting WR; Downs, Egbuka and Metcalf are on their bench). Kelce 4.9 Thursday.

**Challenge:** "Come On!" (highest score in a loss). `run-challenge 13`: only Thursday points so far. No lineup constraint: maximize points.

**Open to-dos:**

| Item | Status |
|---|---|
| Lock-day check | **Done** (this check) |
| Weather NYG and TB | **Done**: both dry, light wind |
| Confirm inactives | **Done** for what's posted: no starter listed out. Gordon's list (~11:35am PT) can't be checked before the 10am bench locks |
| QB implied-total tiebreak review | **Carried over → Wk13 post-game** |
| Usage-vs.-Vegas test case (Gordon vs. Brown) | **Carried over → Wk13 post-game** (log in `reference/source-accuracy.md`) |
| Wk15 Longest Pass: no tiebreak in the rules | **Carried over → owner, before Wk15** |

Sources: [ESPN Wk13 inactives](https://www.espn.com/fantasy/football/story/_/page/FFSundayInactives-50675196/fantasy-football-injuries-nfl-week-13-inactive-active),
[CBS Sports Wk13 inactives tracker](https://www.cbssports.com/nfl/news/nfl-week-13-inactives-injury-tracker-latest-news-updates/live/),
[Black and Teal: Jaguars inactives](https://blackandteal.com/jaguars-inactives-vs-bears-in-week-13-bhayshul-tuten-and-parker-washington-out),
[DraftKings Network Wk13 weather](https://dknetwork.draftkings.com/2026/12/04/nfl-week-13-weather-forecast/), [CBS Sports Wk13 weather](https://www.cbssports.com/nfl/news/nfl-week-13-games-impacted-by-weather-snow-rain-updates/),
[Yahoo Wk13 weather updates](https://sports.yahoo.com/nfl/articles/nfl-weather-updates-week-13-160802201.html).

### Open-spot waiver look (2026-12-06, Sun ~9:40-9:50am PT; owner asked "since we have someone in IR, should we look into a quick waiver?")

Scripts, one at a time: `get-free-agents TE`, `fantasypros-ecr.js` (**12/06, 36 experts**), `get-free-agents WR`. Lineup unchanged (check #6). **No changes made in Yahoo.**
Loveland on IR (1 of 2) leaves 14 of 15 active, so the open bench spot costs no drop.

**Recommendation: add AJ Barner (SEA TE, TE12 this week), a free agent now. No drop needed.** Bench only; Likely (TE3) stays the starter.

- **Why a TE:** Likely is our only active TE, and Loveland (knee, no timetable) is out for a while. Barner is the best free-agent TE by ECR (TE12; next are Dulcich TE15,
  Roush TE16, Higbee TE17). He's insurance if Likely gets hurt today or tags in Wk14, and a usable TE if we need one.
- **Why not a WR for Pickens' Wk14 bye:** every free-agent WR ranks below our bench (Keenan Allen WR38, Tank Dell WR40, Tre' Harris WR41, Kupp WR44 vs. Concepcion WR25,
  Tyson WR33). Wk14 cover stays Burden / Concepcion / Tyson.
- **Deadline:** SEA plays DAL Monday night (**Mon 12/7, 5:15pm PT**). He's a free agent until that kickoff; after it he goes to waivers (~Wed). Adding now has no
  downside (no drop; the acquisition cap isn't a constraint) and keeps another team from taking him first.
- **Runner-up: Greg Dulcich (MIA TE, TE15)**, free agent; must be added before MIA at DEN **today 1:05pm PT**. Higbee and Parkinson (LAR) are on waivers (Dec 9);
  Roush (CHI) locks at 10am.
- **Later:** when Loveland comes off IR, activating him needs an open spot; Barner is the natural drop then.

## Post-game review (2026-12-08, Tue ~8:30-10am PT, `post-game-check`)

Scripts (one at a time): `get-matchup 13`, `get-scoreboard 13`, `run-challenge 13`, `get-alerts 14 7`, `grade-league-decisions 13` + `--summary`, `playoff-odds 13`,
`scout-league 13` (re-run); Sleeper Wk10-13 stats. All worked; nothing asked of the owner. MNF (DAL at SEA) is final. Points are pre-stat-correction. The scheduled
Tuesday 7am run didn't fire (Orca was updating), so the owner started this one at 8:30am PT.

### Result: L 93.38-116.32 (now 4-9; eliminated)

Russini's RBs did what the scouting said they would: Gibbs 21.0 and Irving 19.3 (30 carries). Golden, Q all week, added 22.6 at WR. On our side only Allen (22.68) and
Likely (15.2, 11 targets, a TD) showed up. Gordon re-hurt his ankle in the 1st quarter and finished with 7 carries on 34% of snaps (4.6). Pickens caught 3 balls for 23 on
Monday night (3.8), and Burden got 6.0 in the Chicago rain. Meanwhile the bench outscored three starters: Barner (added Sunday morning) caught two TDs on MNF for 16.1,
and Concepcion scored 15.9. Playoff odds 0.5% → **0%**: three games behind the 7-6 teams with two to play.

**Recap:** The Pancakes went to the 10-3 juggernaut needing a miracle, and got 22 from Josh Allen and one Isaiah Likely TD. That was the whole miracle. Ollie Gordon
turned his ankle on the first drive in Denver, George Pickens spent Monday night watching Seattle's corners, and the bench, as is tradition, went off: AJ Barner,
a Sunday-morning pickup, scored two TDs on Monday night that counted for exactly nothing. Russini's backfield (Gibbs and Irving) ran for 40 points and Matthew Golden,
questionable all week, put up 22.6 just to make the point. The silver lining: 93.38 is the 2nd-best losing score of the week, which in "Come On!" week is worth
exactly $0 behind Brian's 107.42. Congrats on the 10th win, Russini; save some for the playoffs.

### Owner moves this week (from `get-alerts 14 7` and the checks)

| When | Move | Logged |
|---|---|---|
| Tue 12/1 evening | Loveland (O) TE → IR (1 of 2) | Check #1 |
| Wed 12/2 1:17am PT | Buccaneers DEF claimed (claim 1), Jaguars dropped; Packers claim auto-cancelled | Check #2; `waiver-log.md` |
| Thu 12/3 afternoon | Bucs moved BN → DEF (the claim had landed on BN with DEF empty) | Check #4 |
| **Sun 12/6 9:42am PT** | **AJ Barner (SEA TE) added, free agent, into the IR-opened bench spot; no drop** | Confirmed in `get-alerts` (`userTeamTransactions`: add, Free Agent, Dec 6 9:42am); `waiver-log.md` |
| Sun 12/6 (by 10am) | **Kept Burden at FLEX over Brown** despite the Chicago rain/wind flag | Check #6 left it as the owner's call; owner kept the ECR favorite |
| — | **No commissioner question about a Wk15 (Longest Pass) tie** | Owner decision: `run-challenge.js` now shows every tied entry and flags "TIE: ask the commissioner", so the question is asked only if a tie actually happens |

### Decision scorecard

| Decision | What we knew then | Cell | Pts vs. alternative | Controllable? |
|---|---|---|---|---|
| Corum at RB1 over Brown (moved in before Thu 5:15pm PT) | RB9-10 vs. RB21, outside the ~8 window; 74% snaps / 32 carries Wk12 | Right call, paid off | +3.7 vs. Brown; +2.6 vs. Judkins | Controllable |
| **Gordon over Brown at RB2 (usage vs. Vegas)** | 30-expert lock-day ECR RB22 vs. RB21 (flipped back and forth all week), a coin flip → usage tiebreak: Gordon 71 → 72 → 84% snaps vs. Brown 73 → 59 → 59%. Vegas favored Brown hard (CIN ~24.5 vs. MIA ~10.5). Gordon off the final report (ankle, full Thu/Fri) | Right call, bad luck | −3.7 (no TDs either side) | Chance (coin flip; Gordon re-hurt the ankle in Q1 and played 34%). But see lesson 2: Vegas is now 2-0 over usage in these spots |
| **Burden at FLEX over Brown (kept despite rain/wind)** | FLEX37 vs. 39 (Gordon 41), all inside ~10; same 10am kickoff; ECR favorite; heavy rain, gusts 20-30 mph flagged; no rule lets weather flip a coin flip | Right call, bad luck | −2.3 | Chance (Burden 52% snaps vs. 80% in Wk12) |
| Likely at TE (filled the empty slot Tue) | TE3; a top-3 TE starts; Medium tier (groin, game 1 of 3) | Right call, paid off | +15.2 vs. an empty slot; −0.9 vs. Barner (2 TDs; Likely +5.1 ex-TD) | Controllable |
| Allen over Mahomes | QB1 vs. QB10-11, outside the window | Right call, paid off | +7.48 | Controllable |
| St. Brown / Pickens at WR over Concepcion | WR2 / WR11 vs. WR26, outside any window; Concepcion Q (hamstring) midweek, cleared Fri | Right call, bad luck (Pickens); St. Brown a wash ex-TD | Pickens −12.1 (−6.1 ex-TD); St. Brown −6.8 (−0.8 ex-TD) | Chance |
| Bucs DEF claim (drop Jaguars), Packers as fallback | DST3 vs. DST17; LAC ~16.5 vs. CHI ~25.5 against the Jaguars | Right call, paid off | +8 vs. the Jaguars (2); −2 vs. the Packers fallback (12) | Controllable (the −2 is chance) |
| Bucs landed on BN with DEF empty (Wed-Thu) | Check #2 caught it, owner moved them Thu, 3 days before lock | Process caught it | 0 | Controllable |
| Barner add (Sun 9:42am, open spot, no drop) | TE12, best free-agent TE; Likely our only active TE; no drop cost | Right call, paid off | Bench (16.1, two TDs on 2 targets); runner-up Dulcich scored 3.0 | Controllable |
| No TE claim at check #1 (kept the spot open for an emergency) | Free agents could be added instantly from Wed if Likely got tagged | Right call (no cost) | 0 | — |
| McLaughlin at K | K4-K8; kickers interchangeable | Right call, paid off | 10 (K avg 8.5) | Chance |
| Lock-day check at ~8:30am PT with a 30-expert re-pull | Recurring mistake #5 fix | Process followed | 0 | Controllable |

**No "Wrong call" cells.** Every lineup call followed the rules on what we knew; the misses were two coin flips (−3.7, −2.3), an in-game ankle tweak and bench players
outside every window scoring TDs.

### Controllable vs. chance

- **Hindsight-best lineup from the roster: +27.0** → 120.38, a **4.1-point win**: Concepcion for Pickens +12.1, Likely to FLEX for Burden +9.2 with Barner at TE +0.9,
  Judkins for Gordon +4.8.
- **Knowable gap: 0.** The grader's only swap for us is Brown for Gordon (+3.7), a 1-spot RB coin flip. Concepcion (WR26 vs. WR11) and Barner (TE12; two TDs on 2 targets)
  were outside every window.
- **Russini's mistakes:** none against ECR. He left ~17 on his bench (Downs 12.6, Etienne 12.9, Kincaid 12.1 over Collins 3.0 and Kelce 4.9), all in ECR's order.
- **Smallest flip (we needed +22.95):** Concepcion for Pickens (+12.1) plus Likely to FLEX with Barner at TE (+10.1) is 0.75 short. Add Judkins or Brown for Gordon
  (+4.8 / +3.7) and it wins. Every piece is chance or against ECR outside a window; the only in-window piece is the Gordon flip (+3.7).
- **Luck in one line:** TDs went 3-1 to Russini (Gibbs, Irving, Golden vs. Likely). Ex-TD it's 87.38 vs. 98.32, still a loss, so **a production loss** (4th in five weeks).
  If both teams had followed ECR: L by 19.24.

### Graded carry-overs

**1. QB implied-total tiebreak (decision due at this review; owner chose "watch" 2026-11-26, reconfirmed 2026-12-01).**
- **Our record:** 0-4 (Wk9 −2.6, Wk10 −12.08, Wk11 −10.8, Wk12 −1.62). **Since Wk11: Wk12 −1.62; Wk13 no call** (Allen QB1 vs. Mahomes QB10-11, outside the window; Allen +7.48).
- **The key detail:** in all four calls the higher implied total pointed at **Allen, who was also the ECR favorite** (QB1-3 vs. Mahomes QB4-9). The tiebreak never overrode
  ECR, so the 0-4 is "the ECR favorite lost a QB coin flip four times," not evidence against implied totals.
- **League-wide:** QB pairs within a team, gap under 8: **18 of 39 (46%)** for the ECR favorite (gap ≤8: 25 of 49, 51%); 3 of 4 this week. Close QBs are a coin flip. The
  grader has no Vegas data, so the tiebreak itself can't be tested league-wide.
- **Verdict:** whatever breaks a close QB call is noise at these sample sizes; the tiebreak isn't costing us anything ECR wouldn't. See lesson 1.

**2. Gordon vs. Brown, usage vs. Vegas.** Vegas won: Brown 8.3 (64% snaps, 4 carries, 5 targets) vs. Gordon 4.6 (34% snaps after the Q1 ankle tweak). ECR by one spot and
Vegas were right, usage wrong. **It's the 2nd RB coin flip in a row where usage and Vegas disagreed and Vegas won** (Wk12 Corum, implied gap ~4.5, −12.7; Wk13 Brown,
gap ~14, −3.7). Graded **right call, bad luck** (the rule says usage breaks RB coin flips; Gordon's in-game injury drove most of it), so it can't change a rule by
itself. Both cases together are a watch item (lesson 2). Neither RB was the best option: Judkins (RB28, bench) scored 9.4. Logged in `reference/source-accuracy.md`.

### Lessons learned → proposed process updates

No "Wrong call" cells, so no lesson is forced. From the carry-overs and the running records:

1. **QB implied-total tiebreak: keep it as written and close the review.** Evidence above (0-4, all four times agreeing with ECR; league close QBs 46%, n=39). Dropping it
   or replacing it with "health tier, then later kickoff" would have changed none of our four calls. Scope: this season (Rule 1, QB line). Proposed wording change only to the
   watch note: *"Reviewed at the Wk13 post-game (2026-12-08): kept. 0-4 for us, but in every case the implied total and ECR picked the same QB, so it was the ECR favorite
   losing coin flips (league-wide close QBs 46%). Revisit only if it ever picks against ECR."* **Recommendation: change now (wording only: close the watch item, keep the rule).**
   Tooling for next season (all seasons, not urgent): store each week's implied totals with the grader's pairs so the tiebreak can be tested league-wide.
2. **RB coin flips: a big implied-total gap before usage.** Usage vs. Vegas, when they disagreed in an RB coin flip: Vegas 2-0 (Wk12, Wk13), usage 0-2 (−16.4 combined).
   Candidate wording for `season-lessons.md` Rule 1, RB line: *"In a coin flip, if the two RBs' implied team totals differ by ~7+ points, start the higher-total RB; otherwise
   use usage/role change, then health tier."* Scope: this season. n=2, Wk13 confounded by Gordon's in-game ankle, and Wk12's gap (~4.5) wouldn't have met the 7-point bar.
   **Recommendation: watch** (log the implied totals for every RB coin flip in Wks 14-15; decide at the season-end review).
3. **Weather in a FLEX coin flip (Burden in the Chicago rain).** n=1, −2.3; Burden's snaps fell to 52%. One "right call, bad luck" can't change a rule.
   **Recommendation: no change** (keep flagging weather as an owner's call).
4. **A claimed player can land on BN.** The Bucs claim landed on BN with the DEF slot empty; check #2 caught it 3 days before lock. **No change**: the check-after-claims
   step worked as designed.

**Owner decisions (2026-12-08, after the post-game):**

| Proposal | Owner's answer | Applied |
|---|---|---|
| Lesson 1: QB implied-total tiebreak | **Keep the rule; end the watch** | `season-lessons.md` Rule 1 QB line: lesson 1's wording added, watch closed, plus the next-season tooling note (save implied totals with the grader's pairs). `post-game-check` Wk13 reminder marked done |
| Lesson 2: usage vs. Vegas in close RB calls | **Watch** | `season-lessons.md` Rule 1 RB line: watch entry with the candidate wording (not applied). Log both teams' implied totals for every close RB call in Wks 14-15; decide at the season-end review. `post-game-check` reminder added for Wks 14-15 |

**Running records, no change needed:** windows hold (inside 52%, outside 70%, Wks 1-13); RB 4-8 47% vs. 9-15 65%; TE neither top 3 56%; WR within 20 60% (no WR
window); FLEX 11-25 63% (keep ~10); close FLEX RB-vs-WR still coin flips (10 of 24, 9 of 20), and suggestion 7 is already dropped; K 50% (random, already
promoted), DEF 59%. Health ladder: Medium now 12 starts, 6 below avg (Likely above this week). Source accuracy through Wk13: ECR 15-10, usage 7-12, final call 11-14.

### Challenge: "Come On!" (highest-scoring team that still loses)

| Place | Team | Losing score | Lost to | Gap to 1st |
|---|---|---|---|---|
| 1 | Smokin Base Brian | 107.42 | Dusty Bottoms (125.68) | — |
| 2 | **J's Pancakes** | 93.38 | Russini's Source (116.32) | 14.04 |
| 3 | True & Living 12th Gospel | 86.24 | Queen of the Damned (106.72) | 21.18 |

Winner: **Smokin Base Brian (107.42)**, pre-stat-correction. No tie. **We finished 2nd**, 14.04 back. To win it we'd have needed 107.43-116.31 and still lose.

**Shareable:**
```
🏈 Wk13 Come On!: highest-scoring losing team
🥇 Smokin Base Brian, 107.42 pts (lost to Dusty Bottoms, 125.68)
🥈 J's Pancakes, 93.38 pts (lost to Russini's Source, 116.32), 14.04 back
🥉 True & Living 12th Gospel, 86.24 pts (lost to Queen of the Damned, 106.72), 21.18 back
(Pre-stat-correction)
```

### Scouting accuracy

Wk13: **6 hits, 1 miss (86%)**, the best week yet. Russini 5 for 5 (score 116.32 inside 115-155, Goff started, Gibbs 21.0, Kelce 4.9, Russini won). Knights: Walker
started (hit); **Knights 120+ missed** (83.28, their season low). By type this week: score 1-1, manager 2-0, strength 1-0, weakness 1-0, winner 1-0. Season: 40-34-3 (54%).

### Logs updated

Source accuracy (2 close calls; running record table brought up to Wk13), injury-tier tracker (Corum, Gordon in-game, Likely, Burden, St. Brown, Pickens), cross-week audit,
re-scored games, playoff odds (0%), waiver log (Bucs DEF, Barner; Since columns for Concepcion, Judkins, Tyson, Loveland, McLaughlin, Jaguars), scouting accuracy,
`scouting/week-13.md` "How it played out", league-decisions (Wks 1-13, manager habits). No trades executed (deadline passed 11/21).

### Hand-offs to pre-game

- Wk14 vs. Knights (11-2; 83.28 this week, their season low).
- Pickens' Wk14 bye (DAL): cover from Concepcion (88% snaps, 15.9), Burden, Tyson.
- Gordon: Q tag after the in-game ankle tweak; check practice and re-rank the RBs (Judkins 63% snaps / 12 carries, Brown 64%).
- Loveland (O, IR 1 of 2): if he's activated, Barner is the planned drop.
- For RB coin flips in Wks 14-15, log both teams' implied totals next to the usage tiebreak (lesson 2 watch item).
- Wk15 Longest Pass tie: owner chose not to ask the commissioner in advance; `run-challenge.js` flags a tie if one happens.

## Injury/Availability Report (cached)

| Player | Status | Note | Checked | Source |
|---|---|---|---|---|
| Allen, Mahomes, Judkins, Tyson, McLaughlin | No Yahoo tag | Mahomes: full practice all week, no designation → **Low** | 2026-12-03 15:05 PT | Yahoo; [Rams/Chiefs report](https://www.therams.com/team/injury-report/) |
| Colston Loveland | **O (Yahoo), on our IR** | Knee; no practice Wed or Thu; coach expects him back this season | 2026-12-03 15:05 PT | [Bears report](https://www.chicagobears.com/team/injury-report/); ESPN |
| Isaiah Likely | No tag (was Q, groin, Wk12) | Not on the Giants' Wed or Thu report. Recently-returned bump, soft tissue: game 1 of 3 → **Medium** (play risk Low, limited risk Medium) | 2026-12-03 15:05 PT | [Giants report](https://www.giants.com/team/injury-report/) |
| Chase Brown | No tag | Not on the Bengals' Wed or Thu report → **Low** health, role flag (59% snaps twice; Perine 14 carries in Wk12) | 2026-12-03 15:05 PT | [Bengals report](https://www.bengals.com/team/injury-report/); ESPN |
| Ollie Gordon II | No tag; **off the final report** | Ankle: limited Wed, full Thu and Fri, no game status → **Low** | 2026-12-05 Sat PT | [Dolphins final report](https://www.miamidolphins.com/news/injury-report-week-13-dolphins-at-broncos) |
| KC Concepcion | No tag; **off the final report** | Hamstring, limited all week, no designation → **Medium** (bench) | 2026-12-05 Sat PT | [Yahoo](https://sports.yahoo.com/nfl/articles/kc-concepcion-cleared-week-13-201327551.html) |
| Luther Burden III | No tag | Not on the Bears' final report (only Loveland out) → **Low** | 2026-12-05 Sat PT | Yahoo; NFL.com Wk13 statuses |
| All Sunday/Monday starters (Allen, Gordon, St. Brown, Pickens, Likely, Burden, McLaughlin) | No Yahoo tag | Lock-day: none listed out in posted inactives (~8:45am PT); Gordon's list posts ~11:35am PT. KC Concepcion (BN) will play (ESPN) | 2026-12-06 08:45 PT | Yahoo; [ESPN inactives](https://www.espn.com/fantasy/football/story/_/page/FFSundayInactives-50675196/fantasy-football-injuries-nfl-week-13-inactive-active) |
| Blake Corum | No tag | Not on the Rams' final report → **Low** | 2026-12-03 15:05 PT | [Rams report](https://www.therams.com/team/injury-report/) |
| Burden / St. Brown / Pickens | No tag | Recently-returned bumps ended in Wk12 (Burden concussion 2 of 2; St. Brown rib 2 of 2; Pickens hamstring 3 of 3) → **Low** | 2026-12-01 | Yahoo |

Vegas: [Covers (Wk13 lines as of 12-1)](https://www.covers.com/nfl/week-13-odds-opening-lines-2026). Kickoffs: [CBS Sports (Wk13 schedule, ET)](https://www.cbssports.com/nfl/schedule/2026/regular/13/).
Legal: no new sources (searches returned only earlier coverage).
