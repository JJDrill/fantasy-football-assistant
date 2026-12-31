# Source Accuracy Tracker

Tests which signal actually picks the right player on **close start/sit calls**. Started Week 5
(2026-10-05) after the Weeks 1-4 audit (`season-lessons.md`) showed matchup grades at 33%.

`lineup-advice` logs each close call (starter vs. best bench alternative at a slot, or any call
where the signals disagree) with what each source recommended. `post-game-check` fills in the
points and scores each source: **✓** if it favored the player who scored more, **✗** if not,
**—** if it had no opinion or wasn't gathered.

**Scored two ways (added 2026-10-20).** Raw points, plus points **excluding TDs** (subtract 6 per
rushing/receiving TD, from Sleeper `rush_td`/`rec_td`). TDs are the noisiest part of a score. The
ex-TD score tests whether a source picked the player who got the **role and production**, so one
lucky TD doesn't read as a signal. When the two scores disagree, the call was decided by a TD:
treat it as chance and weigh the ex-TD record more heavily.

Sources:
- **Usage**: last 2-3 weeks of snaps, carries and targets (Sleeper)
- **ECR**: FantasyPros half-PPR weekly consensus rank (`yahoo/fantasypros-ecr.js`)
- **Props**: player prop lines (yards/receptions/anytime TD)
- **Matchup**: defense-vs-position grade. **Retired 2026-10-11** (7/21 hit rate); recorded as — from Wk5 on
- **Final call**: what we actually started

## Close calls

