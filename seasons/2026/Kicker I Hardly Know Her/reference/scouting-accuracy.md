# Scouting Accuracy Tracker

Tests which kinds of reads about **other teams** hold up. Started Week 7 (2026-10-23). It works like `source-accuracy.md`, but for the
`team-scout` reports in `scouting/week-NN.md`.

`team-scout` logs every "Post-game grading" item as a row here, with the result left blank. `post-game-check` fills in **Actual** and **Result**:
**hit**, **miss**, or **push** (too close to call, or the premise didn't happen, e.g. the player didn't play). After a few weeks, the
hit rate by **Type** shows which reads to trust and which are noise.

**Types** (keep to these so the rows can be compared):
- **score**: a team's forecast total (hit = within 15 points)
- **winner**: who wins a matchup
- **lineup**: a start/sit call another team made, scored against our pick (ECR-first)
- **weakness** / **strength**: a positional read (e.g. "TE under 10")
- **injury**: whether a Q/returning player plays, or how big his role is
- **trend**: a role or usage change carrying forward (e.g. "8+ targets again")
- **manager**: a read on manager behavior (inactive, set-and-forget, sloppy lineups)
- **luck**: whether a team's record is running ahead of or behind its scoring

Week 7 is partial: reports were written after TNF, so no prediction is logged whose outcome was already known. Week 8 is the first clean week.

## Hit rate by type

| Type | Hits | Misses | Pushes | Rate |
|---|---|---|---|---|
| lineup | 5 | 2 | 1 | 71% |
| score | 10 | 7 | 0 | 59% |
| luck | 2 | 1 | 0 | 67% |
| injury | 4 | 3 | 0 | 57% |
| weakness | 8 | 9 | 3 | 47% |
| winner | 6 | 7 | 0 | 46% |
| manager | 9 | 5 | 0 | 64% |
| strength | 4 | 5 | 0 | 44% |
| trend | 1 | 2 | 0 | 33% |
| **All (through Wk16)** | **49** | **41** | **4** | **54%** |

Wk8 alone: 5 hits, 3 misses, 1 push (63%). Biggest miss: "Chase under 15" (25.6). His low average was a slow start, not a trend: don't
score a WR3 as a weakness off a season average.
Wk9 alone: 4 hits, 2 misses (67%). Every Dusty read hit; both Rayrays reads missed. Biggest miss: "Rayrays starts Young over Caleb again": they
switched back to Caleb, and with him scored 116.76. A manager habit can break in one week; weight a lineup-habit read less when the gap is that wide (QB8 vs. QB20).
Wk10 alone: 2 hits, 3 misses, 1 push (40%). Biggest miss: "Brigid starts a bye-week K or DEF": even a set-and-forget manager fixes a glaring
bye at K/DEF before Sunday. Don't score "leaves a bye in" as likely unless the manager has actually done it before. Rayrays' score (82.78) missed low
because their QB change backfired and both RBs were held under 16.
Wk11 alone: 3 hits, 3 misses (50%). Biggest miss: "we win" (forecast ~112 vs. ~98): season-average forecasts can't see a week where seven of our
starters finish below average at once. Brian fixed his bye/IR holes for the first time (but left his DEF slot empty), so even the least active manager
fixes glaring zeros late in the season: same lesson as Brigid's Wk10 K/DEF fix.
Wk12 alone: 1 hit, 3 misses (25%). Biggest miss: "we win" (forecast 119.2 vs. 74.5): we scored 62.14 with zero TDs while Brian's starters scored five
(Taylor 31.4 after 4.7 and 11.3). Two weeks running, season-average forecasts missed a collapse on our side; **winner** reads are now 3 of 9, so treat the
forecast margin as a favorite's edge, not a lock. Brian left his DEF slot empty for a 2nd straight week, the first repeat of a "glaring zero" this season.
Wk13 alone: 6 hits, 1 miss (86%), the best week yet. Biggest miss: "Knights score 120+" (83.28, their season low; previous low 111.7): they started Darnold (QB7) over
Prescott (QB8) and Higgins scored 0. A team's season average (136) says little about one week; the score band (±15) is the right width, the 120+ floor wasn't.
Wk14 alone (final, re-graded 2026-12-15): 3 hits, 4 misses (43%); "Gospel under 110" flipped to a miss by 0.18 on Meyers' MNF game. Biggest miss: "Darnold under 16" (29.36: five TD passes against the Giants). A QB18's season average can't see a TD burst; luck more
than a bad read, but **weakness** reads are now 7-9, the weakest type with 16+ graded. "Knights win" missed for the 2nd time against a scored favorite (our Wk11-12 misses went the
other way): winner reads 4-7, so keep treating the forecast margin as a lean.
Wk15 alone (final, 2026-12-22): 2 hits, 2 misses, 1 push (50%). Hits: Gospel under 115 (87.68), we win. Misses: "Gospel starts Meyers" (they streamed Samuel instead and
benched Meyers, who then caught 0 of 5: the manager read was wrong and it cost them nothing) and "Cook + Watson + McBride 45+" (36.2: no TD among the three). Push: the Eagles
DEF read (they dropped it; Eagles scored 3). **Biggest miss: "Gospel starts Meyers"**: a "what we'd tell them" fix isn't a prediction of what they'll do; this manager answers a
weak spot with a waiver add (Harvey, Samuel, Jets all added Wed), not a bench promotion. Season: 45-40-4 (53%). Final regular-season week of scouting.
Wk16 alone (final, 2026-12-29): 4 hits, 1 miss (80%), one team scouted. Biggest miss: "Caleb Williams + McMillan 35+" (24.1): Caleb threw for 120 yards in a game with 25-29 mph gusts forecast; the read was
written Wednesday, before the forecast. "Under 115" hit, but the 110.6 forecast was 26 too high because Bijan and London sat. Season: 49-41-4 (54%).
Rate = hits / (hits + misses). Wk7 is partial (written after TNF). One week is far too small to trust any type yet.

