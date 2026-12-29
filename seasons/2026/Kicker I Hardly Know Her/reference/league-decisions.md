# League-wide Start/Sit Grading

Every week all 10 managers make start/sit calls. Each one is a free test of our lineup rules: **did the player FantasyPros ranked
higher (the "ECR favorite") actually score more?** `node yahoo/grade-league-decisions.js <week>` grades a completed week, using
FantasyPros' final Sunday rankings (archived at `?week=N`) and Yahoo's final lineups and points. `post-game-check` runs it each week
and refreshes the table below (`--summary` prints it across all graded weeks). Raw pairs are in `scouting/data/week-NN-decisions.json`.

**How a "pair" works:** each starter in a team's final lineup is compared with every bench player who could have taken his slot and
had a rank. Out/Doubtful/IR players are skipped, and so are tied scores. "Excl. TDs" removes 6 points per rushing/receiving TD to
see who got the role, not the lucky score. "Coin-flip window": the ECR gap inside which our rules call it a toss-up (**from 2026-11-17 the grader uses RB 8 and QB 8**; tables
dated before then used RB 3 and QB 3, so their inside/outside rows aren't directly comparable. Earlier text: TE ~5, RB ~3,
FLEX ~10 from `season-lessons.md`; QB/WR/K/DEF windows are placeholders, since no rule has set them yet).

**Playoff weeks (from 2026-12-29, owner approved, all seasons):** in Wks 16-17 the grader skips teams with no game (seeds 9-10) and prints who it skipped.

**Caveats:** pairs aren't independent (one starter is compared with several bench players), the windows hold small samples, and the
Sunday rankings can differ from what a manager saw when he set his lineup.

