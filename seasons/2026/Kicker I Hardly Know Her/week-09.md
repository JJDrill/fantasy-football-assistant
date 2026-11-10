# Week 9 — vs. Dusty Bottoms (4-4)

## Pre-game check #1 (2026-11-03, Tue; `pre-game-check`, first check of the week)

Scripts (one at a time): `get-matchup 9`, `get-alerts 9 3`, `fantasypros-ecr.js` (Wk9, posted 11/04, 10-12 experts), `get-matchup 10` (byes),
`get-free-agents` (RB, WR, TE, QB), `get-yahoo-suggestions`, `scout-league 9`. All worked. No pending claims or trades. Waiver priority 10 (last),
IR 0 of 2. **Free agents are on waivers until Wed Nov 4**, so adds are claims.

### Lineup (ECR 11/04): 1 change

| Slot | Set now | Recommended | ECR | Decided by |
|---|---|---|---|---|
| QB | Allen | Allen | QB2 (Mahomes QB9) | ECR |
| RB | Brown | Brown | RB13 | ECR |
| RB | Gordon | Gordon | RB22 (Corum RB25) | RB coin flip (3 spots) → usage: Gordon 82% snaps, 19 carries in Wk8 vs. Corum 31%, 11 |
| WR | St. Brown | St. Brown | WR5 | ECR |
| WR | Pickens | Pickens | WR17 (Burden WR16; both start) | ECR |
| TE | **Pitts** | **Likely** | **TE6 vs. Pitts TE13** | ECR (7 spots, outside the ~5 TE window); Likely is back from his bye |
| W/R/T | Burden | Burden | FLEX36 (Pickens 37 at WR; Corum FLEX56) | ECR (20 flex spots over Corum) |
| K | Shrader (vs. DAL) | Shrader | K8 | Kickers interchangeable; he doesn't face our DEF |
| DEF | Jaguars (at BAL) | Jaguars | DST1 | ECR |

Bench ranked: Mahomes QB9, Corum RB25, Tucker WR30, Pitts TE13, Miller RB47, Montgomery RB53 (Q).

**Health (Tue; no Wk9 practice reports yet):** Yahoo shows no tag on St. Brown or Pickens. Both played limited snaps in Wk8 (St. Brown 72% vs. 87%; Pickens
57% vs. 79%). Working tiers: **St. Brown Low/Medium** (ankle, game 2 of 2 since returning), **Pickens Medium** (new hamstring, soft tissue: limited risk). Recheck
the Wed-Fri reports. Fallback if one is out: Burden to WR, Corum to FLEX. Montgomery: Q, bench.

### Moves

1. **Now: start Likely at TE, Pitts to BN.**
2. **Waiver claim (processes Wed Nov 4): Harold Fannin Jr. (TE7), drop Kyle Pitts (TE13).** Fannin's role is big and growing: 86% snaps, 9 then 12 targets
   in Wks 7-8 (10.1, 18.4). Pitts is at 55% snaps and 5 targets. Fannin becomes Likely's backup and a real start option (TE6 vs. TE7 is inside the TE window;
   targets would decide). We're last in priority, so expect to lose it if anyone else claims him. Dropping Pitts kills the Brian #22 idea (inactive manager,
   no loss).
3. **Trade #26 (user's call): Mahomes ↔ Jonah Coleman (Dusty).** Send today, before Dusty can claim a waiver QB. See below.