## Predictions

| Wk | Team | Type | Prediction | Actual | Result |
|---|---|---|---|---|---|
| 7 | J's Pancakes vs. Maria | score | Us ~127 (script 126.4), Maria ~117 (script 113.7) | Us 105.98, Maria 114.12 (Maria within 15, us off by 21) | miss |
| 7 | J's Pancakes vs. Maria | winner | We win | L 105.98-114.12 | miss |
| 7 | 4th Qtr Maria | weakness | Fannin scores fewer than Likely | Fannin 10.1, Likely 2.2 | miss |
| 7 | 4th Qtr Maria | weakness | Jameson Williams under 10 | 23.6 | miss |
| 7 | 4th Qtr Maria | injury | Henry's output tracks Lamar's status (under 10 if Huntley starts) | Huntley started (Lamar O); Henry 5.4 on 17 carries | hit |
| 7 | 4th Qtr Maria | injury | Puka plays; note whether Maria handled his status right | Played (85% snaps), 17.8; Maria started him correctly | hit |
| 7 | 4th Qtr Maria | strength | LAR-LV or HOU-NYG is a shootout that spikes her score | No spike: Kyren 17.1, Puka 17.8, Stroud 16.52, Marks 8.6; Maria 114 vs. ~117 forecast | miss |
| 7 | 4th Qtr Maria | lineup | Stroud vs. Stafford (near coin flip; whoever scores more) | Stafford 18.5 > Stroud 16.52 (we'd have told her Stafford) | hit |
| 7 | True & Living 12th Gospel | luck | Scores near the league median (luck read: record < scoring) | 105.16 vs. median 105.57 | hit |
| 7 | True & Living 12th Gospel | lineup | Downs (started) vs. Keenan Allen (bench) | Downs 2.8, Allen 4.6 (we said start Allen) | hit |
| 7 | True & Living 12th Gospel | trend | Bernard gets 8+ targets again | 5 targets | miss |
| 7 | True & Living 12th Gospel | injury | Judkins gets a full workload (14+ carries) back from his ankle | 17 carries, 22.9 | hit |
| 7 | True & Living 12th Gospel | weakness | Smack under 8 | 6 | hit |
| 7 | True & Living 12th Gospel | lineup | Love (started) vs. Burrow (bench) | Burrow 28.88 > Love 17.96 (ECR/our pick was Love) | miss |
| 7 | Queen of the Damned | winner | Queen beats Brian, near 115.8 | W 117.22-67.54 | hit |
| 7 | Queen of the Damned | weakness | Kraft under 10 | 12.8 | miss |
| 7 | Queen of the Damned | weakness | Dobbins under 10 | 8.3 (benched) | hit |
| 7 | Queen of the Damned | luck | Queen scores below the league median again | 117.22 vs. 105.57 | miss |
| 7 | Russini's Source | winner | Russini beats Brigid (129.2 vs. 91.2) | L 88.52-94.58 | miss |
| 7 | Russini's Source | lineup | A.J. Brown (flex, TNF) < Braelon Allen (bench) | 6.3 < 16.4 | hit |
| 7 | Russini's Source | strength | Gibbs is a top-5 RB this week | 14.8, RB18 | miss |
| 7 | Russini's Source | trend | Golden gets 8+ targets | 12 targets | hit |
| 7 | Man Coverage Brigid | manager | Lawrence stays in the lineup on his bye | Brigid added Brissett and started him (16.48) | miss |
| 7 | Man Coverage Brigid | weakness | Henderson under 6 | 3.3 | hit |
| 7 | Man Coverage Brigid | strength | Smith-Njigba is a top-5 WR this week | 26.8, WR1 | hit |
| 7 | Man Coverage Brigid | score | Brigid under 100 | 94.58 | hit |
| 7 | Knights Who Say Ni | winner | Knights beat Rayrays, 130+ | W 121.88-91.32 (won, but under 130) | miss |
| 7 | Knights Who Say Ni | weakness | Prescott under 18 | 23.28 | miss |
| 7 | Knights Who Say Ni | trend | Nabers gets 10+ targets | 9 targets | miss |
| 7 | Knights Who Say Ni | lineup | Higgins (started) vs. DeVonta Smith (bench), if Smith plays | Smith O (moved to IR) | push |
| 7 | THE Lil Unk Rayrays | lineup | Bryce Young scores under Caleb Williams' 22.1 (benching Caleb was wrong) | 7.42 < 22.1 | hit |
| 7 | THE Lil Unk Rayrays | weakness | Andrews under 6 | 3.8 | hit |
| 7 | THE Lil Unk Rayrays | winner | Rayrays lose to Knights | L 91.32-121.88 | hit |
| 7 | Dusty Bottoms | injury | Lamar plays | Out; Dusty added Cousins and started him (20.4) | miss |
| 7 | Dusty Bottoms | weakness | Skattebo under 6 | 18.6 | miss |
| 7 | Dusty Bottoms | injury | Jacobs gets 12+ carries in his first game back | 11 carries, 17.6 | miss |
| 7 | Dusty Bottoms | winner | Dusty loses to Gospel | Dusty W 120.8-105.16 | miss |
| 7 | Smokin Base Brian | manager | Brian starts the same 4 zeros (3 byes + T. Warren O) | Yes: BTJ, Rodriguez (JAX bye), Dicker (LAC bye), T. Warren (O) | hit |
| 7 | Smokin Base Brian | score | Brian under 90 | 67.54 | hit |
| 8 | J's Pancakes vs. Queen | winner | We win (forecast ~114 vs. ~111) | W 99.16-97.48 | hit |
| 8 | Queen of the Damned | score | Queen scores 100-120 | 97.48 (forecast 111.1, off by 13.6: within 15) | hit |
| 8 | Queen of the Damned | weakness | Her starting QB scores under 15 | Herbert 9.78 (she never added a QB) | hit |
| 8 | Queen of the Damned | weakness | Chase under 15 | 25.6 (16 targets) | miss |
| 8 | Queen of the Damned | weakness | Titans DEF under 6 | She swapped to the Bengals (4) | push |
| 8 | Dusty Bottoms | manager | Dusty starts at least one player on bye | Fixed both (Skattebo benched, Bucs DEF), but started Lamar (O) for 0 | miss |
| 8 | Dusty Bottoms | injury | Lamar starts and plays | Started, ruled out: 0 | miss |
| 8 | True & Living 12th Gospel | lineup | Cook starts in Wk8 (for whoever owns him) | Started for Gospel, 17.1 | hit |
| 8 | True & Living 12th Gospel | luck | Gospel scores above the league median | 131.58 vs. median 103.40 | hit |
| 9 | Dusty Bottoms | manager | Dusty starts a healthy QB (anyone but Lamar) | Cousins (added 11/4 as a free agent), 15.64 | hit |
| 9 | Dusty Bottoms | score | Dusty scores 110+ | 117.44 | hit |
| 9 | Dusty Bottoms | strength | Bowers outscores Likely | Bowers 18.8, Likely 13.8 | hit |
| 9 | Dusty Bottoms | injury | Tuten (Q) plays | Played: 36% snaps, 12 carries, 8.9 | hit |
| 9 | THE Lil Unk Rayrays | lineup | Rayrays starts Bryce Young over Caleb Williams again | Started Caleb (16.76) | miss |
| 9 | THE Lil Unk Rayrays | score | Rayrays scores under 105 | 116.76 | miss |
| 10 | THE Lil Unk Rayrays | score | Rayrays scores 87-117 (forecast 102.3) | 82.78 (off by 19.5) | miss |
| 10 | THE Lil Unk Rayrays | weakness | Lock (QB17, oblique) scores under 15 | Benched for Shough (10.98); Lock 15.6 on the bench | push |
| 10 | THE Lil Unk Rayrays | strength | Bijan + Javonte combine for 30+ | 15.7 + 7.2 = 22.9 | miss |
| 10 | THE Lil Unk Rayrays | weakness | Rayrays' TE scores under 8 | Schultz 7.6 | hit |
| 10 | Man Coverage Brigid | manager | Brigid starts a bye-week K or DEF | Fixed both: Pineiro (8) and Bengals (4) | miss |
| 10 | Man Coverage Brigid | score | Brigid scores 81-111 (forecast 95.7) | 95.18 | hit |
| 11 | Man Coverage Brigid | score | Brigid scores 85-115 (forecast 85.9 as set, ~98 with the bye fixed) | 95.64 | hit |
| 11 | Man Coverage Brigid | manager | Brigid starts G. Wilson (fixes the Smith-Njigba bye) | Started (5.4) | hit |
| 11 | Man Coverage Brigid | weakness | Brigid's RB2 scores under 8 | She swapped Perine in for Singletary: 11.7 | miss |
| 11 | J's Pancakes vs. Brigid | winner | We win | L 72.76-95.64 | miss |
| 11 | Smokin Base Brian | manager | Brian starts at least one player on bye or IR | Fixed them all (Nix at QB), but left his DEF slot empty | miss |
| 11 | Smokin Base Brian | score | Brian scores under 80 | 53.1 | hit |
| 12 | Smokin Base Brian | score | Brian scores under 85 (forecast 74.5 as set, empty DEF) | 99.96 (off by 25.5; 69.96 ex-TD: five TDs) | miss |
| 12 | Smokin Base Brian | manager | Brian's DEF slot is still empty at lock | Empty (Giants 7 on BN) | hit |
| 12 | Smokin Base Brian | weakness | Jonathan Taylor scores under 12 | 31.4 (21 carries, 133 yds, 2 TD; 89% snaps) | miss |
| 12 | J's Pancakes vs. Brian | winner | We win (forecast 119.2 vs. 74.5) | L 62.14-99.96 | miss |
| 13 | Russini's Source | score | Russini scores 115-155 (forecast 135.6 as set) | 116.32 (98.3 ex-TD; Collins 3, Kelce 4.9) | hit (just) |
| 13 | Russini's Source | manager | Russini starts Goff (QB6) over Daniels (QB3) at lock | Goff started (15.32); Daniels Q on BN (0.4) | hit |
| 13 | Russini's Source | strength | Gibbs scores 20+ | 21.0 (17 carries for 34, 91 rec yds, 1 TD; 59% snaps) | hit (15.0 ex-TD) |
| 13 | Russini's Source | weakness | Kelce scores under 10 | 4.9 (3 catches, 14 yds) | hit |
| 13 | J's Pancakes vs. Russini | winner | Russini wins (forecast ~116 fixed vs. 135.6) | W 116.32-93.38 | hit |
| 13 | Knights Who Say Ni | manager | Knights start Walker (RB6) at lock (on BN 12/1 behind E. Johnson RB28) | Walker started (17.5); E. Johnson on BN (4.5) | hit |
| 13 | Knights Who Say Ni | score | Knights score 120+ (forecast 118.2 as set) | 83.28 (Darnold 6.28 at QB over Prescott; Higgins 0; LaPorta 3.8) | miss |
| 14 | Knights Who Say Ni | score | Knights score 115+ (forecast 132.5 as set) | 112.36 (D. Smith 0 on 4 targets; Walker 9, Higgins 6.1, LaPorta 4.3) | miss |
| 14 | Knights Who Say Ni | strength | Hubbard + Walker + McCaffrey score 50+ combined | 38.5 + 9 + 12.1 = 59.6 (Hubbard 3 TDs; 41.6 ex-TD) | hit |
| 14 | Knights Who Say Ni | weakness | Darnold scores under 16 (QB18, 13.9 avg) if he starts | 29.36 (234 yds, 5 TD passes vs. NYG) | miss |
| 14 | Knights Who Say Ni | manager | Knights start Darnold at QB (no streaming QB added) | Darnold started; no QB added | hit |
| 14 | J's Pancakes vs. Knights | winner | Knights win (forecast 132.5 vs. ~110.9 fixed) | W 133.14-112.36 (us) | miss |
| 14 | True & Living 12th Gospel | manager | Gospel starts a TE other than McBride (bye) by lock | Higbee (added 12/11), 5.2 | hit |
| 14 | True & Living 12th Gospel | score | Gospel scores under 110 vs. Maria (forecast 98.5 as set) | 110.18 final (beat Maria 100.96); 101.98 before MNF, then Meyers (JAX) scored 19.3 Monday night | miss (re-graded 2026-12-15; the first run graded it while Meyers was live) |
| 15 | True & Living 12th Gospel | manager | Gospel starts Meyers (over Mitchell or Douglas) by lock | Meyers on BN (0: 5 targets, no catches); they added Samuel and started Douglas (3.1) and Samuel (7.5) | miss |
| 15 | True & Living 12th Gospel | weakness | Gospel's DEF (Eagles vs. SEA) scores under 5 | Eagles dropped 12/16 for the Jets (started, 11); Eagles scored 3 on the wire | push (premise didn't happen; the read on the Eagles was right) |
| 15 | True & Living 12th Gospel | strength | Cook + Watson + McBride score 45+ combined | 11.5 + 14.6 + 10.1 = 36.2 (Cook 20 carries for 115, no TD; McBride 11 targets, no TD) | miss |
| 15 | True & Living 12th Gospel | score | Gospel scores under 115 (forecast 108.1 as set) | 87.68 (Love 27.3 on BN behind Burrow 17.18) | hit |
| 15 | J's Pancakes vs. Gospel | winner | We win (forecast ~115.9 fixed vs. ~108.1) | W 106.04-87.68 | hit |
| 16 | THE Lil Unk Rayrays | manager | Rayrays start Braelon Allen (RB23) by lock, over Monangai (RB26) or an injured Bijan | Started at RB (19.5); Bijan on BN (inactive), Monangai at FLEX (7.3) | hit |
| 16 | THE Lil Unk Rayrays | strength | Caleb Williams + McMillan score 35+ combined (QB5, WR10; CHI ~26, CAR ~22.5) | 7.4 + 16.7 = 24.1 (Caleb 120 pass yds, 1 TD; McMillan 10 of 15 for 117) | miss |
| 16 | THE Lil Unk Rayrays | weakness | Okonkwo (TE27, 4.8 avg) scores under 6 | 3.6 (2 of 2 for 26) | hit |
| 16 | THE Lil Unk Rayrays | score | Rayrays score under 115 (forecast 110.6 as set) | 84.6 (Bijan and London out) | hit |
| 16 | J's Pancakes vs. Rayrays | winner | We win, if the 3 recommended swaps are made (Burden, Marks/RB2, Bucs DEF) | W 128.14-84.6 (all 3 made) | hit |
| 17 | Dusty Bottoms | manager | Dusty starts Pat Bryant (WR16) by lock, over a concussed Lamb (WR49) or Moore |  |  |
| 17 | Dusty Bottoms | strength | Bowers (TE1, 14.7 avg) scores 13+ |  |  |
| 17 | Dusty Bottoms | weakness | Cousins (QB16, MIN ~21) scores under 17 |  |  |
| 17 | Dusty Bottoms | score | Dusty scores 100-130 (forecast 116.2 as set) |  |  |
| 17 | J's Pancakes vs. Dusty | winner | We win, if St. Brown and the Chiefs DEF start (forecast ~115 fixed vs. ~111-116) |  |  |