## Weeks 1-16 (graded 2026-12-29, final; re-graded the same day without the two teams that had no game): 1500 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 37 | 15 (41%) | 15 (41%) | 8 | 35.3 |
| QB | >8 | 59 | 42 (71%) | 42 (71%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 43 | 21 (49%) | 26 (60%) | 16 | 58.6 |
| RB | >8 | 303 | 228 (75%) | 234 (77%) | 14 | 61.8 |
| WR | ≤5 (coin-flip window) | 28 | 16 (57%) | 17 (61%) | 12 | 15.5 |
| WR | >5 | 439 | 296 (67%) | 296 (67%) | 17 | 44.6 |
| TE | ≤5 (coin-flip window) | 31 | 21 (68%) | 21 (68%) | 9 | 54.7 |
| TE | >5 | 50 | 30 (60%) | 33 (66%) | 5 | -24.8 |
| FLEX | ≤10 (coin-flip window) | 59 | 33 (56%) | 32 (54%) | 27 | 56.2 |
| FLEX | >10 | 400 | 289 (72%) | 300 (75%) | 38 | 180.5 |
| K | ≤3 (coin-flip window) | 5 | 3 (60%) | 3 (60%) | 1 | 4 |
| K | >3 | 14 | 6 (43%) | 6 (43%) | 4 | 3 |
| DEF | ≤3 (coin-flip window) | 1 | 1 (100%) | 1 (100%) | 1 | 11 |
| DEF | >3 | 17 | 7 (41%) | 7 (41%) | 2 | -11 |

FLEX, RB vs. WR: RB-favored 90 of 127 (71%), **19 of 37 within 25 spots**; WR-favored 47 of 78 (60%), **14 of 26 within 25 spots**.

Watch-item splits (tied scores excluded): **RB gap 4-8:** 26 of 53 (49%; 2 of 3 this week). **RB gap 9-15:** 48 of 70 (69%; 5 of 7). **WR gap ≤20:** 135 of 229 (59%; 4 of 13). **TE, neither in the top 3:** 31 of 53 (58%; 3 of 5); one of them
top 3: 19 of 27 (70%). **FLEX gap 11-25:** 64 of 99 (65%; 2 of 2). **QB, gap under 8:** 20 of 48 (42%; 0 of 2); gap ≤8: 28 of 60 (47%).

**Gospel and Brian (seeds 9-10) had no Wk16 game**, so nobody was setting those lineups and the grader now skips them. The first run counted them: 116 pairs this week, 23 of them theirs (1523 cumulative). Removing them moved no cumulative
rate above by more than a few points and changed no conclusion.

**What moved in Wk16 (93 new pairs; ECR of 12/27):**
1. **Inside the windows the favorite won 8 of 14 (57%); cumulative 110 of 204 (54%). Outside: 49 of 78 (63%); cumulative 898 of 1282 (70%).** No change to the picture.
2. **RB:** 4-8 still a coin flip (49%), 9-15 still well above it (69%). The ~8 window stays.
3. **TE:** neither top 3, 58%. Rule holds. **FLEX:** inside ~10 56%, 11-25 65%: keep ~10.
4. **WR within 20 slipped to 59%** after a 4-of-13 week, just under the 60% our "no WR window" note cites. One week; watch.
5. **QB:** close QBs 42%, still a coin flip.
6. **Our calls against ECR: two pairs, both St. Brown, both outside a window on Sunday ranks**, the first since Wk4. Burden over him (+9.2) is a rank-timing artifact (Burden locked Friday). Concepcion over him at FLEX (+8.9) was a deliberate pass on a
   Q player whose status wouldn't be known until Monday.

**QB/DEF/K across teams (Wks 1-16):** QB 430 of 702 (61%), DEF 371 of 636 (58%), K 326 of 651 (50%). By tier: QB 1-5 22.0, 6-12 17.6, 13+ 15.1; DEF 1-5 8.3, 6-12 5.6, 13+ 6.4; K 1-5 9.2, 6-12 9.0, 13+ 9.0. DEF rankings still help only a
little, kickers are still random, and close QBs are still a coin flip.

## Weeks 1-15 (graded 2026-12-22, final; end of the regular season): 1407 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 35 | 15 (43%) | 15 (43%) | 7 | 41.08 |
| QB | >8 | 55 | 39 (71%) | 39 (71%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 39 | 18 (46%) | 23 (59%) | 13 | 22.2 |
| RB | >8 | 287 | 218 (76%) | 225 (78%) | 12 | 33.9 |
| WR | ≤5 (coin-flip window) | 25 | 15 (60%) | 16 (64%) | 12 | 15.5 |
| WR | >5 | 412 | 281 (68%) | 284 (69%) | 16 | 35.4 |
| TE | ≤5 (coin-flip window) | 30 | 20 (67%) | 20 (67%) | 9 | 54.7 |
| TE | >5 | 45 | 27 (60%) | 28 (62%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 55 | 30 (55%) | 29 (53%) | 26 | 55.8 |
| FLEX | >10 | 379 | 274 (72%) | 284 (75%) | 34 | 156.7 |
| K | ≤3 | 5 | 3 | 3 | 1 | 4 |
| K | >3 | 13 | 5 | 5 | 4 | 3 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 13 | 5 | 5 | 2 | −11 |

FLEX, RB vs. WR: RB-favored 83 of 116 (72%), **16 of 34 within 25 spots**; WR-favored 45 of 76 (59%), **13 of 25 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-15; tied scores excluded): **RB gap 4-8:** 24 of 50 (48%; 3 of 5 this week). **RB gap 9-15:** 43 of 63 (68%; 6 of 7).
**WR gap ≤20:** 131 of 216 (61%; 11 of 21). **TE, neither in the top 3:** 28 of 48 (58%; 2 of 3); one of them top 3: 18 of 26 (69%). **FLEX gap 11-25:** 62 of 97 (64%; 9 of 13).
**QB, gap under 8:** 20 of 46 (43%); gap ≤8: 28 of 58 (48%).

**What moved in Wk15 (137 new pairs; ECR of 12/20):**
1. **Inside the windows the favorite won 15 of 23 this week (65%); cumulative 102 of 190 (54%). Outside: 75 of 114 (66%) this week; cumulative 849 of 1204 (71%).** The windows hold
   through the full regular season: about a coin flip inside, about 70% outside.
2. **RB:** gap 4-8 went 3 of 5 (cumulative 48%), 9-15 went 6 of 7 (68%). The ~8 window stays.
3. **TE:** neither top 3, 2 of 3 this week (cumulative 58%). Still close to a coin flip; the rule holds.
4. **WR within 20: 61%** (no WR window). **FLEX 11-25: 64%** (keep ~10). **FLEX inside ~10: 55%** (30 of 55), up from 49%, still a coin flip. Close FLEX RB-vs-WR pairs stay coin
   flips (16 of 34, 13 of 25).
5. **QB:** close QBs went 1 of 4 this week; cumulative 43% under 8. Still a coin flip (Allen over Mahomes was outside the window this week: QB1 vs. QB13, +27.08).
6. **Our calls against ECR: one, inside a window** (Concepcion over Burden at FLEX, 52 vs. 47 on the lock-day ranks, −13.6, the written later-kickoff tiebreak). **None outside a
   window for the 10th week running.**

**QB/DEF/K across teams (Wks 1-15, final):** QB 414 of 674 (61%), DEF 356 of 610 (58%), K 310 of 623 (50%). By tier: QB 1-5 22.2, 6-12 17.8, 13+ 15.1;
DEF 1-5 8.3, 6-12 5.6, 13+ 6.4; K 1-5 9.0, 6-12 9.1, 13+ 8.7. **DEF ~58%** (rankings help a little, mostly the top 5). **Kickers random (50%, flat across tiers).**
This week alone DEF went 17 of 43 (40%) and the DST13+ group out-scored DST1-5 (9.3 vs. 7.2): one week of noise.

## Weeks 1-14 (graded 2026-12-14, re-graded final 2026-12-15 after MNF): 1270 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 31 | 14 (45%) | 14 (45%) | 6 | 27.8 |
| QB | >8 | 52 | 36 (69%) | 36 (69%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 32 | 14 (44%) | 17 (53%) | 12 | 14.3 |
| RB | >8 | 262 | 199 (76%) | 205 (78%) | 10 | 24.4 |
| WR | ≤5 (coin-flip window) | 23 | 14 (61%) | 15 (65%) | 12 | 15.5 |
| WR | >5 | 370 | 256 (69%) | 258 (70%) | 14 | 16.9 |
| TE | ≤5 (coin-flip window) | 28 | 18 (64%) | 18 (64%) | 9 | 54.7 |
| TE | >5 | 42 | 26 (62%) | 27 (64%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 47 | 23 (49%) | 23 (49%) | 21 | 10.3 |
| FLEX | >10 | 343 | 250 (73%) | 262 (76%) | 26 | 123.2 |
| K | ≤3 | 5 | 3 | 3 | 1 | 4 |
| K | >3 | 11 | 4 | 4 | 2 | 4 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 10 | 3 | 3 | 2 | −11 |

FLEX, RB vs. WR: RB-favored 77 of 106 (73%), **13 of 28 within 25 spots**; WR-favored 38 of 67 (57%), **10 of 21 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-14; tied scores excluded): **RB gap 4-8:** 21 of 45 (47%; no new pairs). **RB gap 9-15:** 37 of 56 (66%).
**WR gap ≤20:** 120 of 195 (62%). **TE, neither in the top 3:** 26 of 45 (58%); one of them top 3: 17 of 24 (71%). **FLEX gap 11-25:** 53 of 84 (63%).
**QB within a team, gap under 8:** 19 of 42 (45%); gap ≤8: 27 of 54 (50%).

**What moved in Wk14 (107 new pairs):**
1. **Inside the windows the favorite won 6 of 10 this week; cumulative 87 of 167 (52%). Outside: 81 of 96 (84%) this week, the best week yet; cumulative 774 of 1090 (71%).** (Final after MNF: the Knights' Steelers-vs-Lions DEF pair ended 4-4, a tie, so it drops out.)
   The windows hold for a 14th week.
2. **RB:** no gap 4-8 pairs this week; 9-15 went 4 of 5 (cumulative 66%). The ~8 window stays.
3. **TE:** neither top 3, 2 of 2 this week (cumulative 58%). Still close to a coin flip; the rule holds.
4. **WR within 20: 62%** (12 of 16 this week; no WR window). **FLEX 11-25: 63%** (keep ~10). Close FLEX RB-vs-WR pairs still coin flips (13 of 28, 10 of 21).
5. **QB:** within a team, gap under 8: 45% (1 of 3 this week, Allen over Mahomes won by 20.22). Close QBs remain a coin flip.
6. **Our calls against ECR: none** (every starter was the ECR favorite at lock). **None outside a window for the 9th week running.** Our two losing calls (Marks over Concepcion −5.4,
   Browns over Bucs −5) both followed ECR.

**QB/DEF/K across teams (Wks 1-14, final):** QB 385 of 629 (61%), DEF 339 of 567 (60%), K 286 of 580 (49%). By tier: QB 1-5 22.1, 6-12 17.7, 13+ 14.7;
DEF 1-5 8.3, 6-12 5.6, 13+ 6.1; K 1-5 9.0, 6-12 9.2, 13+ 9.0. **DEF ~60%** (rankings help a little). **Kickers still random (49%, flat across tiers).**

## Weeks 1-13 (graded 2026-12-08): 1163 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 26 | 12 (46%) | 12 (46%) | 6 | 27.8 |
| QB | >8 | 50 | 34 (68%) | 34 (68%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 32 | 14 (44%) | 17 (53%) | 12 | 14.3 |
| RB | >8 | 242 | 181 (75%) | 191 (79%) | 8 | 5.8 |
| WR | ≤5 (coin-flip window) | 22 | 13 (59%) | 14 (64%) | 11 | 9.7 |
| WR | >5 | 331 | 224 (68%) | 226 (68%) | 14 | 16.9 |
| TE | ≤5 (coin-flip window) | 28 | 18 (64%) | 18 (64%) | 9 | 54.7 |
| TE | >5 | 38 | 22 (58%) | 24 (63%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 43 | 20 (47%) | 20 (47%) | 20 | 16.2 |
| FLEX | >10 | 316 | 227 (72%) | 240 (76%) | 26 | 123.2 |
| K | ≤3 | 5 | 3 | 3 | 1 | 4 |
| K | >3 | 9 | 3 | 3 | 1 | −2 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 8 | 2 | 2 | 2 | −11 |

FLEX, RB vs. WR: RB-favored 70 of 97 (72%), **10 of 24 within 25 spots**; WR-favored 33 of 62 (53%), **9 of 20 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-13; tied scores excluded): **RB gap 4-8:** 21 of 45 (47%). **RB gap 9-15:** 33 of 51 (65%).
**WR gap ≤20:** 108 of 179 (60%). **TE, neither in the top 3:** 24 of 43 (56%); one of them top 3: 15 of 22 (68%). **FLEX gap 11-25:** 48 of 76 (63%).
**QB within a team, gap under 8:** 18 of 39 (46%); gap ≤8: 25 of 49 (51%).

**What moved in Wk13 (106 new pairs):**
1. **Inside the windows the favorite won 11 of 20 this week; cumulative 81 of 157 (52%). Outside: 59 of 86 (69%) this week; cumulative 693 of 994 (70%).**
   The windows hold for a 13th week.
2. **RB:** gap 4-8 still a coin flip (47%), gap 9-15 still well above it (65%, n=51). The ~8 window stays.
3. **TE:** neither top 3 at **56%** (n=43). Still close to a coin flip; the rule holds.
4. **WR within 20: 60%** (no WR window). **FLEX 11-25: 63%** (keep ~10). Close FLEX RB-vs-WR pairs are still coin flips either way (10 of 24, 9 of 20).
5. **QB (the Wk13 implied-total review):** within a team, gap under 8: **46%** (3 of 4 this week). Across teams 61%; tiers 21.9 / 17.8 / 14.8. Close QBs remain a coin
   flip; the ~8 window is fine. The pairs carry no Vegas data, so the league can't test the implied-total tiebreak itself (see `week-13.md` lesson 1).
6. **Our calls against ECR: one listed, Brown over Gordon at RB (+3.7 for the bench), a 1-spot coin flip on the 30-expert lock-day ranks, broken on usage.**
   Burden over Brown at FLEX followed ECR (FLEX37 vs. 39). **None outside a window for the 8th week running.**

**QB/DEF/K across teams (Wks 1-13):** QB 355 of 584 (61%), DEF 311 of 523 (59%), K 268 of 536 (50%). By tier: QB 1-5 21.9, 6-12 17.8, 13+ 14.8;
DEF 1-5 8.3, 6-12 5.7, 13+ 6.2; K 1-5 9.2, 6-12 9.1, 13+ 9.0. **DEF ~59%** (rankings help a little). **Kickers still random (50%, flat across tiers).**

## Weeks 1-12 (graded 2026-11-30): 1057 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 21 | 9 (43%) | 9 (43%) | 5 | 14.28 |
| QB | >8 | 47 | 31 (66%) | 31 (66%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 27 | 11 (41%) | 14 (52%) | 10 | 6.1 |
| RB | >8 | 229 | 171 (75%) | 181 (79%) | 8 | 5.8 |
| WR | ≤5 (coin-flip window) | 20 | 13 (65%) | 13 (65%) | 10 | 12.1 |
| WR | >5 | 295 | 197 (67%) | 199 (67%) | 11 | 11.9 |
| TE | ≤5 (coin-flip window) | 25 | 16 (64%) | 16 (64%) | 8 | 49.7 |
| TE | >5 | 36 | 21 (58%) | 22 (61%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 39 | 18 (46%) | 17 (44%) | 19 | 8.7 |
| FLEX | >10 | 286 | 209 (73%) | 220 (77%) | 25 | 114.5 |
| K | ≤3 | 4 | 2 | 2 | 1 | 4 |
| K | >3 | 8 | 3 | 3 | 1 | −2 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 7 | 2 | 2 | 2 | −11 |

FLEX, RB vs. WR: RB-favored 61 of 83 (73%), **8 of 19 within 25 spots**; WR-favored 33 of 59 (56%), **9 of 18 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-12; tied scores excluded): **RB gap 4-8:** 19 of 41 (46%; 49% ex-TD). **RB gap 9-15:**
31 of 48 (65%; 67% ex-TD). **WR gap ≤20:** 99 of 163 (61%). **TE, neither in the top 3:** 22 of 40 (55%; 58% ex-TD); one of them top 3: 14 of 20 (70%); both top 3: 1 of 1.
**FLEX gap 11-25:** 44 of 67 (66%; 70% ex-TD). **QB within a team, gap under 8:** 15 of 35 (43%).

**What moved in Wk12 (112 new pairs):**
1. **Inside the windows the favorite won 9 of 18 this week; cumulative 70 of 137 (51%). Outside: 62 of 93 (67%) this week; cumulative 634 of 908 (70%).**
   The windows hold for a 12th week.
2. **RB:** gap 4-8 still a coin flip (46%), gap 9-15 still well above it (65%, n=48). The ~8 window stays.
3. **TE:** neither top 3 went 4 of 4 for the favorite this week, so the cumulative rose from 50% to **55%** (n=40). Still close to a coin flip; the rule holds.
4. **WR within 20: 61%** (no WR window). **FLEX 11-25: 66%** (keep ~10). Close FLEX RB-vs-WR pairs are still a coin flip either way (8 of 19, 9 of 18).
5. **QB:** within a team, gap under 8: **43%** (0 of 2 this week, one of them our Allen QB3 over Mahomes QB9, −1.62). Across teams 61%; tiers 21.9 / 18.0 / 14.5.
   Close QBs remain a coin flip; the ~8 window is fine. The implied-total tiebreak review is due at the Wk13 post-game.
6. **Our calls against ECR: one listed, Corum over Gordon at RB (+12.7 for the bench), but it's inside the window and rests on the 11/29 ranks,
   published four days after Corum played.** On the 11/25 ranks we had at his Wednesday lock it was RB21 vs. RB22 (Corum ahead by one). Burden over Corum at
   FLEX (FLEX32 vs. 35 on 11/25; the grader has FLEX36 vs. 30 on 11/29) cost 21.5, also inside the window. **None outside a window for the 7th week running.**
   Caveat for Thanksgiving weeks: the grader scores every pair on the Sunday ranks, so Wed/Thu locks are judged on ranks the manager couldn't see.

**QB/DEF/K across teams (Wks 1-12):** QB 330 of 540 (61%), DEF 293 of 482 (61%), K 248 of 495 (50%). By tier: QB 1-5 21.9, 6-12 18.0, 13+ 14.5;
DEF 1-5 8.4, 6-12 5.4, 13+ 6.3; K 1-5 9.1, 6-12 9.5, 13+ 8.8. **DEF ~61%** (rankings help a little). **Kickers still random (50%, flat across tiers).**
Our own K swap this week (McLaughlin K7 for Shrader K21) lost 2 to 14, which fits.

## Weeks 1-11 (graded 2026-11-24): 945 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤8 (coin-flip window) | 18 | 8 (44%) | 8 (44%) | 5 | 14.28 |
| QB | >8 | 44 | 28 (64%) | 28 (64%) | 7 | 6.58 |
| RB | ≤8 (coin-flip window) | 21 | 8 (38%) | 12 (57%) | 7 | 1.3 |
| RB | >8 | 207 | 154 (74%) | 164 (79%) | 6 | −5.1 |
| WR | ≤5 (coin-flip window) | 20 | 13 (65%) | 13 (65%) | 10 | 12.1 |
| WR | >5 | 262 | 175 (67%) | 175 (67%) | 9 | −11.9 |
| TE | ≤5 (coin-flip window) | 23 | 14 (61%) | 14 (61%) | 8 | 49.7 |
| TE | >5 | 34 | 19 (56%) | 20 (59%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 33 | 15 (45%) | 15 (45%) | 16 | 0.7 |
| FLEX | >10 | 256 | 192 (75%) | 200 (78%) | 20 | 47.8 |
| K | ≤3 | 3 | 2 | 2 | 1 | 4 |
| K | >3 | 7 | 2 | 2 | 1 | −2 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 5 | 2 | 2 | 1 | −6 |

The grader's QB and RB rows now use the ~8 windows (since 2026-11-17), so they aren't comparable with the Wks 1-10 table's ≤3 rows.
FLEX, RB vs. WR: RB-favored 53 of 70 (76%), **6 of 15 within 25 spots**; WR-favored 30 of 52 (58%), **8 of 15 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-11; tied scores excluded): **RB gap 4-8:** 18 of 37 (49%; 54% ex-TD). **RB gap 9-15:**
28 of 41 (68%). **WR gap ≤20:** 89 of 146 (61%). **TE, neither in the top 3:** 18 of 36 (50%; 53% ex-TD); one of them top 3: 14 of 20 (70%); both top 3: 1 of 1.
**FLEX gap 11-25:** 40 of 59 (68%; 73% ex-TD). **QB within a team, gap under 8:** 15 of 33 (45%).

**What moved in Wk11 (75 new pairs):**
1. **Inside the windows the favorite won 10 of 19 this week; cumulative 61 of 119 (51%). Outside: 42 of 55 (76%) this week; cumulative 572 of 815 (70%).**
   The windows hold for an 11th week.
2. **RB:** gap 4-8 still a coin flip (49%), gap 9-15 well above it (68%): the ~8 window is in the right place.
3. **TE:** neither top 3 still 50% (n=36), so the Wk10 rule holds. The one both-top-3 pair was **ours** (Loveland TE1 over Likely TE3 on lock-day ECR; we
   started Likely on the 11/20 ranks). See `week-11.md` lesson 2.
4. **WR within 20: 61%** (no WR window). **FLEX 11-25: 68%** (keep ~10). Close FLEX RB-vs-WR pairs stay a coin flip either way (6 of 15, 8 of 15), which backs
   dropping suggestion 7.
5. **Our calls against ECR: one** (Likely over Loveland, inside the TE window on lock-day ranks; −6.4). It came from not re-pulling, not from overriding ECR.
   None outside a window for the sixth week running.

**QB/DEF/K across teams (Wks 1-11):** QB 301 of 495 (61%), DEF 272 of 448 (61%), K 222 of 452 (49%). By tier: QB 1-5 22.2, 6-12 18.2, 13+ 15.2;
DEF 1-5 8.3, 6-12 5.4, 13+ 6.1; K 1-5 9.1, 6-12 9.6, 13+ 9.0. **DEF ~61%** (rankings help a little). **Kickers still random (49%, flat across tiers).**
**Close QBs still a coin flip:** within a team, gap under 8, 45% (0 of 3 this week, including our Allen QB2 over Mahomes QB4, −10.8). No change to the ~8 window.

## Weeks 1-10 (graded 2026-11-17): 870 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤3 (coin-flip window) | 14 | 7 (50%) | 7 (50%) | 5 | 14.28 |
| QB | >3 | 44 | 28 (64%) | 28 (64%) | 7 | 6.58 |
| RB | ≤3 (coin-flip window) | 16 | 6 (38%) | 10 (63%) | 7 | 1.3 |
| RB | >3 | 194 | 144 (74%) | 154 (79%) | 6 | −5.1 |
| WR | ≤5 (coin-flip window) | 17 | 10 (59%) | 10 (59%) | 9 | 9.7 |
| WR | >5 | 242 | 161 (67%) | 163 (67%) | 9 | −11.9 |
| TE | ≤5 (coin-flip window) | 22 | 13 (59%) | 13 (59%) | 7 | 43.3 |
| TE | >5 | 32 | 17 (53%) | 18 (56%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 29 | 13 (45%) | 12 (41%) | 15 | 1.1 |
| FLEX | >10 | 236 | 176 (75%) | 184 (78%) | 17 | 59.9 |
| K | ≤3 | 1 | 1 | 1 | 0 | 0 |
| K | >3 | 7 | 2 | 2 | 1 | −2 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 5 | 2 | 2 | 1 | −6 |

FLEX, RB vs. WR: RB-favored pairs 45 of 60 (75%), **5 of 13 within 25 spots** (4 of 13 ex-TD); WR-favored 27 of 48 (56%), **7 of 13 within 25 spots**.

Watch-item splits (from `scouting/data/week-NN-decisions.json`, Wks 1-10; tied scores excluded): **RB gap 4-8:** 16 of 32 (50%; 56% ex-TD).
**WR gap ≤20:** 77 of 129 (60%; 60% ex-TD). **TE, neither in the top 3:** 16 of 34 (47%; 50% ex-TD); one of them top 3: 14 of 20 (70%). **FLEX gap 11-25:**
37 of 54 (69%). **QB within a team, gap under 8:** 15 of 30 (50%).

**What moved in Wk10 (78 new pairs):**
1. **Inside the windows the favorite won 3 of 8 this week; cumulative 51 of 100 (51%). Outside: 46 of 69 (67%) this week; cumulative 530 of 760 (70%).**
   The window idea holds for a tenth week.
2. **TE watch item holds at the Wk10 decision point:** TEs outside the top 3 are 47% at any gap (n=34); one top-3 TE involved, 70%. Proposed for Rule 1
   in the Wk10 post-game.
3. **RB gap 4-8 still 50% (n=32; 2 of 4 this week).** Proposed widening the RB window to ~8.
4. **WR within 20 spots 60% (n=129):** above the ~55% trigger; no WR window. **FLEX 11-25: 69%**: keep FLEX at ~10.
5. **FLEX RB lean (suggestion 7): close column doesn't lean RB** (RB-favored 5 of 13, WR-favored 7 of 13). Proposed dropping it.
6. **Our calls against ECR: none** (first week with zero since Wk8). None outside a window for the fifth week running.

**QB/DEF/K across teams (Wks 1-10):** QB 272 of 450 (60%), DEF 253 of 414 (61%), K 198 of 410 (48%). By gap: **QB** 1-3 53%, 4-8 61%, 9-15 67%, 16+ 83%;
**DEF** 58% / 62% / 59% / 70%; **K** 47% / 50% / 46% / 52%. By tier: QB 1-5 22.3, 6-12 18.3, 13+ 15.7; DEF 1-5 8.3, 6-12 5.4, 13+ 5.7; K 1-5 9.1,
6-12 9.6, 13+ 9.0. **DEF ~60%**: top-5 defenses do score ~3 more, so rankings help a little. **Kickers still random (48%, flat across tiers)**: proposed
for promotion to `methodology/rules.md`. **Close QBs (gap under ~8) are still a coin flip** (53-61% across teams, 50% within teams): Wk10's Mahomes (QB8,
35.42) over Allen (QB1, 23.34) on our bench is one more. Proposed a ~8 QB window (watch).

## Weeks 1-9 (graded 2026-11-10): 792 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤3 (coin-flip window) | 11 | 6 (55%) | 6 (55%) | 3 | 1.28 |
| QB | >3 | 40 | 26 (65%) | 26 (65%) | 7 | 6.58 |
| RB | ≤3 (coin-flip window) | 15 | 5 (33%) | 9 (60%) | 7 | 1.3 |
| RB | >3 | 176 | 130 (74%) | 138 (78%) | 5 | −10.5 |
| WR | ≤5 (coin-flip window) | 16 | 10 (63%) | 10 (63%) | 9 | 9.7 |
| WR | >5 | 224 | 151 (67%) | 151 (67%) | 9 | −11.9 |
| TE | ≤5 (coin-flip window) | 21 | 13 (62%) | 12 (57%) | 7 | 43.3 |
| TE | >5 | 29 | 15 (52%) | 16 (55%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 27 | 12 (44%) | 11 (41%) | 13 | −7.6 |
| FLEX | >10 | 214 | 160 (75%) | 167 (78%) | 11 | 21.3 |
| K | ≤3 | 1 | 1 | 1 | 0 | 0 |
| K | >3 | 5 | 1 | 1 | 1 | −2 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 3 | 1 | 1 | 1 | −6 |

FLEX, RB vs. WR: RB-favored pairs 42 of 57 (74%), **4 of 12 within 25 spots**; WR-favored 25 of 43 (58%), **6 of 11 within 25 spots**.

Watch-item splits (from `scouting/data/week-0N-decisions.json`, Wks 1-9; tied scores excluded): **RB gap 4-8:** 14 of 28 (50%; 54% ex-TD; no new pairs in Wk9).
**WR gap ≤20:** 69 of 114 (61%; 60% ex-TD). **TE, neither in the top 3:** 15 of 32 (47%); one of them top 3: 13 of 18 (72%). **FLEX gap 11-25:** 29 of 43 (67%).

**What moved in Wk9 (96 new pairs):**
1. **Inside the windows the favorite won 7 of 16 (44%) this week; cumulative 48 of 92 (52%). Outside: 57 of 79 (72%) this week; cumulative
   484 of 691 (70%).** The window idea holds for a ninth week.
2. **TE watch item holds:** >5 spots 52%, and TEs outside the top 3 are 47% at any gap (one top-3 TE involved: 72%). Ready for the Wk10 proposal.
3. **RB gap 4-8 unchanged at 50% (n=28).** Our Gordon vs. Corum moved to a 10-spot gap by Sunday, so it isn't in that bucket; Corum won it by a TD.
4. **WR within 20 spots rose to 61% (n=114)**, now above the ~55% trigger, so a WR window looks less needed. **FLEX 11-25: 67%**, keep FLEX at ~10.
5. **FLEX RB lean (suggestion 7): the close column now runs against it.** Close RB-favored pairs 4 of 12 (33%), WR-favored 6 of 11 (55%). Our own Wk9
   FLEX (Concepcion 16.8 vs. Kamara 6.4, 6 spots) is one more example. Leaning toward dropping the suggestion at the Wk10 check.
6. **Our calls against ECR: one, inside a window** (Kamara FLEX60 over Corum FLEX59, a 1-spot coin flip; −5.4, ex-TD +0.6). None outside a window
   for the fourth week running.

**QB/DEF/K across teams (Wks 1-9):** QB 244 of 405 (60%), DEF 222 of 369 (60%), K 171 of 369 (46%). By gap: **QB** 1-3 53%, 4-8 61%, 9-15 65%, 16+ 85%;
**DEF** 58% / 64% / 55% / 66%; **K** 44% / 46% / 45% / 54%. By tier: QB 1-5 22.1, 6-12 18.2, 13+ 15.6; DEF 1-5 8.4, 6-12 4.6, 13+ 6.5; K 1-5 8.8,
6-12 10.0, 13+ 9.0. **DEF still near a coin flip (60%)** below the top 5. **Kickers still random (46%, top-5 kickers score the least).** Close QBs (gap
under ~8) are 57% combined: still a coin flip, so a QB8 isn't much worse than a QB2 in a given week (Mahomes QB5 beat Allen QB2 in Wk9). That matters
for trade pricing, not our lineup.

## Weeks 1-8 (graded 2026-11-03): 696 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤3 (coin-flip window) | 8 | 6 (75%) | 6 (75%) | 3 | 1.3 |
| QB | >3 | 36 | 24 (67%) | 24 (67%) | 7 | 6.6 |
| RB | ≤3 (coin-flip window) | 12 | 5 (42%) | 7 (58%) | 5 | 6.6 |
| RB | >3 | 158 | 116 (73%) | 123 (78%) | 5 | −10.5 |
| WR | ≤5 (coin-flip window) | 14 | 9 (64%) | 9 (64%) | 8 | 23.7 |
| WR | >5 | 200 | 133 (67%) | 135 (68%) | 7 | 0.2 |
| TE | ≤5 (coin-flip window) | 17 | 9 (53%) | 9 (53%) | 7 | 43.3 |
| TE | >5 | 25 | 13 (52%) | 14 (56%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 23 | 10 (43%) | 10 (43%) | 11 | −5.9 |
| FLEX | >10 | 187 | 139 (74%) | 147 (79%) | 9 | 12.3 |
| K | ≤3 | 1 | 1 | 1 | 0 | 0 |
| K | >3 | 4 | 1 | 1 | 0 | 0 |
| DEF | ≤3 | 1 | 1 | 1 | 1 | 11 |
| DEF | >3 | 2 | 1 | 1 | 1 | −6 |

FLEX, RB vs. WR: RB-favored pairs 36 of 48 (75%), 3 of 8 within 25 spots; WR-favored 21 of 38 (55%), 5 of 9 within 25 spots.

Watch-item splits (computed from `scouting/data/week-0N-decisions.json`, Wks 1-8): **RB gap 4-8:** 14 of 28 (50%; 54% ex-TD).
**WR gap ≤20:** 57 of 99 (58%). **TE, neither in the top 3:** 12 of 28 (43%); one of them top 3: 10 of 15 (67%). **FLEX gap 11-25:** 25 of 36 (69%).

**What moved in Wk8 (89 new pairs):**
1. **Inside the windows the favorite won 8 of 11 (73%) this week; cumulative 39 of 74 (53%). Outside: 52 of 75 (69%) this week; cumulative
   425 of 606 (70%).** The window idea still holds.
2. **The TE watch item holds:** >5 spots, 13 of 25 (52%), and TEs outside the top 3 are 43% at any gap. On track for the Wk10 proposal
   ("TE outside the top 3: every call is a toss-up").
3. **RB gap 4-8 is a coin flip (50%, n=28)**, which supports widening the RB window from ~3 to ~8 at Wk10. Our Gordon vs. Corum (gap 7) went
   to the underdog by a TD.
4. **WR within 20 spots: 58% (n=99)**, near the 55% trigger for a WR window. **FLEX 11-25: 69%**, above the ~60% that would justify
   widening the FLEX window, so keep FLEX at ~10.
5. **FLEX RB lean (suggestion 7):** close RB-favored pairs 3 of 8, WR-favored 5 of 9. The close column doesn't lean RB, so the Wk10
   check is leaning toward dropping the suggestion.
6. **Our calls against ECR: none in Wk8** (third week running). Queen made none either.

**QB/DEF/K across teams (Wks 1-8):** QB 211 of 360 (59%), DEF 198 of 335 (59%), K 149 of 327 (46%). By tier: QB 1-5 22.1, 6-12 18.7,
13+ 15.9; DEF 1-5 8.2, 6-12 4.4, 13+ 6.7; K 1-5 8.2, 6-12 9.9, 13+ 8.4. **Wk8 alone was a strong ranking week** (QB 73%, DEF 72%; top-5
DEFs averaged 12.2), which nudged DEF from 57% to 59%: still near a coin flip below the top 5. **Kickers still look random (46%).** Close QBs
(gap 1-3 across teams was 51% through Wk6) still argue for a wider QB window; that matters for trades more than our lineup (Allen is QB1-5).

## Weeks 1-7 (graded 2026-10-26): 607 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤3 (coin-flip window) | 7 | 5 (71%) | 5 (71%) | 2 | −1.3 |
| QB | >3 | 31 | 21 (68%) | 21 (68%) | 6 | 1.6 |
| RB | ≤3 (coin-flip window) | 11 | 4 (36%) | 6 (55%) | 5 | 6.6 |
| RB | >3 | 139 | 104 (75%) | 110 (79%) | 4 | −0.2 |
| WR | ≤5 (coin-flip window) | 11 | 8 (73%) | 8 (73%) | 6 | 20.4 |
| WR | >5 | 175 | 116 (66%) | 116 (66%) | 5 | −2.0 |
| TE | ≤5 (coin-flip window) | 14 | 6 (43%) | 6 (43%) | 5 | 35.7 |
| TE | >5 | 24 | 12 (50%) | 13 (54%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 20 | 8 (40%) | 8 (40%) | 11 | −5.9 |
| FLEX | >10 | 162 | 120 (74%) | 126 (78%) | 6 | 12.7 |
| K | ≤3 | 1 | 1 | 1 | 0 | 0 |
| K | >3 | 3 | 1 | 1 | 0 | 0 |
| DEF | >3 | 1 | 0 | 0 | 1 | −6 |

FLEX, RB vs. WR: RB-favored pairs 31 of 41 (76%), 3 of 7 within 25 spots; WR-favored 18 of 34 (53%), 3 of 7 within 25 spots.

**What moved in Wk7 (89 new pairs):**
1. **Inside the windows the favorite won 31 of 63 (49%); outside, 373 of 531 (70%)** (QB/RB/WR/TE/FLEX; after Wk6: 24 of 48 and 331 of 465). The window idea still holds.
2. **The TE watch item holds:** >5 spots, 12 of 24 (50%). Ours went the same way (Likely TE5 vs. Pitts TE11, 2.2 vs. 10.7). Decide at Wk10.
3. **FLEX inside 10 spots dropped to 40% (20 pairs)**, and going against ECR there gained 5.9. That's still coin-flip territory, so the
   later-kickoff tiebreak stands. FLEX >10 held at 74%.
4. **QB in-team pairs: 71% even inside 3 spots (n=7).** No case for a QB window yet.
5. **Our calls against ECR: none in Wk7** (the grader found no swaps on our side). Maria's two netted her about +0.5.

**QB/DEF/K across teams (Wks 1-7):** QB 178 of 315 (57%), DEF 167 of 292 (57%), K 127 of 285 (45%). By tier: QB 1-5 22.1 avg,
6-12 19.3, 13+ 17.0 (tiers still separate QBs); DEF 1-5 7.6, 6-12 4.7, 13+ 6.1 (near random below the top 5); K 1-5 8.5, 6-12 10.2,
13+ 8.9 (**no tier effect**). DEF rankings are still near a coin flip (~57%), and kickers still look random.

## Weeks 1-6 (graded 2026-10-23, regraded 2026-10-24): 518 pairs

| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |
|---|---|---|---|---|---|---|
| QB | ≤3 (coin-flip window) | 5 | 4 (80%) | 4 (80%) | 2 | −1.3 |
| QB | >3 | 27 | 20 (74%) | 20 (74%) | 4 | −10.5 |
| RB | ≤3 (coin-flip window) | 9 | 3 (33%) | 5 (56%) | 3 | 8.2 |
| RB | >3 | 118 | 90 (76%) | 95 (81%) | 4 | −0.2 |
| WR | ≤5 (coin-flip window) | 9 | 6 (67%) | 6 (67%) | 6 | 20.4 |
| WR | >5 | 151 | 101 (67%) | 102 (68%) | 5 | −2.0 |
| TE | ≤5 (coin-flip window) | 11 | 5 (45%) | 5 (45%) | 5 | 35.7 |
| TE | >5 | 22 | 11 (50%) | 12 (55%) | 5 | −24.8 |
| FLEX | ≤10 (coin-flip window) | 13 | 5 (38%) | 6 (46%) | 6 | −9.3 |
| FLEX | >10 | 141 | 104 (74%) | 110 (78%) | 3 | −5.8 |
| K | ≤3 | 1 | 1 | 1 | 0 | 0 |
| K | >3 | 3 | 1 | 1 | 0 | 0 |

"Points lost going against ECR" is summed over the calls where a manager started the lower-ranked player. Positive = it cost them;
negative = it paid off.

## What it says so far

1. **The coin-flip windows hold up.** Inside a window the ECR favorite won **24 of 48 (50%)**, exactly a coin flip. Outside one it
   won **331 of 465 (71%)**. That supports the all-seasons rule "follow ECR, but a narrow gap is a toss-up" (`methodology/rules.md` #3),
   and it's the first evidence for the window idea beyond our own roster.
2. **Outside the windows, ECR is reliable at RB (76%, 81% excluding TDs), FLEX (74%), QB (74%) and WR (68%).** Going against it
   there was rare (16 calls in 6 weeks league-wide), and on net it gained or lost almost nothing.
3. **TE is the exception: the favorite won only 50% even with a gap over 5 spots (n=22).** TE scoring hangs on TDs and a few targets,
   so ECR may separate TEs less well than other positions. The sample is small and includes several of our own Pitts/Likely weeks, so
   this is a **watch item, not a rule change**. If it holds through ~Wk10, the TE window should be wider than 5.
4. **Our own calls against ECR were all early.** We went against ECR 10 times, the most in the league, but 9 came in Wks 1-4, before the
   ECR-first rule (2026-10-11). The one since then (Wk6, Miller RB30 over Kamara RB27) was inside the RB window: a coin flip by our rules.
5. **League-wide, managers went against ECR on 9% of pairs in Wks 1-4 (34/388) and 8% in Wks 5-6 (10/133).**

The 2026-10-24 regrade (to add DEF/K, below) found 3 fewer WR pairs than the first run (Yahoo's past-week rosters came back slightly
different). Outside the window WR moved from 68% to 67%; nothing else changed.

## QB, DEF and K, compared across teams (Wks 1-6, added 2026-10-24; QB added the same day)

Every team starts one QB, DEF and K. No one benches a DEF or K, and only 7 teams ever benched a QB, so the table above barely tests them. Instead each week's 10 starters are compared
with each other: **did the better-ranked starter score more?** Each starter appears in up to 9 pairs, so the real sample is the ~60
starters, not the pair count. Only rostered starters are in it (mostly well-ranked), not all 32 at each position.

| Position | Pairs | Better-ranked starter scored more |
|---|---|---|
| QB | 270 | 151 (56%) |
| DEF | 249 | 141 (57%) |
| K | 250 | 101 (40%) |

| Position | ECR tier | Starters | Avg points |
|---|---|---|---|
| QB | 1-5 | 27 | 22.4 |
| QB | 6-12 | 25 | 19.9 |
| QB | 13+ | 8 | 16.6 |
| DEF | 1-5 | 28 | 7.9 |
| DEF | 6-12 | 19 | 4.6 |
| DEF | 13+ | 12 | 7.3 |
| K | 1-5 | 26 | 8.0 |
| K | 6-12 | 20 | 10.9 |
| K | 13+ | 13 | 9.2 |

By ECR gap between the two starters (better-ranked scored more):

| Position | Gap 1-3 | 4-8 | 9-15 | 16+ |
|---|---|---|---|---|
| QB | 53/103 (51%) | 60/108 (56%) | 29/49 (59%) | 9/10 (90%) |
| DEF | 42/76 (55%) | 50/79 (63%) | 30/59 (51%) | 19/35 (54%) |
| K | 30/83 (36%) | 34/82 (41%) | 23/62 (37%) | 14/23 (61%) |

**What it says so far:**
1. **QB rankings sort tiers, but not close QBs.** Top-5 QBs averaged 22.4, 6-12 averaged 19.9, 13+ averaged 16.6: a clean gradient.
   But across teams the better-ranked QB won only 51% with a gap of 1-3, 56% at 4-8 and 59% at 9-15; only a 16+ gap was reliable (9 of
   10). Within teams it was 75% because benched QBs are usually far behind the starter. So the QB coin-flip window is likely much wider
   than the placeholder 3 (closer to ~8-15). Watch item; it matters for trades (a QB8 isn't much worse than a QB4 week to week) more than
   for our lineup (Allen has been ranked 1-5 every week, 27.5 a game).
2. **DEF rankings barely beat a coin flip (57%).** A top-5 defense averaged 7.9 points, but one ranked 13th or worse still averaged 7.3.
   Small sample (12 starters in the 13+ tier), but so far streaming defenses by ranking hasn't bought much league-wide.
3. **K rankings did worse than random (40%), and top-5 kickers scored the least.** Kicker scoring looks close to pure noise. Treat
   any kicker as interchangeable: don't spend waiver priority or roster thought on one.
4. **Our DEF:** we started the Vikings Wks 1-5 (ranked 1-20) and the Chiefs in Wk6 (ranked 1); 12.7 points per week, well above every
   tier's average. That's more likely good fortune than a better method, since the rankings themselves predicted little.

**Watch:** if DEF stays near 55% through ~Wk10, consider holding one solid defense instead of streaming, and test that in the waiver
log (`waiver-log.md`).

## Manager habits (Wks 1-16, refreshed 2026-12-29, final)

How often each manager started someone over a higher-ranked bench player (`--summary` prints this table each week). Each call
is the swap ECR would have made, with a bench player counted once a week. Net effect is on that team's score: + means going against
ECR gained them points.

| Team | Games | Calls against ECR | Paid off / cost | Net effect on their score |
|---|---|---|---|---|
| Smokin Base Brian | 15 | 22 | 8 / 14 | −41.4 |
| Russini's Source | 16 | 13 | 6 / 6 | −21.98 |
| THE Lil Unk Rayrays | 16 | 13 | 6 / 7 | −34.02 |
| J's Pancakes (us) | 16 | 13 | 2 / 11 | −75.4 |
| 4th Qtr Maria | 16 | 12 | 5 / 7 | −43.64 |
| Knights Who Say Ni | 16 | 10 | 1 / 7 | −40.8 |
| True & Living 12th Gospel | 15 | 8 | 3 / 5 | −19.28 |
| Man Coverage Brigid | 16 | 9 | 4 / 5 | −37.44 |
| Dusty Bottoms | 16 | 8 | 2 / 6 | −19.4 |
| Queen of the Damned | 16 | 5 | 3 / 2 | +21.4 |

**Wk16 changes:** Dusty 3 calls (−21.0: Tuten, Tucker and Wilson on BN behind Coleman, Jacobs and Moore), Brigid 2 (−17.3: Perine's 30.1 on BN, partly offset by Richardson over Lawrence), us 1 (−9.2: Burden over St. Brown, a rank-timing artifact).
Brian and Gospel had no game and are skipped, so their rows are unchanged from Wk15. Rayrays, Russini, Maria, Knights and Queen made none. Only Queen is still positive.

*Wks 1-15 version (2026-12-22):* Brian 22 / −41.4, Russini 13 / −22.0, Rayrays 13 / −34.0, Maria 12 / −43.6, us 12 / −66.2, Knights 10 / −40.8, Gospel 8 / −19.3, Brigid 7 / −20.1, Queen 5 / +21.4, Dusty 5 / +1.6.

**Wk15 changes:** Brian 3 calls (−28.8), Rayrays 2 (−26.5), Maria 2 (+0.2), us 1 (−13.6: Concepcion over Burden, a FLEX coin flip), Knights 1 (−0.5), Gospel 1 (−5: Smack over
Bass), Brigid 1 (−12.4), Queen 1 (−7.9), Dusty 1 (+5.0). Russini made none. **Season verdict: 9 of 10 managers lost points going against ECR; only Queen (+21.4) and Dusty (+1.6)
finished positive, on 5 calls each.** Nobody showed skill at it. Ours: 12 calls, 2 paid off (both Wk2-3), 10 cost (−66.2), the worst net in the league. **Since Wk5 we went against
ECR 6 times, every one inside a coin-flip window or on rank timing (Wk6, Wk9, Wk11, Wk12, Wk13, Wk15), and all 6 cost (−47.7 total).** If the favorite wins ~54% inside the
windows (league-wide), 0-6 happens about 2-3% of the time by chance. For the season-end review (see `week-15.md` lesson 2).

*Wks 1-14 version (2026-12-15):* Brian 19 / −12.6, Russini 13 / −22.0, Rayrays 11 / −7.5, us 11 / −52.6, Maria 10 / −43.8, Knights 9 / −40.3, Gospel 7 / −14.3,
Brigid 6 / −7.7, Queen 4 / +29.3, Dusty 4 / −3.4.

**Wk14 changes (final after MNF, 2026-12-15):** Brian 2 calls (−16.8: Jonathan Taylor, 21.5 on BN, behind Mason and Croskey-Merritt, counted once; Boston over Addison), Maria 1 (−6: Little
over Fairbairn at K; Little finished 9 on MNF), Brigid 1 (+5.9: Coker over G. Wilson), Knights 1 (0: Lions over Steelers, both 4). Us, Russini, Rayrays, Gospel, Queen and Dusty made none.
Brian's net turned negative (+4.2 → −12.6); still no sign anyone has skill at going against ECR.

*Wks 1-13 version (2026-12-08):* Brian 17 / +4.2, Russini 13 / −22.0, Rayrays 11 / −7.5, us 11 / −52.6, Maria 9 / −37.8, Knights 8 / −40.3, Gospel 7 / −14.3,
Brigid 5 / −13.6, Queen 4 / +29.3, Dusty 4 / −3.4.

**Wk13 changes:** us 1 call (−3.7: Gordon over Brown, a 1-spot coin flip), Knights 2 (−11.8: Rice over D. Smith, LaPorta over Hockenson), Gospel 1 (−13.5: Burrow over Love),
Maria 1 (−7.5: Jones over Barkley), Brigid 1 (−4.5: Perine over Singletary), Brian 1 (−1.7: Boston over Addison). Russini, Rayrays, Queen and Dusty made none. Every call this week lost points; still no sign anyone has skill
at going against ECR. Ours are all coin flips: 2 paid off, 9 cost, 8 straight weeks with none outside a window.

*Wks 1-12 version (2026-11-30):* Brian 16 / +5.9, Russini 13 / −22.0, Rayrays 11 / −7.5, us 10 / −48.9, Maria 8 / −30.3, Knights 6 / −28.5, Gospel 6 / −0.8,
Brigid 4 / −9.1, Queen 4 / +29.3, Dusty 4 / −3.4.

**Wk12 changes:** us 1 call (−12.7: Corum, see note 6 above), Brian 2 (net +7.9: Taylor over Rodriguez paid off), Russini 1 (−9.9), Knights 1 (−29.2:
DeVonta Smith's 37.5 on the bench), Maria 1 (+5.0), Brigid 1 (−2.1), Queen 1 (+14.0). Brian is now the only manager besides Queen with a positive net, and it's
small. Still no sign anyone has skill at going against ECR.

*Wks 1-11 version (2026-11-24):* Brian 14 / −2.0, Russini 12 / −12.1, Rayrays 11 / −7.5, us 9 / −36.2, Maria 7 / −35.3, Gospel 6 / −0.8, Knights 5 / +0.7,
Dusty 4 / −3.4, Brigid 3 / −7.0, Queen 3 / +15.3.

**Wk11 changes:** one call each for us (−6.4: Likely over Loveland), Brian (−6.4), Gospel (−2.4), Knights (−4.0), Dusty (+14.8) and Queen (+0.4).
Brian's lucky early gains are now gone (+4.4 → −2.0). Still no sign anyone has skill at going against ECR.

*Wks 1-10 version (2026-11-17):* Brian 13 / +4.4, Russini 12 / −12.1, Rayrays 11 / −7.5, us 8 / −29.8, Maria 7 / −35.3, Gospel 5 / +1.6, Knights 4 / +4.7,
Brigid 3 / −7.0, Dusty 3 / −18.2, Queen 2 / +14.9.

**Wk10 changes:** Brian (2 calls, −25.4) gave back most of his lucky gains, which fits "no one has skill at going against ECR." Maria (1, −13.3),
Russini (2, −7.3) and Brigid (1, −11.8) all lost points; Gospel (1, +1.6) and Knights (1, 0) roughly even. We and Rayrays made no calls.

*Wks 1-9 version (2026-11-10):* Rayrays 11 / −7.5, Brian 11 / +29.8, Russini 10 / −4.8, us 8 / −29.8, Maria 6 / −22.0, Gospel 4 / +0.0, Knights 3 / +4.7,
Dusty 3 / −18.2, Brigid 2 / +4.8, Queen 2 / +14.9.

**Wk9 changes:** our one call (Kamara over Corum, a 1-spot coin flip) cost 5.4. Brian (3 calls, +14.0) and Rayrays (2 calls, +9.1) gained;
Maria (1, +0.3) and Gospel (1, −0.7) barely moved. Still no evidence anyone has skill at going against ECR; Brian's +29.8 is the outlier to watch.
Dusty made no calls against ECR: Jacobs (Q, 0.5) was ranked above their bench, so his start counts as following ECR.

*Replaced 2026-10-24:* the first version of this table summed every pair, so one bench player could count against several starters
(it gave us 10 calls instead of 7, and its numbers disagreed with this one for every manager).
