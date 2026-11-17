# Week 8 — vs. Queen of the Damned (4-2)

## Early check (2026-10-23, Fri of Wk7; `pre-game-check`, partial)

Run before Wk7 is over, so only the parts that don't depend on Wk7 results or Wk8 rankings were done. FantasyPros still shows Wk7 ECR,
and waivers process after Wk7. **The real first check of the week (lineup by ECR, waivers, Yahoo suggestions, `team-scout` Wk8,
trade-finder, legal watch list) is Tue 10/27.**

Scripts (one at a time): `get-matchup 8`, `get-alerts 8 2` both worked. No pending claims or trades. Waiver priority 8, IR 0 of 2.

### Byes and our Wk8 lineup (as currently set)

| Slot | Set now | Issue | Plan |
|---|---|---|---|
| QB | Mahomes (vs. DEN) | **Allen is back from his bye** (27.5 avg vs. Mahomes 19.4) | **Start Allen** unless Tuesday's ECR says otherwise |
| TE | **Likely (NYG BYE)** | Bye | **Start Pitts** (vs. TB; 12.7 and 20.5 the last two weeks). This is why we claimed him |
| RB | Gordon, Brown | — | Recheck by ECR Tue |
| WR / W/R/T | Pickens (Q, shoulder), St. Brown, Burden | Pickens' Wk7 status is still open | Recheck after MNF |
| K | Fitzgerald (CAR vs. GB) | — | No bye; fine |
| DEF | Vikings (vs. **DET**) | Hard matchup | Look at streaming options Tue |
| BN | Miller (NO bye), Montgomery (O, HOU bye) | — | Neither plays |

**Do now (safe, reversible):** set Allen at QB and Pitts at TE for Wk8 in Yahoo. If something comes up, they can still be changed until each game locks.

### Queen of the Damned (opponent)

Full scouting report: `scouting/week-07.md`. Wk8 changes:
- **Purdy (QB) is on SF's bye** and is still in her QB slot. Her backup is **Herbert** (LAC vs. LAR). She's an active waiver player, so expect her to swap him in.
- **Evans (O) and SF bye.** Her WR room is Chase, Flowers, Tate, P. Washington.
- Alert flags on her roster (Strange and Herbert being dropped league-wide; Titans DEF and McPherson being added): **normal K/DEF/backup churn**, not news.

### Challenge: Jerry Rice Week

Rule: "Highest-scoring starting WR, league-wide." Our candidates: St. Brown (WR4 in Wk7), Pickens, Burden. Queen has Chase. No lineup impact beyond starting our best WRs.

### Trades

None pending. **#19 Mahomes ↔ Warren (Knights)** was carried over to "after Wk7." With Allen back, Mahomes becomes the spare QB again, and the Wk7 scouting backs the fit
(Knights need a QB and have a spare RB). Decide Tue, after Wk7.

### To-do status

| Item | Status |
|---|---|
| Set Allen at QB, Pitts at TE for Wk8 | **New, user**: do now |
| #19 Mahomes ↔ Warren | **Carried over → Tue 10/27** |
| Full first check (ECR lineup, waivers, DEF stream vs. DET, team-scout Wk8, trade-finder, legal watch list) | **Carried over → Tue 10/27** |
| Wk7 items (Pickens final report Sat, weather Sat, post-game Tue) | Tracked in `week-07.md` |

## Pre-game check #1 (2026-10-27, Tue; `pre-game-check`, first check of the week)

Scripts (one at a time): `get-matchup 8`, `get-alerts 8 2`, `fantasypros-ecr.js` (Wk8, posted 10/27, 12-17 experts), `get-free-agents` (K, DEF, RB, WR, TE),
`get-matchup 9` (byes), `get-yahoo-suggestions`, `scout-league 8`. All worked. No pending claims or trades. Waiver priority 8, IR 1 of 2.
**Every useful free agent is on waivers until Wed Oct 28**, so adds are claims.

