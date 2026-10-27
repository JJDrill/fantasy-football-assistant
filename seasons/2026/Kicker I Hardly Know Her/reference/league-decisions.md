# League-wide Start/Sit Grading

Every week all 10 managers make start/sit calls. Each one is a free test of our lineup rules: **did the player FantasyPros ranked
higher (the "ECR favorite") actually score more?** `node yahoo/grade-league-decisions.js <week>` grades a completed week, using
FantasyPros' final Sunday rankings (archived at `?week=N`) and Yahoo's final lineups and points. `post-game-check` runs it each week
and refreshes the table below (`--summary` prints it across all graded weeks). Raw pairs are in `scouting/data/week-NN-decisions.json`.

**How a "pair" works:** each starter in a team's final lineup is compared with every bench player who could have taken his slot and
had a rank. Out/Doubtful/IR players are skipped, and so are tied scores. "Excl. TDs" removes 6 points per rushing/receiving TD to
see who got the role, not the lucky score. "Coin-flip window": the ECR gap inside which our rules call it a toss-up (TE ~5, RB ~3,
FLEX ~10 from `season-lessons.md`; QB/WR/K/DEF windows are placeholders, since no rule has set them yet).

**Caveats:** pairs aren't independent (one starter is compared with several bench players), the windows hold small samples, and the
Sunday rankings can differ from what a manager saw when he set his lineup.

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

## Manager habits (Wks 1-7, refreshed 2026-10-26)

How often each manager started someone over a higher-ranked bench player (`--summary` prints this table each week). Each call
is the swap ECR would have made, with a bench player counted once a week. Net effect is on that team's score: + means going against
ECR gained them points.

| Team | Games | Calls against ECR | Paid off / cost | Net effect on their score |
|---|---|---|---|---|
| Russini's Source | 7 | 8 | 5 / 2 | +7.5 |
| THE Lil Unk Rayrays | 7 | 7 | 4 / 3 | −3.0 |
| J's Pancakes (us) | 7 | 7 | 2 / 5 | −24.4 |
| 4th Qtr Maria | 7 | 5 | 2 / 3 | −22.3 |
| Smokin Base Brian | 7 | 5 | 3 / 2 | +8.8 |
| Dusty Bottoms | 7 | 3 | 0 / 3 | −18.2 |
| True & Living 12th Gospel | 7 | 3 | 2 / 1 | +0.7 |
| Man Coverage Brigid | 7 | 2 | 2 / 0 | +4.8 |
| Queen of the Damned | 7 | 2 | 1 / 1 | +14.9 |
| Knights Who Say Ni | 7 | 1 | 1 / 0 | +7.2 |

**Wk7 changes:** we made no calls against ECR (still 7, all from Wks 1-6). Rayrays's Wk7 calls cost them 17.7 (mostly benching Caleb's 22.12 for
Bryce Young's 7.42). Brigid and the Knights broke their zeros, with one or two calls each, and both paid off. Still no evidence anyone has
skill at going against ECR.

*Replaced 2026-10-24:* the first version of this table summed every pair, so one bench player could count against several starters
(it gave us 10 calls instead of 7, and its numbers disagreed with this one for every manager).