| Wk | Slot | Option A | Option B | Usage | ECR | Props | Matchup | Final call | A pts | B pts | Usage | ECR | Props | Matchup | Call | A ex-TD | B ex-TD | Usage ex-TD | ECR ex-TD | Call ex-TD |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5 | RB2 | Montgomery | Marks | Marks (slight: more pts on targets; Montgomery more carries) | Montgomery (RB25 vs. RB32) | — (not posted Tue) | — (not gathered) | Montgomery | 1.1 | 10.5 | ✓ | ✗ | — | — | ✗ | 1.1 | 10.5 | ✓ | ✗ | ✗ |
| 5 | TE | Likely | Sadiq | Likely (tgt 10/5/12 vs. 3/8/4) | Likely (TE8 vs. TE16) | — | — | Likely | 26.9 | -0.7 | ✓ | ✓ | — | — | ✓ | 14.9 | -0.7 | ✓ | ✓ | ✓ |
| 5 | Flex | Burden | Marks | Burden (tgt 7/11/6) | Burden (WR20 vs. RB32) | — | — | Burden | 6.9 | 10.5 | ✗ | ✗ | — | — | ✗ | 6.9 | 10.5 | ✗ | ✗ | ✗ |
| 6 | RB1 | Kamara (Q back, tier High) | K. Miller | Miller (carries 9/7/3 vs. 4/6/10) | Kamara (RB29 vs. RB31, Sun) | — | — | Miller (health-tier tiebreak) | 13.9 | 8.0 | ✗ | ✓ | — | — | ✗ | 7.9 | 8.0 | ✓ | ✗ | ✓ |
| 6 | RB2 | Corum | K. Mitchell | Mitchell (34-38% snaps, carries 8/10/6 vs. Corum 15-29%, 6/5/5) | Corum (RB30 vs. RB32) | — | — | Corum | 13.0 | 0.4 | ✗ | ✓ | — | — | ✓ | 7.0 | 0.4 | ✗ | ✓ | ✓ |
| 6 | WR2 | Tucker | Wan'Dale Robinson | Robinson (targets 11/5/7 vs. 4/8/5) | Tucker (WR31 vs. WR33) | — | — | Tucker | 24.2 | 3.7 | ✗ | ✓ | — | — | ✓ | 12.2 | 3.7 | ✗ | ✓ | ✓ |
| 7 | Flex | Corum | Burden | Burden (targets 11/6/6/8, 39-77% snaps vs. Corum 15-29%, carries 5-9) | Burden (FLEX 42 vs. 50 on 10/20; 45 vs. 57 on 10/21) | — | — | Burden (10/21: gap widened to 12 flex spots, outside the coin-flip window, so ECR decides; clean final injury report) | 16.6 | 21.7 | ✓ | ✓ | — | — | ✓ | 10.6 | 15.7 | ✓ | ✓ | ✓ |
| 7 | RB2 | Gordon | Corum | Gordon (56-84% snaps, 9-18 carries vs. 15-29%, 5-9) | Gordon (RB21 vs. RB24, 10/22) | — | — | Gordon (RB coin flip, usage tiebreak) | 16.8 | 16.6 | ✓ | ✓ | — | — | ✓ | 10.8 | 10.6 | ✓ | ✓ | ✓ |
| 7 | QB | Rodgers (FA add) | Mahomes | — | Rodgers (QB12 vs. QB15, 10/25; PIT 23.5 vs. KC 20.0) | — | — | Rodgers (Sat-night swap) | 13.08 | 7.0 | — | ✓ | — | — | ✓ | 13.08 | 7.0 | — | ✓ | ✓ |
| 7 | TE | Likely | Pitts | Likely (targets 13/11 vs. 6/7) | Likely (TE5 vs. TE11; gap 6, just outside the window) | — | — | Likely | 2.2 | 10.7 | ✗ | ✗ | — | — | ✗ | 2.2 | 4.7 | ✗ | ✗ | ✗ |
| 8 | RB2 | Gordon | Corum | Gordon (83% snaps / 25 carries in Wk7 vs. 44% / 17) | Gordon (RB19 vs. RB23 Wed; RB20 vs. RB27 Sun) | — | — | Gordon (outside the RB window by Sun; usage agreed) | 6.9 | 13.3 | ✗ | ✗ | — | — | ✗ | 6.9 | 7.3 | ✗ | ✗ | ✗ |
| 8 | Flex | Burden | Corum | — (mixed: Burden 39-61% snaps, 4-8 tgt; Corum 28-44%, 9-17 carries) | Burden (FLEX41 vs. 50 Wed, inside the window; 42 vs. 53 Sun) | — | — | Burden (ECR; suggestion 7's RB lean not applied) | 15.1 | 13.3 | — | ✓ | — | — | ✓ | 9.1 | 7.3 | — | ✓ | ✓ |
| 9 | RB2 | Gordon | Corum | Gordon (82% snaps, 19 carries Wk8 vs. 31%, 11) | Gordon (RB22 vs. RB25 Tue; RB17 vs. RB26 Sun, outside the window) | — | — | Gordon | 6.9 | 11.8 | ✗ | ✗ | — | — | ✗ | 6.9 | 5.8 | ✓ | ✓ | ✓ |
| 9 | Flex | Kamara | Corum | Kamara (role change: Miller released Sat, Etienne IR; Corum a 31-44% backup) | Corum (RB26 vs. RB29; FLEX59 vs. 65) | — | — | Kamara (RB coin flip, role-change tiebreak) | 6.4 | 11.8 | ✗ | ✓ | — | — | ✗ | 6.4 | 5.8 | ✓ | ✗ | ✓ |
| 9 | Flex | Kamara | Concepcion | Concepcion (79-83% snaps, 10/4 tgt Wks 7-8 vs. Kamara 26-56%) | Kamara (FLEX65 vs. 67) | — | — | Kamara (not compared directly; suggestion 7's RB lean) | 6.4 | 16.8 | ✓ | ✗ | — | — | ✗ | 6.4 | 10.8 | ✓ | ✗ | ✗ |
| 9 | TE | Likely | Pitts | Likely (tgt 11/4 Wks 6-7 vs. Pitts 7/5/5) | Likely (TE6 vs. TE12-13; gap 6-7, outside the window) | — | — | Likely | 13.8 | 3.8 | ✓ | ✓ | — | — | ✓ | 7.8 | 3.8 | ✓ | ✓ | ✓ |
| 10 | WR2 | St. Brown (Q rib, High) | Concepcion | St. Brown (10 tgt Wk9 vs. 6; snap share favored Concepcion 93% vs. 75%) | St. Brown (WR4 vs. WR24) | St. Brown (rec yds 77.5-81.5 vs. ~48.5) | — | St. Brown | 23.8 | 10.2 | ✓ | ✓ | ✓ | — | ✓ | 11.8 | 4.2 | ✓ | ✓ | ✓ |
| 10 | WR2 | Pickens (Q hamstring, Medium) | Concepcion | Concepcion (79-93% snaps Wks 7-9; Pickens 57-60% then inactive) | Pickens (WR18 vs. WR23-24) | — | — | Pickens | 38.0 | 10.2 | ✗ | ✓ | — | — | ✓ | 20.0 | 4.2 | ✗ | ✓ | ✓ |
| 10 | Flex | Corum | Judkins (nearest, FLEX49) | — (even: Corum 31-36% / 11 carries, Judkins 34-39% / 11-15) | Corum (FLEX38 vs. 49; Kamara 75) | — | — | Corum | 19.4 | 14.6 | — | ✓ | — | — | ✓ | 13.4 | 8.6 | — | ✓ | ✓ |
| 11 | TE | Likely | Loveland (claimed 11/18) | Likely (11/6 tgt Wks 9-10 vs. Loveland 6/9 Wks 8-9) | Likely (TE3 vs. TE4, 11/20; first test of the top-3 TE rule) | — | — | Likely (top-3 rule; lock-day re-pull skipped: 11/22 ECR had Loveland TE1, Likely TE3) | 4.0 | 10.4 | ✗ | ✗ | — | — | ✗ | 4.0 | 4.4 | ✗ | ✗ | ✗ |
| 12 | RB2 | Gordon | Corum | Gordon (71-72% snaps, 11-20 carries vs. Corum 36-51%, 11-17; Corum's role rising) | Corum (RB21 vs. RB22, 11/25; Vegas LAR ~23 vs. MIA ~18.5) | — | — | Gordon (RB coin flip, usage tiebreak) | 14.8 | 27.5 | ✗ | ✓ | — | — | ✗ | 14.8 | 21.5 | ✗ | ✓ | ✗ |
| 12 | TE | Likely | Loveland | — (even: 3 targets each in Wk11; Likely 11 in Wk10) | Likely (TE3 vs. TE4, 11/25); **lock-day 11/26: Loveland TE3 vs. Likely TE4 (Q)** | — | — | **Loveland** (Thu re-pull flipped it; owner swapped before the 10am lock) | 3.5 | -1.0 | — | ✗ (11/26; 11/25 ✓) | — | — | ✗ | 3.5 | -1.0 | — | ✗ | ✗ |
| 12 | QB | Allen | Mahomes | — | Allen (QB2 vs. QB8; inside ~8 → implied BUF ~25 vs. KC ~22.5) | — | — | Allen (tests the implied-total tiebreak, Wk11 lesson 3) | 5.54 | 7.16 | — | ✗ | — | — | ✗ | 5.54 | 7.16 | — | ✗ | ✗ |
| 13 | RB2 | Gordon | Chase Brown | Gordon (71 → 72 → 84% snaps, 16 carries + 7 tgt Wk12 vs. Brown 73 → 59 → 59%) | Brown (RB21 vs. RB22, 12/06 30 experts; flipped back and forth all week). **Vegas: Brown** (CIN ~24.5 vs. MIA ~10.5) | — | — | Gordon (RB coin flip, usage tiebreak; logged as the usage-vs.-Vegas test case) | 4.6 | 8.3 | ✗ | ✓ | — | — | ✗ | 4.6 | 8.3 | ✗ | ✓ | ✗ |
| 13 | Flex | Burden | Chase Brown | — (not compared: Burden 80% snaps / 7 tgt Wk12; Brown 59%) | Burden (FLEX37 vs. 39, 12/06) | — | — | Burden (ECR favorite in a coin flip, same kickoff; Chicago rain/wind flagged, not acted on) | 6.0 | 8.3 | — | ✗ | — | — | ✗ | 6.0 | 8.3 | — | ✗ | ✗ |
| 14 | Flex | Marks (FA add 12/12) | Concepcion | — (not comparable: Marks new lead role, 44-53% snaps / 7-10 carries Wks 12-13; Concepcion 84-88% snaps, 3-8 tgt) | Marks (FLEX48 vs. 56 Thu, inside ~10; FLEX41 vs. 62 Sat, FLEX40 vs. 64 lock day, outside). **Vegas: Marks** (HOU ~24.0 vs. CLE ~20.5) | — | — | Marks (ECR; health tiebreak too: Concepcion Medium, limited Wed/Thu) | 7.0 | 12.4 | — | ✗ | — | — | ✗ | 7.0 | 12.4 | — | ✗ | ✗ |
| 15 | Flex | Concepcion | Burden | Even (Burden 77% / 5 tgt Wk14; Concepcion 67% / 10 tgt, hamstring) | Burden by 1 (FLEX52 vs. 53, inside ~10; 12/16). Vegas: Burden (CHI ~26.25 vs. CLE ~18.6) | — | — | Concepcion (later kickoff, Rule 1 Flex; check #1, held Sat: no hamstring entry, no tag; Burden FLEX47 vs. 53 at lock, still inside) | 4.6 | 18.2 | — | ✓ | — | — | ✗ | 4.6 | 12.2 | — | ✓ | ✗ |
| 16 | RB2 | Chase Brown | Marks | Chase Brown (71% snaps / 13 carries Wk15 vs. Marks 57% / 4, splitting with Jordan) | Marks (RB35 vs. RB39, 12/24; inside ~8). **Vegas: Brown** (CIN ~30.5 vs. HOU ~22) | — (Marks ~36.5-40.5 rush yds; Brown not found) | — | Marks (stayed in at the lock; check #3 recommended Brown) | inactive | 8.9 | — | — | — | — | — | inactive | 8.9 | — | — | — |

## Running record

| Source | Correct | Wrong | Hit rate | Ex-TD correct | Ex-TD wrong | Ex-TD hit rate |
|---|---|---|---|---|---|---|
| Usage | 7 | 12 | 37% | 10 | 9 | 53% |
| ECR | 16 | 11 | 59% | 15 | 12 | 56% |
| Props | 1 | 0 | 100% | 1 | 0 | 100% |
| Matchup | 0 | 0 | — | — | — | — |
| Final call | 11 | 16 | 41% | 14 | 13 | 52% |

*Through Wk16 (27 scored calls; the Wk16 call is unscored), updated 2026-12-29 (final).*

Through Wk6 (6 calls), **with TDs removed, usage and ECR are dead even at 3-3.** The whole difference from the raw record is one
call: Kamara's receiving TD in Wk6, which flips it from usage to ECR. Too few calls to separate them yet; ECR-first stays the rule.

Through Wk7 (10 calls): ECR 7-3 (6-4 ex-TD), usage 4-5 (5-4 ex-TD; it had no opinion on the QB call). In all four Wk7 calls usage and ECR
agreed, so they don't separate the sources. The one miss (Likely vs. Pitts) was outside the TE window, and both sources had Likely.

Through Wk8 (12 calls): ECR 8-4 (7-5 ex-TD), usage 4-6 (5-5 ex-TD), final call 7-5 (8-4 ex-TD). **Wk8 scored (2026-11-03, `post-game-check`):**
RB2 Gordon vs. Corum was a **right call, bad luck**: Gordon kept the role (82% snaps, 19 carries) and Corum's TD decided it (6.9 vs. 7.3 ex-TD, a
coin flip by production). Flex Burden vs. Corum: **right call, paid off** both ways. Usage and ECR still haven't disagreed on a call since Wk6, so the
record can't separate them yet. No rule change.

Through Wk9 (16 calls): ECR 10-6 (9-7 ex-TD), usage 6-8 (9-5 ex-TD), final call 8-8 (11-5 ex-TD). **Wk9 scored (2026-11-10, `post-game-check`):**
**Corum's rushing TD decided both Corum calls.** Ex-TD, Gordon (6.9) and Kamara (6.4) both beat Corum (5.8), so both are **right call, bad luck**. Usage and ECR
disagreed twice: Kamara vs. Corum (a TD flip; usage right ex-TD) and Kamara vs. Concepcion (usage right both ways, by 10.4 / 4.4). **Ex-TD, usage now leads
ECR for the first time, 9-5 vs. 9-7**, all of it from coin-flip calls where usage is the tiebreak anyway. 16 calls; watch, no rule change.

Through Wk10 (19 calls): ECR 13-6 (12-7 ex-TD), usage 7-9 (10-6 ex-TD), props 1-0, final call 11-8 (14-5 ex-TD). **Wk10 scored (2026-11-17,
`post-game-check`):** all three calls **right call, paid off**, both ways. The one usage-vs-ECR disagreement (Pickens vs. Concepcion) went to ECR by 27.8
(15.8 ex-TD): usage can't see a player returning from injury (all-seasons rule 3 already says so). The first props call (St. Brown) agreed with ECR. No rule change.


Through Wk11 (20 calls): ECR 13-7 (12-8 ex-TD), usage 7-10 (10-7 ex-TD), props 1-0, final call 11-9 (14-6 ex-TD). **Wk11 scored (2026-11-24,
`post-game-check`):** TE Likely vs. Loveland went against every source both ways (4.0 vs. 10.4; 4.0 vs. 4.4 ex-TD, so production was a near-tie and Loveland's
TD set the size). On the 11/20 ECR the call followed the new top-3 rule, but the **lock-day ECR (11/22) had Loveland TE1**, and we never re-pulled it:
graded **wrong call, cost us** for the skipped re-pull (process slip, Wk7/Wk8/Wk11), not for the rule. Not logged as a close call but worth noting: QB Allen
(QB2) over Mahomes (QB4), a coin flip broken on implied total, lost by 10.8 (the tiebreak is 0-3 for us, Wks 9-11). No rule change from the sources themselves.

Through Wk12 (23 calls): ECR 14-9 (13-10 ex-TD), usage 7-11 (10-8 ex-TD), props 1-0, final call 11-12 (14-9 ex-TD). **Wk12 scored (2026-11-30,
`post-game-check`):** all three close calls lost, and none was a TD decision (the verdicts match both ways). **RB2 Gordon vs. Corum:** a 1-spot ECR gap broken on
usage (Gordon's 71-72% snap level) over Corum's rising role; Corum got 32 carries on 74% of snaps (27.5, 21.5 ex-TD). ECR and Vegas were right, usage wrong:
graded **right call, bad luck** (coin flip, rules' tiebreak). Note that the tiebreak read the *level* of usage, while Rule 1 says usage is mainly there to catch
*role changes*, and Corum's was the role change (36% → 51% → 74%). One data point; watch. **TE:** the lock-day re-pull worked as designed (Loveland TE3 over
Likely TE4, Q) and Loveland was carted off on his 2nd series (9% snaps, −1.0): in-game injury, **right call, bad luck**. **QB:** Allen QB3 over Mahomes QB9
on implied total (BUF ~25 vs. KC ~22.5), 5.54 vs. 7.16: the tiebreak is now **0-4** for us (Wk9-12), but this week's gap was 1.6 and both QBs flopped. Revisit
at the Wk13 post-game as planned.

Through Wk13 (25 calls): ECR 15-10 (14-11 ex-TD), usage 7-12 (10-9 ex-TD), props 1-0, final call 11-14 (14-11 ex-TD). **Wk13 scored (2026-12-08,
`post-game-check`):** both close calls lost, by small amounts, with no TDs involved (same verdict both ways). **RB2 Gordon vs. Brown (usage vs. Vegas):** 4.6 vs. 8.3.
Gordon re-hurt his ankle in the 1st quarter, came back, and played only 34% of snaps (7 carries); Brown played 64% (4 carries, 5 targets). ECR (by one spot) and Vegas
were right, usage wrong: **right call, bad luck** (1-spot coin flip, rules' tiebreak; partly an in-game injury). **Usage vs. Vegas in RB coin flips, when they disagreed: Vegas
2-0** (Wk12 Corum, implied gap ~4.5; Wk13 Brown, gap ~14), usage 0-2. n=2; watch (see `week-13.md` lesson 2). Neither RB was the best option: Judkins (bench, RB28) scored
9.4. **FLEX Burden vs. Brown:** 6.0 vs. 8.3, a 2-spot coin flip that followed the ECR favorite; Burden's snaps fell to 52% in Chicago's rain and wind. **Right call, bad luck.**
No QB call this week (Allen QB1 vs. Mahomes QB10-11, outside the window; Allen +7.48), so the implied-total tiebreak stays 0-4.

Through Wk14 (26 calls): ECR 15-11 (14-12 ex-TD), usage 7-12 (10-9 ex-TD), props 1-0, final call 11-15 (14-12 ex-TD). **Wk14 scored (2026-12-14,
`post-game-check`, provisional only in that MNF was live; no player here in it):** one close call. **FLEX Marks vs. Concepcion:** a coin flip on Thursday's ranks (8 FLEX
spots) that widened to 21-24 spots by Saturday and lock day, so ECR decided it; Vegas (HOU ~24.0 vs. CLE ~20.5) and the health tier (Concepcion Medium) agreed. Marks got 13
carries for 40 on 50% of snaps (7.0); Concepcion, limited all week, played 67% of snaps (down from 86%) and caught 9 of 10 for 79 (12.4). No TDs either side. **Right call,
bad luck** (−5.4, outside the window at lock). **Usage vs. Vegas in RB coin flips: no test case in Wk14** (Judkins vs. Gordon: both agreed on Judkins, then neither played;
Marks and Brown both started). Record stays Vegas 2-0. For the record, the lower-implied-total RB (Brown, CIN ~22.5, 19.0) beat Marks (HOU ~24.0, 7.0), but that wasn't a
start/sit call.

Through Wk15 (27 calls): ECR 16-11 (15-12 ex-TD), usage 7-12 (10-9 ex-TD), props 1-0, final call 11-16 (14-13 ex-TD). **Wk15 scored (2026-12-22,
`post-game-check`, final):** one close call. **FLEX Concepcion vs. Burden:** a coin flip all week (FLEX 52 vs. 53 Tue, 52 vs. 50 Wed, 53 vs. 48 Thu, 53 vs. 47 Sat and on the
lock-day ranks the grader uses), broken by Rule 1's later-kickoff tiebreak. ECR leaned Burden by 1-6 spots and **Vegas leaned Burden by ~7.7 implied points** (CHI ~26.25 vs.
CLE ~18.6); usage was even. Burden caught 6 of 8 for 92 and a TD on 63% snaps (18.2, 12.2 ex-TD); Concepcion 2 of 3 for 36 on 75% (4.6). Same verdict both ways, so not a
TD decision. **Right call, bad luck** (−13.6; inside the window, written tiebreak). Note for the season-end review: this is the third coin flip this season where the
implied totals pointed the other way from the tiebreak we used, and Vegas won all three (Wk12 Corum, gap ~4.5, and Wk13 Brown, ~14, at RB; Wk15 Burden at FLEX, ~7.7). The RB watch's
candidate wording covers only RBs. **Usage vs. Vegas in RB coin flips: no Wk15 case** (Corum RB5 and Brown RB13 started; Marks RB33-35, Judkins out). RB record stays Vegas 2-0.

Through Wk16 (still 27 scored calls; records unchanged). **Wk16 (2026-12-29, `post-game-check`, final):** the one logged call, **RB2 Marks vs. Chase Brown**, is **unscored**: Brown was inactive Saturday, so it tests his status, not the
sources. Usage and Vegas (CIN ~30.5 vs. HOU ~22) said Brown, ECR said Marks by 4 spots; Marks scored 8.9 and the fallback, Judkins, 4.5. **RB usage-vs.-Vegas record stays Vegas 2-0** (here they agreed). Not a logged call, but on the
record: Concepcion (4.0) stayed at FLEX over free agent Gordon (14.3), FLEX66 vs. 43 on lock day, outside the window; ECR was right (the add was missed, not declined; see `week-16.md` lesson 1).

## Notes

- **Wk17 RB2 test case (check #2, 2026-12-31), not scored yet:** ECR narrowly has Ollie Gordon II (RB20) over Chase Brown (RB23); Vegas (CIN 31 vs. MIA 13.5)
  and projections (Sleeper 12.1 vs. 9.5) have Chase Brown. Usage is even. Pick: Chase Brown. Compare their points in the post-game.

- **Wk15 usage-vs.-Vegas RB watch (check #1, 2026-12-15):** no RB coin flip. Corum RB7 (LAR ~28) and Brown RB16 (CIN ~28.75) start; Marks RB35 (HOU ~21.25) and Judkins RB43 (Q, CLE ~18.6) are outside ~8. Running record stays Vegas 2-0 for the season-end review unless the Saturday/Sunday re-pull creates a close call.

- Week 5 pre-check (2026-10-05, Monday night ECR): the first usage-vs-consensus disagreement is
  already there. Usage says Gordon over Montgomery (22-12 snaps over Wright, 9-100 in Wk4;
  Montgomery 6/11/10 carries). ECR has Montgomery RB24 (at TEN), Gordon RB30 (vs. CIN), Marks RB32.
  At TE they agree: Likely TE7, Sadiq TE17, Pitts TE22.
- Byes in Wk5: KC and CAR (Mahomes, McMillan).
- **Week 5 scored (2026-10-13, `post-game-check`).** Points are Sleeper half-PPR. Marks scored
  10.5 for us only on paper: we dropped him Sunday morning for Keaton Mitchell (4.4).
  - **RB2:** the miss is mostly random. Montgomery left in the 2nd quarter with a groin injury
    (5 carries, 14% of snaps), and Marks took over (85% of snaps).
  - **Flex:** the only real signal miss. Burden (6/7/11/6/6 targets) had a quiet game with Bagent at QB.
  - Three calls is far too small a sample to change the ECR-first rule.
- **Week 6 scored (2026-10-20, `post-game-check`, revised the same day).** Points are Sleeper half-PPR, matching Yahoo.
  - **RB1 (Kamara vs. Miller): right call, bad luck.** A 2-spot ECR gap is a coin flip. The tiebreaks (Wk5 role shift, Kamara
    Q/limited all week) both pointed to Miller. **Usage called the role correctly**: Miller got 20 carries on 44% of snaps, Kamara 7
    carries on 26%. Kamara's whole edge was **one 6-pt receiving TD**. Without TDs it's Kamara 7.9, Miller 8.0. The ✗ for usage
    and the call is outcome noise, not a signal.
  - **RB2 (Corum vs. Mitchell): right call, paid off.** Without TDs Corum still wins, 7.0 to 0.4 (Mitchell fell to 25% of snaps).
  - **WR2 (Tucker vs. Robinson): right call, paid off (size partly luck).** Without TDs Tucker still wins, 12.2 to 3.7. His 2 TDs were the bonus.
  - Running record after 6 calls: ECR 4-2, usage 2-4, but with TDs stripped out Wk6 goes usage 1-2 / ECR 2-1. **No rule change
    from this week.** Six outcome-scored calls is too small a sample to change anything, and TDs drive most of the swing.