**Blocker: Montgomery is IR-slotted with a Q tag.** That blocks every add and claim (Error #845) until he's moved to BN, and the bench is full.
**Fix:** drop Rodgers (QB17, PIT bye Wk9; Allen is back) → Montgomery IR → BN.

### Lineup (ECR 10/27) — 2 changes needed

| Slot | Set now | Recommended | ECR | Decided by |
|---|---|---|---|---|
| QB | **Rodgers** | **Allen** | QB1 (Rodgers QB17, Mahomes QB14) | ECR |
| RB | Gordon | Gordon | RB19 (Corum RB22) | RB coin flip (3 spots) → usage: Gordon 83% snaps, 25 carries in Wk7 vs. Corum 44%, 17 |
| RB | Brown | Brown | RB16 | ECR |
| WR | Pickens | Pickens | WR13 | ECR |
| WR | St. Brown (Q) | St. Brown | WR6 (range 5-7) | ECR; ankle, expected to play (see health) |
| TE | **Likely (BYE)** | **Pitts** | TE9 | Bye; Pitts is the cover we claimed for this |
| W/R/T | Burden | Burden | FLEX36 (Gordon 35 is in an RB slot; Corum FLEX47) | ECR (11 flex spots over Corum) |
| K | Fitzgerald | **Shrader if claimed** | K14 vs. Shrader K2 | ECR (see moves; kickers are near random, so it's cheap, not big) |
| DEF | Vikings (at DET) | **Jaguars if claimed** | DST6 vs. Jaguars DST1 (vs. IND) | ECR; DEF top-5 tier averages 7.6 vs. 4.7 for 6-12 |

Bench ranked: Mahomes QB14, Corum RB22, Tucker WR25, Miller (NO bye), Likely (bye), Montgomery (HOU bye).

**Health:** St. Brown **Q, ankle** (hurt 10/25, returned and finished the game). Campbell: rest Wed, practice Thu, "should be good." Medium tier; recheck the
Thu/Fri reports. Fallback if he's ruled out: Tucker (WR25) at WR. Everyone else has no tag.
[RotoWire](https://www.rotowire.com/football/headlines/amon-ra-st-brown-injury-nursing-ankle-issue-should-play-week-8-644494),
[Draft Sharks](https://www.draftsharks.com/fantasy-football-news/83743/amon-ra-st-brown-has-ankle-injury-likely-to-play-week-8),
[Detroit Sports Nation](https://detroitsportsnation.com/dan-campbell-amon-ra-st-brown-ennis-rakestraw-injury-update/ddrysdale/detroit-lions/10/26/2026/502772/).

### Moves (in this order)

1. **Drop Rodgers** (free; nothing to deny Queen, since Shough QB13 is already on the wire).
2. **Montgomery IR → BN** (clears Error #845).
3. **Set Allen at QB, Pitts at TE.**
4. **Waiver claims** (process Wed Oct 28; priority 8 on a rolling list):
   - Claim 1: **Jaguars DEF, drop Vikings.** DST1 vs. IND; the Vikings play at DET.
   - Claim 2: **Spencer Shrader K, drop Fitzgerald.** K2 vs. K14. Rayrays just dropped him. Low stakes: league-wide the better-ranked kicker wins only 45%.
   - Claim 3 (fallback if claim 1 fails): **Rams DEF, drop Vikings** (DST2). If claim 1 wins, this one fails on its own, because the Vikings are gone.
   Order: DEF first, because DEF ranks show a small tier effect and kicker ranks show none.

**Byes:** Wk8: Likely (Pitts covers), Miller and Montgomery (bench). **Wk9:** only Rodgers (being dropped). Nothing else needed.
**Acquisitions:** the league caps adds at 60 for the season. We're well under it but haven't been tracking the count. Start counting in `waiver-log.md`.

### Waiver scan (`waiver-targets`)

No free agent at RB, WR or TE would start for us: best RB Rachaad White (RB24), WR KC Concepcion (WR28), TE Hockenson (TE10, below Pitts TE9).
The only upgrades are K and DEF (claims above).

### Yahoo add/drop suggestions

| Yahoo suggests | ECR (10/27) | Verdict |
|---|---|---|
| Add Rachaad White, drop Kendre Miller | White RB24; Miller on bye | **Pass.** White wouldn't start over Gordon or Corum. Miller is depth until Montgomery is back (Wk9) |
| Add T.J. Hockenson, drop Kyle Pitts | Hockenson TE10 vs. Pitts TE9 | **Pass.** Pitts ranks higher and is our TE this week |
| Add Jakobi Meyers, drop Kendre Miller | Meyers WR46 | **Pass.** He'd be our WR5 |

### Trades (`trade-finder` → `trade-analyzer`, full write-up in `trades.md`)

- **Top pick: #24 Burden ↔ James Cook (Gospel). Favors us; plausible.** Gospel **benches Cook (RB6, 18.1 avg)** and starts Bernard (WR27) and Downs (WR38).
  Cook would replace Gordon (RB19), and Gordon would take Burden's flex spot (FLEX35 vs. 36), so it's about **+4 to +5 a week** for us. Gospel's lineup
  gains a starting WR. Check Yahoo's Evaluate screen before sending. Fallback: #25 Tucker + Corum ↔ Cook.
- **Mahomes: hold.** Six teams have a spare starting QB, so there's no market. #19 (Warren) is dead: the Knights now start Warren.

### Challenge: Jerry Rice Week

Rule: "Highest-scoring starting WR, league-wide." Ours: St. Brown (WR6), Pickens (WR13), Burden (WR15). The field's top: Smith-Njigba WR1, Puka WR2, Chase WR3 (Queen),
Lamb WR4. No lineup impact: we start our best WRs anyway.

### Scouting (`team-scout`, `scouting/week-08.md`)

Queen (5-2) forecasts ~111 against our ~114 once Allen and Pitts are in. **Her strengths:** Chase WR3, Flowers WR5, Kraft TE3, McPherson K3. **Her weaknesses:**
**Herbert at QB (QB26, 11.7 avg) for Purdy's bye**, and the Titans DEF (DST27). She's an active manager, so expect a QB add. League-wide: a QB glut (no Mahomes
market), Gospel benching Cook (#24), and Brigid with 3 bye starters against the Knights.

### Legal watch list (refreshed 10/27)

- **Jacobs (Dusty):** off the exempt list, played Wk7. The NFL review is still open, so a suspension is still possible. No decision found.
- **Pickens (ours):** still no Tier 1 report of a PED suspension; stays Unverified. He has played every game.

### Open to-dos

| Item | Status |
|---|---|
| Set Allen at QB, Pitts at TE (10/23 to-do) | **Carried over → now** (Rodgers is still at QB, Likely at TE) |
| Drop Rodgers; Montgomery IR → BN (Wk7 hand-off) | **New → now** |
| #19 Mahomes ↔ Warren | **Dropped**: rejected 10/26; the Knights now start Warren |
| Full first check (ECR lineup, waivers, DEF stream vs. DET, team-scout, trade-finder, legal list) | **Done** (this check) |
| Wk7 hand-off: St. Brown Q | **Carried over → Thu/Fri** practice reports |
| Wk7 hand-off: Corum's role (44% snaps, 17 carries) | **Done**: Corum RB22 vs. Gordon RB19 = coin flip, usage still favors Gordon. Watch his Wk8 snaps |
| Wk7 hand-off: Pickens' Wk7 snaps | **Dropped**: not needed for any decision (Sleeper hasn't posted it) |
| Waiver claims (Jaguars, Shrader, Rams fallback) | **New → submit today**; verify Wed after processing |
| #24 Burden ↔ Cook | **New → user's call**; send after checking Yahoo's Evaluate screen |
| Vegas totals for our games | **Carried over → Thu 10/29** (no close call depends on them yet) |

## Injury/Availability Report (cached)

| Player | Status | Note | Checked | Source |
|---|---|---|---|---|
| Amon-Ra St. Brown | **Q, ankle** | Hurt 10/25, finished the game. Rest Wed, practice Thu; Campbell "should be good" | 2026-10-27 | [RotoWire](https://www.rotowire.com/football/headlines/amon-ra-st-brown-injury-nursing-ankle-issue-should-play-week-8-644494) |
| Whole roster | No Yahoo tags except St. Brown (Q) and Montgomery (Q, IR) | — | 2026-10-27 | `get-matchup 8` |
| James Cook (trade target) | No tag; no 2026 injury report found | BUF bye was Wk7 | 2026-10-27 | `scout-league 8` |

**DEF note (2026-10-27, re-pull):** the user asked why Yahoo shows the Vikings ranked above the Jaguars (79 vs. 190). Yahoo's "Rank" on the
player card is **season-to-date fantasy points** across all players (backward-looking), not this week's rank. This week's ECR (8 experts, 10/27):
Jaguars **DST1** (vs. IND, range 1-4), Vikings now **DST7** (at DET, range 6-9). Claim 1 stands. It's a modest edge: league-wide the better-ranked
DEF has won 57% of the time, and top-5 DEFs average 7.6 vs. 4.7 for ranks 6-12.

**Verified 2026-10-27 (after user moves), `get-alerts 8 1` + `get-matchup 8`:**
- Rodgers dropped (3:01 pm). Montgomery IR → BN (IR 0 of 2). Allen QB, Pitts TE, Likely BN. Lineup matches the plan.
- Claims pending, process Oct 28, in the right order: 1 Jaguars/Vikings, 2 Shrader/Fitzgerald, 3 Rams/Vikings.
- **#24 and #25 dropped** (the user's call): Yahoo's evaluator shows +36.71 for us and −42.03 for Gospel, which makes it lopsided and a veto risk. See `trades.md`.

| Item | Status |
|---|---|
| Drop Rodgers; Montgomery IR → BN; Allen/Pitts | **Done** (verified) |
| Waiver claims | **Submitted**; verify Wed 10/28 after processing |
| #24 Burden ↔ Cook | **Dropped**: Yahoo shows −42 for Gospel; not fair to an 0-7 team |

## Pre-game check #2 (2026-10-28, Wed; user: "looks like we have a few Q's")

Scripts (one at a time): `get-alerts 8 2`, `get-matchup 8`, `fantasypros-ecr.js` (Wk8, updated 10/29, 15-19 experts). All worked.

**Claims processed (Oct 28, 1:06 am):** Jaguars added (Vikings dropped) and Shrader added (Fitzgerald dropped). Claim 3 (Rams) failed on its own, as
planned, because the Vikings were already gone. Waiver priority is now 10 (last). No pending claims or trades.

**Lineup (fresh ECR): confirmed, no changes.** Allen QB1; Brown RB15, Gordon RB19 (Corum RB23); St. Brown WR6, Pickens WR14; Pitts TE10;
Burden FLEX41 (Corum FLEX50, Tucker FLEX57); Shrader K5; Jaguars DST1. Note that Shrader kicks for IND against our Jaguars DEF, so a big
Jaguars day usually means a quieter one for Shrader. It's a small offset and not worth a move (kickers are near random).

**Q tags (both expected to play; recheck Thu/Fri):**
- **St. Brown (Q, ankle):** DNP Wed. Campbell: ramp him up Thursday, "should be good," but also "we'll see when we get there."
  [NBC/Rotoworld](https://www.nbcsports.com/fantasy/football/player-news/2026-10-28/st-brown-ankle-held-out-of-wednesdays-practice),
  [RotoWire](https://www.rotowire.com/football/headlines/amon-ra-st-brown-injury-sits-out-wednesdays-practice-644793).
- **Pickens (Q, shoulder + new hamstring):** limited Wed. Dallas only held a walkthrough, so it's an estimate. No game designation yet.
  [RotoWire](https://www.rotowire.com/football/headlines/george-pickens-injury-remains-limited-wednesday-644813),
  [NBC/Rotoworld](https://www.nbcsports.com/fantasy/football/player-news/2026-10-28/george-pickens-shoulder-hamstring-limited-wed).
- **Montgomery (Q):** HOU bye, bench. Doesn't matter this week.
- **Fallback if one WR is ruled out:** Burden moves to WR and Corum goes to FLEX (FLEX50 vs. Tucker FLEX57, a coin flip broken by Corum's growing role).
  If both are out, Burden and Tucker take WR and Corum FLEX. If a decision goes to Sunday, check the inactives ~90 minutes before that game.

**Opponent:** Queen still starts Herbert (QB). Chase is Q. She added the Bengals DEF (Titans out).

| Item | Status |
|---|---|
| Claims (Jaguars, Shrader, Rams fallback) | **Done**: Jaguars and Shrader won; Rams failed as planned |
| St. Brown / Pickens practice reports | **Carried over → Thu 10/29 and Fri 10/30** |
| Vegas totals | **Carried over → Thu 10/29** |

## Injury/Availability Report (cached, 2026-10-28)

| Player | Status | Note | Checked | Source |
|---|---|---|---|---|
| Amon-Ra St. Brown | Q, ankle | DNP Wed; ramp Thu; expected to play | 2026-10-28 | [NBC](https://www.nbcsports.com/fantasy/football/player-news/2026-10-28/st-brown-ankle-held-out-of-wednesdays-practice) |
| George Pickens | Q, shoulder/hamstring | Limited Wed (walkthrough estimate); no designation | 2026-10-28 | [RotoWire](https://www.rotowire.com/football/headlines/george-pickens-injury-remains-limited-wednesday-644813) |

## Post-game review (2026-11-03, Tue; `post-game-check`)

Scripts (one at a time): `get-matchup 8`, `get-scoreboard 8`, `run-challenge 8`, `get-alerts 9 7`, Sleeper Wks 4-8, `grade-league-decisions 8`
+ `--summary`, `playoff-odds 8`. All worked; `get-matchup` and the grader each needed one retry after a Yahoo page timeout.
Final injury designations looked up afterward: Pickens Q, limited all three practices, "expected to play"
([Fantasy Footballers](https://www.thefantasyfootballers.com/news/645112/george-pickens-questionable-for-sunday/)). St. Brown's Friday report wasn't found
(last item: Campbell "should be good", [NBC](https://www.nbcsports.com/fantasy/football/player-news/2026-10-26/st-brown-ankle-should-be-good-for-week-8)).

### Result: W 99.16-97.48 (3-5)

**Recap:** Queen brought Ja'Marr Chase (25.6), D'Andre Swift (26.9, three TDs) and a Purdy-sized hole at QB, and the hole is what she
lost by. Justin Herbert gave her 9.78, Josh Allen gave us 27.56. That gap alone was worth more than ten times the final margin. The
Jaguars DEF (20: two picks, a fumble return TD, 7 points allowed) did the rest, and that streaming claim paid off. Kyle Pitts got 1.6
to cover Likely's bye, and Spencer Shrader kicked 1 point, *against our own Jaguars*. It held together by 1.68 anyway. In the Jerry
Rice challenge, Burden's 15.1 was our best WR, 7th league-wide. The $10 goes to Tee Higgins.

### Decision log and scorecard

What we knew at decision time comes from the checks above (ECR 10/27 and the 10/29 update; grader = FantasyPros' final Sunday ECR).

| # | Decision | What we knew | Result vs. alternative | Cell | Controllable / chance |
|---|---|---|---|---|---|
| 1 | Allen at QB over Mahomes | QB1 vs. QB14 (Sun QB1 vs. QB18) | 27.56 vs. 25.44, **+2.12** | Right call, paid off | Controllable |
| 2 | Drop Rodgers; Montgomery IR → BN | QB17, PIT bye Wk9, needed to clear Error #845 | No cost (Rodgers wasn't needed) | Right call, paid off | Controllable |
| 3 | Jaguars DEF claim (drop Vikings) | DST1 vs. DST7 | 20 vs. ~7 (Sleeper), **+13** (Rams fallback: 11) | Right call, paid off | ECR call; size was chance (DEF TD) |
| 4 | Shrader K claim (drop Fitzgerald) | K2/K5 vs. K14; kickers ~random. We noted he kicks against our DEF and let it ride | 1 vs. 9, **−8** | Right call, bad luck | Chance (the offset we noted showed up) |
| 5 | Pitts at TE (Likely bye); pass on Hockenson | Pitts TE9-10 vs. Hockenson TE10, a coin flip; targets even (Pitts 6/7/5, Hockenson 13/1/5) | 1.6 vs. 13.8, **−12.2** (ex-TD −6.2) | Right call, bad luck | Chance |
| 6 | Gordon at RB over Corum | RB19 vs. RB23 Wed (Sun RB20 vs. RB27, gap 7, outside the ~3 window); usage Gordon 83% / 25 carries vs. 44% / 17 | 6.9 vs. 13.3, **−6.4** (ex-TD 6.9 vs. 7.3, −0.4) | Right call, bad luck | Chance (Corum's TD; Gordon got 19 carries on 82% of snaps) |
| 7 | Burden at FLEX over Corum | FLEX36 vs. 47 Tue, **41 vs. 50 Wed (gap 9, inside the ~10 window)**, 42 vs. 53 Sun (gap 11, outside) | 15.1 vs. 13.3, **+1.8** (ex-TD 9.1 vs. 7.3) | Right call, paid off | Controllable. See the process note on the window and suggestion 7 |
| 8 | Start St. Brown (Q, ankle) and Pickens (Q, shoulder + new hamstring) | Both expected to play; next options Tucker (WR25) / Corum (FLEX50), far behind | 9.1 and 5.8. Hindsight best: Burden to WR, Corum FLEX, **+7.5** over Pickens | Right call, bad luck | Chance. Both played limited snaps (see tier tracker); no comparable bench option |
| 9 | Drop #24/#25 (Burden ↔ Cook) | Yahoo evaluator +36.7 us / −42.0 Gospel; veto risk, fairness | Cook 17.1 for Gordon, Gordon to FLEX for Burden: **+2.0** for us this week | Right call, paid off (not a points call) | Controllable |
| 10 | Pass on Yahoo's suggestions (White, Hockenson, Meyers) | White RB24 wouldn't start; Meyers WR46 | White 13.0 (bench anyway); Hockenson see #5 | Right call | — |

**No "Wrong call" cells this week.** Process notes (no points lost):
- **No check recorded after Wed 10/28.** The Thu/Fri practice rechecks (St. Brown, Pickens) and Vegas totals were carried over and never logged, so
  the "re-pull ECR at every check" rule (Wk7) has no record of a lock-day pull. Sunday's ECR backed the same lineup (the grader finds no swaps), so it
  cost nothing. If a final check happened, it wasn't written down.
- **The Wed FLEX call sat inside the ~10 window (gap 9) without being flagged**, and suggestion 7 (lean RB within ~25 FLEX spots) pointed to
  Corum the whole week. The lineup followed ECR. By Sunday the gap was 11 (outside), so ECR's pick was correct under Rule 1. The open question
  is suggestion 7: see Lessons.

### Margin analysis

- **Hindsight-best lineup (our roster):** Corum for Gordon, **+6.4**. Pitts had no bench alternative (Likely on bye); K/DEF were fixed.
  Pulling free agents in too (Hockenson) would add +12.2, a coin flip at decision time.
- **Knowable gap before lock: 0.** The grader finds no ECR swaps on our side. Gordon vs. Corum was 7 spots on Sunday (outside the RB window),
  and usage agreed.
- **Opponent:** the grader finds no ECR swaps for Queen either. In hindsight, **Strange (6.5) at FLEX for P. Washington (3.1) would have
  won it for her by 1.72**, but ECR favored Washington, so that's chance. Her real hole was knowable (Herbert QB26 for Purdy's bye), and she
  didn't fix it: −17.8 against Allen.
- **What flips a 1.68 win:** almost anything. Her Strange swap (+3.4), one of Swift's 3 TDs, or Flowers (0 on 5 targets) catching
  one more ball. If both teams had followed ECR, the margin is still +1.68. **This was a coin flip that landed our way.** Our controllable
  edge was the Jaguars claim (+13) and Allen over Herbert; the K claim gave back 8.

### Lessons learned → proposed process updates (propose only; nothing applied)

1. **Kicker tiebreak: don't pick a kicker who faces our DEF** (this season, `season-lessons.md` suggestion 6). Evidence: structural, not
   this week's result. A good day for our DEF means few points for that kicker (here 20 vs. 1), and since kickers are interchangeable
   (46% across 327 cross-team pairs, Wks 1-8), skipping him costs nothing. Proposed wording, appended to suggestion 6: *"When choosing
   between kickers, skip the one whose team faces our DEF."* **Recommendation: change now** (it's free; n=1, so it isn't a rule
   about outcomes). **Applied 2026-11-03** (user approved).
2. **Suggestion 7 (lean RB in a close FLEX call) still has no backing in close pairs.** Wks 1-8: inside 25 FLEX spots, the RB favorite
   won 3 of 8 and the WR favorite 5 of 9; overall the RB favorite won 36 of 48 (75%) and the WR favorite 21 of 38 (55%). It was live this week
   (Corum vs. Burden) and we didn't apply it. **Recommendation: watch → Wk10**, leaning toward dropping it, per the Wk10 check.
3. **Final-check discipline:** the Wk8 file has no lock-day check (Thu/Fri reports, Vegas, ECR re-pull). Cost 0 this week. Proposed
   wording for `pre-game-check`: *"Every week ends with a logged final check on Sat or Sun (ECR re-pull, final injury designations, inactives
   for any Q starter). If it finds nothing, log 'no changes'."* **Recommendation: watch.** One unlogged week isn't a pattern, and the
   check may have happened without a write-up (open question). **2026-11-03:** the user thinks a Thursday check happened but it
   wasn't recorded. **Adopted instead:** commit every check, even a no-change one (`pre-game-check` step 6, `post-game-check` step 11), so the record exists.
4. **Q-tagged WRs played limited snaps (St. Brown −15 pts, Pickens −22).** Tier ladder now: High-tier starters 2 of 2 below average (Sadiq,
   Pickens retro); Medium 2 of 3 below. The ladder looks right, but we had no comparable bench option either time. **No change**: it informs
   tiebreaks only, which is what the ladder already does.
5. **RB 4-8 gap (Rule 1 window):** 14 of 28 (50%) through Wk8. Gordon vs. Corum (gap 7) was one of them, and a usage tiebreak would have
   picked Gordon anyway. **Watch → Wk10** (on track for the proposed widening to ~8).

**No rule changes from this week's results.** Every graded cell is a "Right call," and the losses came from chance.

### Tracking logs updated

Source accuracy (2 calls), injury-tier tracker (St. Brown, Pickens), cross-week audit, "Our games, re-scored" (Wk8), playoff odds (15.3%),
waiver log (Jaguars, Shrader; Pitts/Rodgers "Since"), scouting accuracy (9 rows) and `scouting/week-08.md` "How it played out",
`league-decisions.md` (Wks 1-8 + manager habits). No trades were executed, so `trades.md` gets no "how it played out" line.

### Challenge: Jerry Rice Week (pre-stat-correction)

Rule: highest-scoring starting WR, league-wide (FLEX counts). Receiving stats from Sleeper.

| # | Team | Player | Pts | Line | Gap to 1st |
|---|---|---|---|---|---|
| 1 | **Knights Who Say Ni** | Tee Higgins (CIN) | **32.5** | 10/155/2 on 11 targets | — |
| 2 | Queen of the Damned | Ja'Marr Chase (CIN) | 25.6 | 11/141/1 on 16 targets | −6.9 |
| 3 | Dusty Bottoms | Michael Wilson (ARI, FLEX) | 22.8 | 8/111/1 on 15 targets, +17 rush yds | −9.7 |
| 7 | J's Pancakes (us) | Luther Burden III (CHI, FLEX) | 15.1 | 7/56/1 on 9 targets | −17.4 |

**Not close:** Higgins won by about one TD. The top two were Bengals teammates in the same game; Higgins scored the extra TD, while Chase
had more catches and targets. Next: Smith-Njigba 20.8 (Brigid), Nacua 19.5 (Maria). Ours: St. Brown 9.1, Pickens 5.8.

**Shareable** (top 3 only; paste into the group chat):

```
🏈 Wk8 Jerry Rice Week: top starting WR
🥇 Knights Who Say Ni: Tee Higgins, 32.5 (10 rec, 155 yds, 2 TD)
🥈 Queen of the Damned: Ja'Marr Chase, 25.6 (11 rec, 141 yds, 1 TD), 6.9 back
🥉 Dusty Bottoms: Michael Wilson, 22.8 (8 rec, 111 yds, 1 TD), 9.7 back
(Pre-stat-correction)
```

### Hand-offs to pre-game

- Pickens and St. Brown both played ~15-30 snap-% below normal: check Wk9 practice reports for both.
- Corum has scored a TD in 4 straight games on 28-44% of snaps; Gordon got 19 carries for 6.9. Re-rank RB2 by Wk9 ECR.
- Dusty (Wk9 opponent) started Lamar (O) for a 0 and still scored 148.7: check Lamar's Wk9 status.
- Montgomery returns from the HOU bye (Q): recheck his tag.