**Byes:** Wk9 none. **Wk10: Burden (CHI).** Cover: Pickens and St. Brown at WR, Corum at FLEX (or Coleman, if #26 lands).

### Waiver scan (`waiver-targets`)

Only TE is an upgrade (Fannin above). Best RB Kamara RB32 (we dropped him; below Corum), best WR Waddle WR28 (bench at best), best QB Willis QB13. K/DEF: keep Shrader and the
Jaguars (DST1).

### Yahoo add/drop suggestions

| Yahoo suggests | ECR (11/04) | Verdict |
|---|---|---|
| Add Jaylen Waddle, drop Tre Tucker | Waddle WR28 vs. Tucker WR30 | **Pass.** A 2-spot gap for our WR5; not worth a claim |
| Add Xavier Worthy, drop Kendre Miller | Worthy WR47 (2.6-2.8 the last two weeks) | **Pass.** He wouldn't play for us |
| Sit/start tab: Likely, Pitts | Likely TE6, Pitts TE13 | **Agree:** start Likely (move 1) |

### Trades (`trade-analyzer`, full write-up in `trades.md`)

- **#26 Mahomes ↔ Jonah Coleman (Dusty): fair, slight lean to us; top pick.** Lamar had thumb surgery and is going on IR (4+ games), and Dusty has no other QB. Coleman (RB16; snaps
  40% → 49% → 66%) would replace Gordon (RB22) at RB2, about +2 to +3 a week, and covers Burden's Wk10 bye. Caveats: Dusty usually fixes a QB need
  on waivers (they added Cousins after #11), and they're a direct rival (31.2% vs. our 15.3%), so the trade helps them about as much as us. Fallback 26b: Skattebo (Q).
  Don't re-pitch Tuten (rejected twice).
- **Others:** Brigid is short at RB (Wilson RB59 and Perine RB44 start) but is set-and-forget; hold Corum as a possible chip later.

### Challenge: If at First You Don't Succeed

Rule: "Starting QB with the most incomplete passes." Ours: Allen. No lineup impact: we wouldn't start a worse QB to chase incompletions.

### Scouting (`team-scout`, `scouting/week-09.md`)

Dusty forecasts ~125 if they add a QB (their forecast already counts Lamar's 16.0 average). We forecast ~120 once Likely is at TE: **close to a coin flip.**
**Their strengths:** Bowers TE1 (17.2 avg), a deep RB room (Jacobs, Tuten, Coleman, Skattebo), Lamb WR3, Aubrey K1. **Their weaknesses:** **no QB** (Lamar out
4+ games), four Q tags, and the worst ECR habit in the league (−18.2). Wk10 opponent Rayrays: weakest scorer we face soon (96.9 avg), still benching Caleb for Bryce Young.

### Legal watch list (refreshed 11/03)

- **Jacobs (Dusty):** no NFL decision; the review is still open, so a suspension is still possible. He starts against us this week.
- **Pickens (ours):** nothing new; still Unverified. He played Wk8.

### Open to-dos

| Item | Status |
|---|---|
| Wk8 hand-off: Pickens/St. Brown snaps were down | **Carried over → Wed-Fri** practice reports (no Wk9 reports yet) |
| Wk8 hand-off: re-rank RB2 | **Done**: Gordon RB22 vs. Corum RB25 = coin flip; usage keeps Gordon |
| Wk8 hand-off: Lamar's status | **Done**: thumb surgery → IR, 4+ games. Opened trade #26 |
| Wk8 hand-off: Montgomery's tag | **Done**: still Q, RB53, bench |
| Start Likely, bench Pitts | **Done** (verified 11/03, `get-matchup 9`) |
| Claim Fannin, drop Pitts | **Lost** (11/04): 4th Qtr Maria got him on waivers (dropped Panthers DEF). Pitts stays as backup TE. See check #2 |
| #26 Mahomes ↔ Coleman | **Dropped** (11/03): Yahoo Evaluate shows us +0.94 for the season vs. Dusty +65.98; Coleman's bye is Wk10 too. Mahomes: hold |
| Vegas totals, final injury reports, lock-day ECR re-pull | **Carried over → final check, Sat 11/7 or Sun 11/8** |

## Pre-game check #2 (2026-11-04, Wed): lost the Fannin claim

Scripts (one at a time): `get-alerts 9 2`, `fantasypros-ecr.js` (Wk9, 11/04, 15 experts), `get-free-agents` TE/RB/WR. Waivers have cleared, so most players are now
free agents (first come, first served). Our waiver priority moved from 10 to **6**, since four teams used claims ahead of us.

**Waivers that processed overnight:** Maria got Fannin (dropped Panthers DEF). Rayrays got Waddle (dropped Egbuka). Knights got Bates (K). True & Living got the
Texans DEF. Dusty added Cousins and Mike Washington Jr. as free agents (RB33, 175k adds league-wide), and dropped Lamar (O) and Omar Cooper.

**Is there a fallback? No. Nothing on the wire beats what we already have:**

| Slot | Ours (ECR 11/04) | Best free agent | Verdict |
|---|---|---|---|
| TE backup | Pitts TE12 | Gesicki TE15, Dulcich TE17 | **Keep Pitts.** Likely (TE6) still starts |
| RB bench | Corum RB24 | Kamara RB32, Washington (taken), Price RB34 | Keep |
| WR bench | Tucker WR31 | Concepcion WR30 | A 1-spot gap at our WR5; not worth a move |

Lamar is on waivers until Nov 6. We have Mahomes behind Allen, so we don't need him. Lineup unchanged from check #1 (Likely at TE).

Still open: Wed-Fri practice reports for St. Brown and Pickens, then the final check Sat 11/7 or Sun 11/8.

## Pre-game check #3 (2026-11-04, Wed evening): two Q tags, Montgomery to IR

Scripts: `get-matchup 9` (ECR from check #2, same day). The user moved **Montgomery to IR** (tag now **O**), which opens a bench spot.
**Pickens and St. Brown are now Q.**

**Wednesday practice reports:**
- **St. Brown: limited, new rib injury.** The Lions only held a walkthrough, so this is an estimate. Limited is a good sign. Tier: **Medium**.
- **Pickens: limited, hamstring only** (shoulder dropped off the report). Expected to play at IND. Tier: **Medium**.

**Lineup: confirmed, no changes.** Both stay in, since WR5 and WR17 are far above any bench option (Tucker WR31). Both play Sunday 1pm, so if either is ruled
out Friday or before kickoff, the swap is: **Burden to WR, Corum (RB24) to FLEX** (or Tucker to WR if only one slot opens). Both teams post their final
designations Friday.

**Open bench spot:** optional free add of **KC Concepcion Jr. (CLE, WR30, FA)**, with no drop needed. It adds WR depth for two Q receivers and Burden's Wk10 bye.
A small upgrade (Tucker is WR31). If Montgomery's tag drops back to Q while he's on IR, move him to BN before any add (Error #845).

| Item | Status |
|---|---|
| Add KC Concepcion Jr. (open bench spot) | **Done** (11/04): on BN, verified `get-matchup 9`. Bench is full again |
| Wed practice reports (St. Brown, Pickens) | **Done**: both limited, expected to play |
| Thu/Fri reports + final designations | **Carried over → Fri 11/6** |
| Final check (Vegas totals, lock-day ECR) | **Carried over → Sat 11/7 or Sun 11/8** |

## Pre-game check #4 (2026-11-05, Thu)

Scripts (one at a time): `get-matchup 9`, `get-alerts 9 2`, `fantasypros-ecr.js` (Wk9, **11/06, 31-33 experts**), `get-free-agents K`. All worked.
No pending claims or trades. Waiver priority 6, IR 1 of 2 (Montgomery, still **O**, so no Error #845 risk).

**Lineup: confirmed, no changes.**

| Slot | Starter (ECR 11/06, was 11/04) | Best alternative |
|---|---|---|
| QB | Allen QB2 | Mahomes QB8 |
| RB | Brown RB11 (13), Gordon RB18 (22) | Corum RB25 |
| WR | St. Brown WR5 (Q), Pickens WR16 (17, Q) | Concepcion WR29, Tucker WR30 |
| TE | Likely TE6 | Pitts TE12 |
| FLEX | Burden WR15 | Corum RB25 |
| K | Shrader K9 (vs. DAL) | Fairbairn K2 is a free agent. **Pass**: kickers are interchangeable (season-lessons suggestion 6); not worth a drop |
| DEF | Jaguars DST1 | — |

**Q receivers, Thursday:** both **limited again** (2nd straight day). St. Brown (rib) and Pickens (hamstring) are still expected to play. Friday's report decides
game designations. Swap if one is out: Burden to WR, Corum to FLEX.

**Alerts:** Shrader being dropped (7.8k) is kicker streaming churn; he's K9. Kendre Miller being added (20.5k) is RB46 → RB42; he stays on our bench.
Rayrays started Drew Lock over Bryce Young and streamed the Bills DEF (our Wk10 opponent). Dusty set Cousins at QB and Coleman at FLEX: as forecast (~125).

| Item | Status |
|---|---|
| Thu practice reports | **Done**: both limited |
| Fri reports + final designations | **Carried over → Fri 11/6** |
| Final check (Vegas totals, lock-day ECR) | **Carried over → Sat 11/7 or Sun 11/8** |

## Pre-game check #5 (2026-11-07, Sat; final check)

Scripts (one at a time): `get-matchup 9`, `get-alerts 9 2`, `fantasypros-ecr.js` (Wk9, **11/07, 40 experts**), `get-free-agents RB`. All worked.
No pending claims or trades. Waiver priority 6, IR 1 of 2 (Montgomery still **O**, so no Error #845 risk). **Jaguars DEF already played Thursday: 11 pts** (locked).

**Lineup: confirmed, no changes.**

| Slot | Starter (ECR 11/07, was 11/06) | Best alternative |
|---|---|---|
| QB | Allen QB2 | Mahomes QB8 |
| RB | Brown RB11 (11), Gordon RB17 (18) | Corum RB25, Kamara RB31 (FA) |
| WR | St. Brown WR5 (Q), Pickens WR16 (16, Q) | Concepcion WR29, Tucker WR32 |
| TE | Likely TE6 | Pitts TE12 |
| FLEX | Burden WR14 (15) | Corum RB25 |
| K | Shrader K10 (vs. DAL) | Interchangeable; pass |
| DEF | Jaguars (11 pts, done) | — |

**Friday designations: both Q receivers stay Q, both limited all week (Wed-Fri).**
- **St. Brown (rib): Q.** Said Thursday he's "all good, just a little banged up." Tier: **Medium**, likely plays. [Lions injury report 11/6](https://detroitlions.com/news/lions-at-dolphins-injury-report-nov-6-branch-stbrown-reed)
- **Pickens (hamstring): Q.** Schottenheimer is "hopeful." Soft-tissue issue, limited all week. Tier: **Medium**. [NBC Sports 11/6](https://www.nbcsports.com/fantasy/football/player-news/2026-11-06/george-pickens-hamstring-questionable-in-week-9)
- Both play Sunday 1pm ET, so inactives post ~11:30am ET Sunday. **If either is inactive: Burden to WR, Corum (RB25) to FLEX.** If both are out: Tucker or Concepcion to the second WR spot.

**News: the Saints released Kendre Miller today (11/7)** ([PFT](https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/saints-release-rb-kendre-miller)). He's now dead weight on our bench (Yahoo tag NA; 15k drops league-wide).
That leaves **Kamara** (FA, RB31; ECR may not yet reflect today's news) as New Orleans' lead back alongside Estime, with Etienne on IR and Donaldson out.
- **Recommended move: add Alvin Kamara, drop Kendre Miller.** Free agent, no claim needed. He's RB3 depth behind Corum this week, a Wk10 FLEX option during Burden's bye,
  and could pass Corum once ranks update. No relock risk: Kamara has cleared waivers (status FA), and we'll never need Miller back.

**Vegas (partial):** DET -6.5, total 50.5 (≈28.5 implied for DET); DAL -6 at IND (no total found). Both are favorable spots, and every slot's ECR gap is wide enough that Vegas doesn't change anything.
[rg.org](https://rg.org/news/football/packers-vs-patriots-bills-vs-vikings-nfl-week-9-odds-and-best-bets), [Complex](https://www.complex.com/bets/a/matt-burke/nfl-week-9-odds-point-spreads-totals)

**Alerts:** Kendre Miller dropping (released, above). Shrader, Tucker and Pitts "adding" are normal churn. Montgomery dropping: he's on IR (known). Rayrays added Jadarian Price and dropped Mark Andrews.
Dusty is unchanged (Cousins at QB, Coleman at FLEX, Skattebo now **D** on their bench); forecast still ~125 vs. our ~120.

**Challenge:** Allen's incompletions; no lineup impact.

| Item | Status |
|---|---|
| Fri reports + final designations | **Done**: both Q, limited all week, expected to play |
| Final check (Vegas totals, lock-day ECR) | **Done**: ECR 11/07 confirms lineup; Vegas partial, no impact |
| Add Kamara, drop Kendre Miller | **Done** (11/7): Kamara on BN, Miller gone; starters unchanged (verified `get-matchup 9`) |
| Sunday inactives (~11:30am ET) for St. Brown and Pickens | **Carried over → Sun 11/8** |

## Pre-game check #6 (2026-11-08, Sun morning)

`get-matchup 9`: both still **Q** on Yahoo. That's expected: Yahoo keeps the Q tag until the inactive list posts (~8:30am PT for 10am PT games). CIN-ATL is already underway (Brown 4.5, Pitts 1.3 on BN).

- **St. Brown: expected to play.** Pelissero says he's "good to go," and Rapoport says he's expected to play. Not official until inactives. [SI](https://www.si.com/betting/amon-ra-st-brown-injury-update-betting-impact-for-lions-vs-dolphins-in-nfl-week-9-2026), [Yahoo](https://sports.yahoo.com/articles/detroit-lions-amon-ra-st-042316022.html)
- **Pickens: truly undecided.** No morning report yet. Coach "hopeful," limited all week, a game-time call. [SI](https://www.si.com/betting/george-pickens-injury-update-betting-impact-for-cowboys-vs-colts-in-nfl-week-9-2026)

**Lineup: unchanged for now.** At ~8:30am PT: if Pickens (or St. Brown) is inactive, **Burden to WR, Corum to FLEX**. If both are out: Burden + Concepcion at WR, Corum at FLEX.

| Item | Status |
|---|---|
| Sunday inactives (~8:30am PT) | **Carried over → ~8:30am PT today** |

## Pre-game check #7 (2026-11-08, Sun 8:45am PT): Pickens inactive

`get-matchup 9`: **Pickens NA (inactive)**. **St. Brown's Q tag cleared: active.** ECR re-pulled (11/08, 39 experts).

**1 change: Burden from FLEX to WR, Corum to FLEX.**

| FLEX option | ECR (FLEX, 11/08) | Verdict |
|---|---|---|
| **Corum** (at WAS) | 59 | **Start** |
| Kamara (vs. CLE) | 65 | Bench; Miller's release didn't lift him past Corum |
| Concepcion / Tucker | 67 / 74 | Bench |
| Singletary (FA, NYG at PHI; Skattebo D) | 52 | **Pass**: 7 spots in the FLEX 50-60 range is under a point, and it costs a drop (Tucker) |

| Item | Status |
|---|---|
| Sunday inactives | **Done**: Pickens out, St. Brown in |
| Burden to WR, Corum to FLEX | **Done** (8:48am PT, verified `get-matchup 9`): Pickens on BN, no inactive starters |

## Pre-game check #8 (2026-11-08, Sun 8:55am PT): Pickens to IR? Anyone to add?

Fresh `get-free-agents` (RB, TE; WR from earlier this morning) against ECR 11/08, plus `get-alerts 9 1`.

**Correction to check #7:** Singletary wasn't a free agent. Brigid added him Sat 8:34pm PT; check #7 used Saturday's free-agent list. No harm done (verdict was pass).

**Add someone for today? No.** The best free agent is Omar Cooper Jr. (FLEX68), below Corum (59), Kamara (65) and Concepcion (67). Nobody on the wire beats a starter or a bench player.

**Pickens to IR:** worth trying. IR is 1 of 2 (Montgomery). Yahoo only offers the IR slot for eligible tags, and NA may not qualify. If it doesn't, leave him on BN.
- **Caveat:** Yahoo resets tags weekly. If he's Q again for Wk10, his IR slot becomes illegal and every add fails (Error #845) until he's back on BN. He'll need a bench spot again by Wk10 anyway: with Burden on bye, he's a likely starter if healthy.
- **Use of the open spot:** keep it for Tuesday's Wk10 waiver run (WR depth for Burden's bye and Pickens' hamstring), not a Sunday add.

| Item | Status |
|---|---|
| Pickens to IR | **Done** (verified 8:58am PT; tag now O; IR 2 of 2) |
| Sunday add | **Dropped**: no free agent beats our bench |
| Wk10 WR depth (Burden bye + Pickens) | **Carried over → Wk10 check #1 (Tue 11/10)** |

## Pre-game check #9 (2026-11-08, Sun 9:00am PT): Kamara or Corum at FLEX

`get-matchup 9`: Pickens on IR (tag **O**), IR 2 of 2, bench 5 of 6 (one open spot). `get-yahoo-suggestions`: sit/start tab names Kamara and Corum; add/drop suggests Malik Washington for Pitts.

**FLEX: start Kamara over Corum (1 change).** ECR 11/08: Corum RB26 (FLEX59), Kamara RB29 (FLEX65). That's a coin flip (3 RB spots), so usage decides:
- **Kamara:** the Saints cut Kendre Miller (the team's carries leader) on Sat, Etienne is on IR, Donaldson is out. Only Kamara and Estime are left, so Kamara becomes the lead back. CBS (Richard) calls him a low-end RB2 with a large workload. Estime may vulture goal-line work. Yahoo shows no injury tag (a Nov 4 back Q has cleared). [CBS](https://www.cbssports.com/fantasy/football/news/fantasy-football-rankings-week-9-dave-richards-tough-startsit-calls-clear-up-your-toughest-flex-decisions/), [FantasyPros Primer](https://www.fantasypros.com/2026/11/the-primer-week-9-edition-2026-fantasy-football/2/)
- **Corum:** a 32%-snap backup to Kyren Williams (11 carries, 73 yds, TD in Wk8). Touchdown-dependent with a capped role. [SI](https://www.si.com/nfl/rams/onsi/rams-winners-losers-chargers-blake-corum)
- Many of the ECR rankings predate Saturday's release, so the 3-spot gap probably understates Kamara. Yahoo agrees.

**Free agents:** nothing new. The best available player is still Omar Cooper Jr. (FLEX68), below everyone on our bench. Keep the open bench spot for the Wk10 waiver run.
**Yahoo add/drop: Malik Washington for Pitts: pass.** Washington is FLEX75 (below Tucker), and Pitts is our only backup TE (his game is already underway, 2.4 pts).

| Item | Status |
|---|---|
| Kamara to FLEX, Corum to BN | **Done** (9:03am PT, verified `get-matchup 9`). Final lineup set; no inactive starters |

## Injury/Availability Report (cached)

| Player | Status | Note | Checked | Source |
|---|---|---|---|---|
| Amon-Ra St. Brown | Active (Q cleared 11/8) | Rib + ankle history. Limited Wed-Fri; Q on final report; "all good, just a little banged up" | 2026-11-07 | `get-matchup 9`; [Lions injury report 11/6](https://detroitlions.com/news/lions-at-dolphins-injury-report-nov-6-branch-stbrown-reed) |
| George Pickens | O (IR slot) | Hamstring; inactive Wk9; moved to IR 11/8. Tag may reset to Q for Wk10 (Error #845 risk) | 2026-11-08 | `get-matchup 9` |
| David Montgomery | O (IR slot) | Groin; moved to IR by user 11/04 | 2026-11-04 | `get-matchup 9` |
| Lamar Jackson (Dusty) | O → IR | Thumb surgery, out 4+ games | 2026-11-03 | [NBC News](https://www.nbcnews.com/sports/nfl/ravens-qb-lamar-jackson-ruled-out-thumb-injury-rcna606848) |
| Harold Fannin Jr. (claim target) | No tag | 86% snaps, 12 targets in Wk8 | 2026-11-03 | `get-free-agents TE`; Sleeper |
| Kendre Miller | NA (released) | Saints released him 11/7 | 2026-11-07 | `get-alerts 9 2`; [PFT](https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/saints-release-rb-kendre-miller) |

## Live snapshot (2026-11-08, Sun 11:15pm PT; MNF still to play)

Not the post-game review: no logs updated. Rerun `post-game-check 9` after BUF at MIN (Mon 11/9, 5:15pm PT).

**Score: 92.90 vs. Dusty 110.14 (down 17.24).** Left to play: **Allen (ours) vs. Jefferson (theirs)**, same game.
We need **Allen − Jefferson ≥ 17.25** (17.24 exactly is a tie). Season half-PPR averages (Sleeper): Allen 27.5 (18.3-40.8, 7 games), Jefferson 12.1 (4.2-27.2, 6 games).
Expected gap ~15.4, so it's **about 40%**, a little worse than a coin flip.

**Provisional decision notes (finalize after MNF):**
| Call | Pts | Alternative | Early read |
|---|---|---|---|
| Kamara over Corum at FLEX (coin flip, usage tiebreak) | 6.4 | Corum 11.8 | Right call, bad luck (−5.4) |
| Likely over Pitts at TE | 13.8 | Pitts 3.8 | Right call, paid off (+10.0) |
| Burden to WR after Pickens inactive | 17.2 | Concepcion 16.8 | Right call, paid off |
| Gordon RB2 (RB17) over Corum (RB25) | 6.9 | Corum 11.8 | Right call, bad luck (−4.9), outside the window |
| Concepcion benched (FLEX67 vs. Kamara 65) | 16.8 on BN | — | Coin flip, went against us (−10.4 vs. Kamara) |
| Dropped Mahomes ↔ Coleman trade (#26) | — | Coleman 16.8 at Dusty FLEX | Worth ~15.5 swing in hindsight; a reasonable call at the time (Yahoo Evaluate +0.94 vs. +65.98). Grade after MNF |

Hindsight-best lineup (Corum at RB2, Concepcion at FLEX) = +15.3, which still wouldn't cover the 17.24 on its own. Knowable gap so far: ~0.
Dusty's own miss: Jacobs (0.5) started over Michael Wilson (9.0) on their bench.

**Challenge (most incompletions):** Stafford (4th Qtr Maria) and Maye (Smokin Base Brian) tied at **17**, Caleb Williams 15, Prescott 13. Allen needs **18** to win outright (17 ties).
His season high is 13 (avg ~10), so it's a long shot. `challenges.md` lists no tiebreak for Wk9: ask the commissioner if it stays 17-17.

## Post-game review (2026-11-10, `post-game-check`)

Scripts (one at a time): `get-matchup 9`, `get-scoreboard 9`, `run-challenge 9`, `get-alerts 10 7`, `grade-league-decisions 9` + `--summary`,
`scout-league 9`, `playoff-odds 9`; Sleeper Wk6-9 stats. All worked. Yahoo left `inc` blank for 4 QBs (Lawrence, Purdy, Caleb, Maye); Sleeper filled them.

### Result: L 106.76-117.44 (now 3-6)

Allen needed to beat Jefferson by 17.25 on Monday night and beat him by 6.56: Allen had his season low (13.86: 21 of 31, 234 yds, 1 TD, 1 INT) while
Jefferson caught 3 of 11 targets for 7.3. Lamb (28.5), Bowers (18.8) and Coleman (16.8) carried Dusty; Burden (17.2) and Shrader (16) led us.

**Recap:** Dusty Bottoms showed up with Kirk Cousins as a waiver-wire rental and still won. CeeDee Lamb dropped 28.5, Jonah Coleman (yes, the guy we
almost traded for) put up 16.8 from the FLEX, and Bowers did Bowers things. Our side had Burden (17.2) and a 16-point Spencer Shrader game, but Josh
Allen picked Monday night for his season low and Kamara's "lead back" promotion came with six carries. Meanwhile KC Concepcion put up 16.8 on our bench.
Dusty's Josh Jacobs scored 0.5 and they won anyway; that's how the week went.

### Decision scorecard

| Decision | What we knew then | Cell | Pts vs. alternative | Controllable? |
|---|---|---|---|---|
| Likely over Pitts at TE (check #1) | TE6 vs. TE13, outside the ~5 window; targets agreed | Right call, paid off | +10.0 | Controllable |
| Fannin claim, drop Pitts (#1) | TE7, 86% snaps, 9-12 tgt; priority 10 | Right call, no result (Maria won the claim) | — | — |
| Drop trade #26 Mahomes ↔ Coleman (#1) | Yahoo Evaluate +0.94 us vs. +65.98 Dusty; direct rival; Coleman bye Wk10 | Right call, bad luck | ~15.5 swing; would have won by ~4.8 | Chance (and Dusty might have said no) |
| Add Concepcion to the open spot (#3) | WR30, free, no drop; depth for two Q WRs + Wk10 bye | Right call, paid off (16.8, best bench score) | — (didn't start) | Controllable |
| Keep Shrader, pass on Fairbairn K2 (#4) | Kickers interchangeable (suggestion 6) | Right call, paid off | Shrader 16 (K avg 12.6) | Chance |
| Add Kamara, drop Kendre Miller (#5) | Miller released; Kamara FA, RB31 | Right call (free upgrade) | Miller 0 | Controllable |
| Gordon at RB2 over Corum | RB17 vs. RB26 at lock, outside the RB window; 82% snaps | Right call, bad luck | −4.9 (ex-TD Gordon +1.1) | Chance (Corum's TD) |
| Pickens out → Burden to WR, Corum to FLEX (#7) | Pickens inactive; planned fallback | Right call, paid off | Burden 17.2 | Controllable |
| Pickens to IR (#8) | Opens a bench spot for Wk10 waivers | Right call | 0 | — |
| No Sunday add (#8) | Best FA Omar Cooper FLEX68, below our bench | Right call | — | — |
| Kamara over Corum at FLEX (#9) | RB29 vs. RB26: coin flip; role change (Miller cut, Etienne IR) as tiebreak | Right call, bad luck | −5.4 (ex-TD Kamara +0.6) | Chance (Corum's TD; Kamara got 6 carries) |
| Concepcion left on BN at FLEX (#9) | FLEX67 vs. Kamara 65 (inside the window); suggestion 7 leans RB; not compared directly | Right call under current rules, bad luck | −10.4 (−4.4 ex-TD) | Chance by the rules, but see Lessons |
| Allen over Mahomes at QB | QB2 vs. QB8 Sun (QB5 in final Sunday ECR) | Right call, bad luck | −2.6 | Chance |

**No "Wrong call" cells.**

### Controllable vs. chance

- **Hindsight-best lineup: +17.9** (Concepcion for Kamara +10.4, Corum for Gordon +4.9, Mahomes for Allen +2.6), a ~7-point win.
- **Smallest flip:** two swaps. Concepcion alone is 0.28 short; Concepcion + Corum (+15.3) or Concepcion + Mahomes (+13.0) flips it. Every one of those
  is inside a coin-flip window or TD-driven. **Knowable gap: 0.**
- **Re-scored (grader):** our only swap vs. ECR was Corum for Kamara (+5.4, a 1-spot coin flip); Dusty had none. Both following ECR: L by 5.3. **Chance.**
- **Dusty's mistakes:** Jacobs (Q; 15% snaps, 0.5) over Wilson (9.0) and Juwan Johnson (10.4). It didn't decide anything.
- **Luck in one line:** Allen's season low on the one night we needed his ceiling, and Corum's TD going the wrong way on both RB calls.

### Lessons learned → proposed process updates

1. **FLEX coin flips: compare every player inside the window, not just the top two.** Evidence: Wk9 check #9 weighed Kamara vs. Corum only; Concepcion
   (2 FLEX spots behind Kamara, 79-93% snaps, the best usage of the three) was screened out by suggestion 7's RB lean. Cost 10.4 (4.4 ex-TD). n=1.
   Proposed wording (`lineup-advice`, FLEX step): *"In a FLEX coin flip, list every bench player inside ~10 FLEX spots of the starter, any position, and
   break the tie across all of them."* Scope: all seasons (a checklist step, not a ranking rule). **Recommendation: change now** (no cost; it's
   completeness, not a call on who wins). **Applied 2026-11-10** (user approved): added to `lineup-advice` step 1, Flex.
2. **Suggestion 7 (lean RB in a close FLEX call): the evidence has turned against it.** Close RB-favored pairs 4 of 12 (33%), WR-favored 6 of 11 (55%),
   Wks 1-9. **Recommendation: watch one more week**, then decide at the scheduled Wk10 check (currently leaning toward dropping it). Scope: this season. **User: watch** (2026-11-10); decide in the Wk10 post-game.
3. **Usage vs. ECR on close calls:** ex-TD, usage now 9-5 and ECR 9-7 (16 calls), all inside coin-flip windows where usage is already the tiebreak.
   **No change** (it supports the current order: ECR first, usage breaks ties).
4. **Medium health tier:** 4 Medium starters, 3 below average, St. Brown Limited by snaps both weeks, plus Pickens inactive. **Watch**; too few to move
   the ladder.
5. **Trade #26 and Allen's dud:** right call, bad luck both. **No change.**

### Challenge: If at First You Don't Succeed (most incompletions, starting QB)

| Place | Team | QB | Incompletions | Line | Gap to 1st |
|---|---|---|---|---|---|
| T-1 | 4th Qtr Maria | Matthew Stafford | 17 | 26 of 43, 228 yds | — |
| T-1 | Smokin Base Brian | Drake Maye | 17 | 21 of 38, 299 yds | — |
| 3 | THE Lil Unk Rayrays | Caleb Williams | 15 | 22 of 37, 279 yds | 2 |
| T-5 | **J's Pancakes** | **Josh Allen** | **10** | 21 of 31, 234 yds | 7 |

**Tie: no tiebreak is listed for Wk9** in `challenges.md` (only Wk6 has one), so the commissioner has to rule (split it, or use Wk6's higher team score:
Maria 93.3 vs. Brian 84.56). Pre-stat-correction; Sleeper counts (Yahoo left 4 QBs blank).

**Shareable:**
```
🏈 Wk9 If at First You Don't Succeed: most incompletions by a starting QB
🥇 4th Qtr Maria: Matthew Stafford, 17 inc (26 of 43, 228 yds)
🥇 Smokin Base Brian: Drake Maye, 17 inc (21 of 38, 299 yds), tied
🥉 THE Lil Unk Rayrays: Caleb Williams, 15 inc (22 of 37, 279 yds), 2 back
(Pre-stat-correction; no Wk9 tiebreak in the rules, commish's call)
```

### Scouting accuracy

Wk9: 4 hits, 2 misses (67%). Dusty 4 of 4 (manager, score, strength, injury); Rayrays 0 of 2 (lineup, score). Biggest miss: "Rayrays starts Young over
Caleb again." They went back to Caleb and scored 116.76. Season: 28-24 (54%).

### Logs updated

Source accuracy (4 calls), injury-tier tracker (St. Brown; Pickens note), cross-week audit, re-scored games, playoff odds (8.4%), waiver log (Concepcion,
Kamara; Since columns), trades.md #26 hindsight, scouting accuracy, `scouting/week-09.md` "How it played out", league-decisions (Wks 1-9, manager habits).

### Hand-offs to pre-game

- Kamara got 6 carries on 49% snaps despite Miller's release; recheck NO's backfield before starting him in Wk10.
- Pickens is on IR with an O tag; if his tag drops to Q, move him to BN before any add (Error #845).
- Burden shows a Yahoo Q tag (on bye Wk10); check before Wk11.
- Rayrays went back to Caleb; don't count on the Young habit in Wk10.
- `run-challenge.js` leaves `inc` blank for some QBs; fix before the Wk12/15 QB challenges (Wk15 uses `lng`).
- Wk10 post-game checks due: kicker promotion, suggestion 7, RB window to ~8, TE "outside the top 3" proposal.
