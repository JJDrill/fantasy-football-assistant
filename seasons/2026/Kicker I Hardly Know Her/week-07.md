# Week 7 — vs. 4th Qtr Maria (3-3)

## Pre-game check #1 (2026-10-20, Tue; `pre-game-check`, first check of the week)

Scripts (run one at a time): `get-matchup 7`, `get-alerts 7 3`, `run-challenge 7` all worked. `fantasypros-ecr.js` updated 10/20
(8 experts for QB/RB/WR, 9 for TE, 14 for K). Earlier today: `get-all-rosters`, `get-free-agents` (all positions), Sleeper Wks 3-6,
and the legal watch-list refresh, all reused. No pending claims or trades. Waiver priority 8, IR 1 of 2 (Montgomery, tag Q on Yahoo
but still IR-slotted with no add block reported).

**Byes this week: BUF (Allen)**, JAX, WAS, LAC. **Next week (Wk8): NO (Miller, Kamara), NYG (Likely), SF (Pineiro), HOU (Montgomery).**
**TNF: NE at CHI (Burden), Thu Oct 22. MNF: DAL at PHI (Pickens), Mon Oct 26.**

### Lineup (ECR 10/20) — 4 changes needed

| Slot | Current | Recommended | ECR / FLEX | Usage (Wks 3-6) | Vegas implied | Decided by |
|---|---|---|---|---|---|---|
| QB | **Allen (BYE)** | **Mahomes** | QB11 | 100% snaps; 16.9/17.0/—/11.5 | KC at SEA: not found yet | Bye. Stroud (FA) is QB10, only a 1-spot gap, not worth a move |
| RB | Corum | Chase Brown | RB15 | 70/79/60% Wks 3-5; carries 13/9/13 | CIN 24 (at BAL −3.5, 51.5) | ECR |
| RB | **Miller** | **Ollie Gordon II** | RB21 | 84/56/65%; carries 17/9/18; 13.0/17.0/14.8 | MIA 19.5 (at NYJ −2.5, 41.5) | ECR; 1 spot over Corum (RB22), so the ~3-spot coin flip goes to usage: Gordon |
| WR | Pickens | Pickens | WR14 | 85-88%; targets 11/3/13/11 | DAL at PHI (MNF): not found yet | ECR |
| WR | **Tucker** | **St. Brown** | WR5 | 74/96/86%; targets 8/11/11 | DET vs. GB: not found yet | ECR |
| TE | Likely | Likely | TE4 | 84/66/80/91%; targets 5/12/13/11 | NYG 19 (at HOU −5.5, 43.5) | ECR (Pitts TE12, more than 5 spots behind) |
| W/R/T | **Burden** | **Corum** | FLEX 50 vs. Burden 42 | Corum 29/15/27/28%, carries 6/5/5/9 | LAR at LV: not found yet | Within ~10 flex spots it's a coin flip, so **start the later kickoff**: Corum (Sun) over Burden (Thu). Burden's snaps also fell to 39% in Wk6 (no injury report found) |
| K | Pineiro | **McPherson** if addable (see moves) | K5 vs. Pineiro K13 | — | CIN 24 | ECR, and it covers Pineiro's Wk8 bye |
| DEF | **Chiefs** | **Vikings** | DST1 vs. Chiefs DST4 | — | IND 22 (at MIN −2.5, 46.5) | ECR |

Bench ranked: RB Miller RB26, Kamara RB27 (both NO, Wk8 bye); WR Burden WR22, Tucker WR30; QB Allen (bye); Chiefs DST4 (to drop).
Vegas source: look-ahead lines on the sportsbrackets.net Wk7 pick'em sheet (dated 10/6, may be stale). The 4 missing games get rechecked Thu/Fri.

**Health:** no tagged starters. Likely is **recently returned, game 3 of 3** (soft-tissue bump) → Medium, but TE4 vs. TE12 is beyond a tiebreak.
Burden: 39% snaps in Wk6 vs. 65% before, cause not found (he's benched anyway). Mahomes: no current injury news (2025 ACL/LCL, playing since Wk1).
Practice reports start Wed; recheck Thu/Fri.
**Weather (outdoor, pass/kick):** KC at SEA (Mahomes), DAL at PHI (Pickens). Forecasts aren't out yet; recheck Sat. SF at ATL, GB at DET and
IND at MIN are domes; NYG at HOU is a retractable roof.

### Moves (bye cover; both are free-agent adds, no waiver priority)

1. **Add Kyle Pitts, drop the Chiefs DEF** (Vikings are back and DST1). Pitts covers Likely's Wk8 bye: snaps 51→67→78% over Wks 4-6,
   targets 3/6/7, 6.2/12.7/20.5; TE12 this week; ATL has no bye before Wk11+. Fallbacks: Hunter Henry (TE15), Tyler Higbee (TE13).
2. **Add Evan McPherson, drop Eddy Pineiro.** McPherson is K5 this week (Pineiro K13) and CIN has already had its bye, so this fixes
   Wk8 too. We dropped him Oct 18, so Yahoo may block the re-add (Error #245) until he clears waivers; if so, retry Wed/Thu. Fallbacks:
   Cairo Santos (K9, CHI, plays Thu), Matt Gay (K10).

**Revised 2026-10-20 (user):** Montgomery's tag is **Q**, so he's no longer IR-eligible and blocks all adds (Error #845). New order:
(1) drop Chiefs DEF → (2) Montgomery IR → BN (IR 0 of 2) → (3) add Pitts, **drop Kamara** (6th RB once Montgomery is active; NO
bye Wk8; Miller has the role, 20 carries to 7) → (4) add McPherson, drop Pineiro. Montgomery: week-to-week (groin) plus the HOU Wk8 bye,
so Wk9 at the earliest.

**Moves done (2026-10-20, verified `get-matchup 7` / `get-alerts 7 1`):** dropped Chiefs DEF (10:00 am), Montgomery IR → BN (IR 0 of 2),
Vikings at DEF, Mahomes at QB. **Pitts was on waivers, so it's a claim, not an add:** claim 2_33392_30180 (add Pitts, drop Kamara),
order 1, processes **Oct 21**, waiver priority 8.
**McPherson blocked: Error #245** (we dropped him Oct 18; can't re-add until his waiver period ends).

**To-do (Wed Oct 21, carried over; dropped 10/21, McPherson claimed by Queen → Fitzgerald):** retry **add McPherson, drop Pineiro** once he clears waivers. If another team claims him, add
**Cairo Santos (K9, CHI)** *before Thursday's NE-CHI kickoff*, or Matt Gay (K10, LV, Sunday). Either way, Pineiro (K13) is fine as a
Wk7 fallback but has an SF bye in Wk8, so a kicker add is needed by next week regardless.

**Lineup verified (2026-10-20, `get-matchup 7`):** Mahomes; Gordon, Brown; Pickens, St. Brown; Likely; W/R/T Burden; Pineiro; Vikings.
Bench: Tucker, Corum, Miller, Allen, Kamara, Montgomery (Q). IR 0 of 2. Pitts claim (drop Kamara) still pending for Oct 21.
Only the flex call and the kicker remain (see below).

**To-do (before Thu kickoff):** ~~RB Miller → Gordon, Corum → Brown, WR Tucker → St. Brown~~ (done 10/20). **W/R/T Burden vs. Corum: decide Thu Oct 22 afternoon** (user, 2026-10-20). Check CHI's Wed/Thu practice
reports and any coach or beat-reporter comment on Burden's Wk6 snap drop (39% vs. ~65%). A clear explanation (a planned rotation, game
script, a one-off) → **start Burden** (FLEX 42, the better usage). Still unexplained or a new limitation → **start Corum** (FLEX 50,
later-kickoff rule). Burden locks at the NE-CHI kickoff Thursday night, so decide before then.

**Kicker update (2026-10-21, Wed):** McPherson was claimed by Queen, so the retry is **dropped**. FA kickers by ECR (updated 10/21):
**Ryan Fitzgerald K7** (CAR vs. TB, Sun, range 5-9), Santos K9 (CHI, Thu), Gay K10 (LV, Sun), Bates K11 (DET), Pineiro K13 (ours).
**Plan: add Fitzgerald, drop Pineiro.** He's the top FA by ECR, plays Sunday so he can still be swapped late, and CAR has no Wk8 bye
(Pineiro's SF does). Fitzgerald wasn't in the 10/20 fallback list because that list was built from the earlier ECR pull. Fallbacks if he's
gone: Santos (before Thursday's kickoff), then Gay.

**Roster check (2026-10-21, `get-matchup 7`):** Fitzgerald added and Pineiro dropped. **The Pitts claim went through** (Kamara dropped),
so that to-do is **done**. **Issue found: the K slot is empty.** Fitzgerald is on the BN. He has to be moved to K before CAR's Sunday kickoff.
**Fixed (2026-10-21, re-verified `get-matchup 7`):** Fitzgerald is at K.

### Flex decision (2026-10-21, Wed): start Burden

- **Final CHI injury report is out** (a TNF team's Wednesday report is the final one). **Burden isn't on it.** Bears out: Monangai (RB),
  Sanborn (LB). Doubtful/Q: Edwards (LB). Patriots out: starting CB **Carlton Davis III** and two reserve CBs, so NE's secondary is thin.
- **The snap drop is still unexplained**, but it didn't cost production: 39% of snaps (30) and still **8 catches, 95 yards, team high**
  in the 31-23 win over ATL. No coach comment found on a rotation.
- **FLEX ECR updated 10/21: Burden FLEX45 (range 42-51) vs. Corum FLEX57 (46-82).** That's a 12-spot gap, **outside the ~10-spot coin-flip
  window**, so the flex rule says follow ECR, not the later kickoff. Corum's wide range also means low expert agreement.
- **Call: Burden stays at W/R/T** (already set). The original plan (unexplained → Corum) assumed a coin flip, and the ranks have since moved apart.
- Sources: [NBC Chicago, final Bears report](https://www.nbcchicago.com/news/local/the-chicago-bears-injury-report-has-been-released-ahead-of-patriots-game/4005619/),
  [Patriots.com Week 7 report](https://www.patriots.com/news/week-7-injury-report-patriots-at-bears),
  [SI, Wk6 snap observations](https://si.com/nfl/bears/onsi/kyler-gordon-s-playing-time-and-other-bears-snap-count-observations-from-week-6-win).

### Vegas lines (2026-10-21, Wed)

Implied total = total/2 ± spread/2. Books differ by a point or so; midpoints used.

| Our player(s) | Game | Spread / total | Our team's implied | Change vs. 10/6 look-ahead |
|---|---|---|---|---|
| Mahomes | KC at SEA (SNF) | SEA −2.5 / 42.5 | **KC 20.0** | new |
| St. Brown | GB at DET | DET −3.5 / 53.5 | **DET 28.5** | new (week's highest total) |
| Pickens | DAL at PHI (MNF) | DAL −4.5 / 44.5 | **DAL 24.5** | new |
| Corum (BN), Tucker (BN) | LAR at LV | LAR −4 / 47.5 | LAR 25.75, LV 21.75 | new |
| Brown | CIN at BAL | BAL −2.5 / 51 | **CIN 24.25** | about the same (24) |
| Gordon | MIA at NYJ | NYJ −5 / 39 | **MIA 17.0** | down from 19.5 |
| Likely | NYG at HOU | HOU −9.5 / 43.25 | **NYG 16.9** | down from 19 |
| Vikings DEF | IND at MIN | MIN −6.5 / 41.5 | **IND 17.5 (opponent)** | down from 22: good for our DEF |
| Fitzgerald | TB at CAR | CAR −3.25 / 44.5 | **CAR 23.9** | new |
| Burden | NE at CHI (TNF) | not found | — | already decided (start) |

**Changes: none.** Mahomes has the lowest QB-relevant total (KC 20.0), so free-agent QBs were checked: Stroud (QB9) has been rostered
since 10/20. The best free agents (Shough QB13, Rodgers QB14) rank below Mahomes (QB11), so keep him. **Gordon (MIA 17) vs. Corum (LAR 25.75):** the totals favor Corum,
but ECR re-pulled 10/22 still has Gordon RB21 vs. Corum RB24. That's 3 spots, the edge of the RB coin-flip window, so usage breaks it,
and usage is lopsided: Gordon 56-84% snaps, 9-18 carries vs. Corum 15-29%, 5-9 carries. **Keep Gordon.** Likely (NYG 16.9) is TE4 vs.
Pitts TE13, too wide a gap for the total to matter. Sources: [Complex](https://www.complex.com/bets/a/matt-burke/nfl-week-7-odds-point-spreads-totals),
[FantasyAlarm](https://www.fantasyalarm.com/articles/nfl/predictions/2026-nfl-week-7-picks-straight-up-odds-spreads-all-14-games/197488),
[SI DAL-PHI](https://www.si.com/betting/cowboys-vs-eagles-prediction-odds-spread-injuries-trends-for-nfl-week-7-2026),
[Fox Sports](https://www.foxsports.com/stories/nfl/2026-nfl-odds-week-7-lines-spreads-results-all-14-games),
[Sportsbook Review](https://www.sportsbookreview.com/picks/nfl/week-7-odds-betting-lines-2026/).

### Weather (2026-10-21, Wed; NWS hourly forecasts from api.weather.gov)

Outdoor games with a QB/WR/TE/K of ours. Domes skipped: LAR at LV, GB at DET, IND at MIN. NYG at HOU has a retractable roof. CIN at BAL and MIA at NYJ have only our RBs.

| Player | Game / stadium | Game-window forecast | Flag? |
|---|---|---|---|
| Burden | NE at CHI, Thu 7:15 pm CT, Soldier Field | 57-62°F, wind 5 mph ENE, 0% precip | No |
| Mahomes | KC at SEA, Sun 5:20 pm PT, Lumen Field | 50-54°F, wind 2-3 mph N, **26-33% chance of light rain** | No (light rain, low chance, calm) |
| Fitzgerald | TB at CAR, Sun, Bank of America Stadium | 60-67°F, **wind 9-12 mph NNE/NE**, 0% precip | No (under 15 mph) |
| Pickens | DAL at PHI, Mon night, Lincoln Financial Field | 56-65°F, wind 0-5 mph W, 0% precip | No |

**No weather flags.** The SEA and PHI forecasts are 4-5 days out, so take a quick look Saturday in case Seattle's rain chance or the
Carolina wind picks up (flag at wind over 15 mph or a high rain chance).

### Yahoo add/drop suggestions (2026-10-21, team page, probe script)

| Yahoo suggests | ECR (10/22) | Verdict |
|---|---|---|
| Add Malik Washington (MIA WR), drop Kendre Miller | Washington WR37 vs. Miller RB26 | **Pass.** Washington would be our WR5, behind Tucker (WR30), and never start. Miller is low value too, but his spot is earmarked for a QB add if the Tuten trade lands |
| Add Chris Godwin Jr. (TB WR), drop Kyle Pitts | Godwin WR46 vs. Pitts TE13 | **Pass.** Pitts is Likely's Wk8 bye cover, and Godwin is a bench WR at best |
| Add Jake Bates (DET K), drop Ryan Fitzgerald | Bates K11 vs. Fitzgerald K6 | **Pass.** ECR favors Fitzgerald |

Yahoo's suggestions run on Yahoo's own projections. We decide on ECR, so treat them as a list of names to check, not a signal.
Trade-suggestions tab: Yahoo Fantasy Plus (paid) only, apart from naming one team (Smokin Base Brian).

### To-do status (2026-10-21)

| Item | Status |
|---|---|
| Lineup swaps (Mahomes, Gordon/Brown, St. Brown, Vikings) | **Done** (verified 10/20) |
| Pitts claim (drop Kamara) | **Done** (won 10/21) |
| McPherson re-add | **Dropped**: claimed by Queen. Replaced by Fitzgerald |
| Add a kicker, drop Pineiro (also covers Pineiro's Wk8 bye) | **Done**: Fitzgerald at K (10/21) |
| Burden vs. Corum flex | **Done 10/21: start Burden** (see the flex decision below) |
| Vegas lines: KC@SEA, LAR@LV, DAL@PHI, GB@DET | **Done 10/21**: no lineup changes (see Vegas lines) |
| Weather: KC@SEA (Mahomes), DAL@PHI (Pickens), plus CAR (Fitzgerald), CHI (Burden) | **Checked 10/21: no flags.** Quick recheck Sat (SEA rain, CAR wind) |
| Friday injury reports for starters | **Wed check done 10/21** (no tags; Mahomes full). **Final reports → Fri** (Pickens' DAL plays Mon, so his final comes Sat) |
| Trade: Mahomes deal | **Sent 10/21 (pending, trade id 12).** If accepted: add Rodgers, drop Miller, start Rodgers. Was: send **#11 re-pitch Mahomes ↔ Tuten (Dusty)** now. Dusty cut Cousins, and Lamar isn't practicing. If accepted before Sunday: add Rodgers (QB14), drop Miller, start Rodgers. #19 Warren = fallback after Wk7. Stroud is no longer available (Maria). See `trades.md` |
| Wk8 byes: Likely (Pitts covers), Pineiro (gone), Miller (bench), Montgomery (out anyway) | **Covered**. Nothing else needed |

### Trades

None pending. Top candidate from today's scan (`trades.md`, post-Wk6 re-check): **#19 Mahomes ↔ Jaylen Warren (Knights)**: favors us, the
most plausible Mahomes deal. **Timing caveat:** if it's accepted, Mahomes leaves mid-week (2-day veto window). Then add C.J. Stroud
(QB10, HOU vs. NYG) and drop Kamara (RB27, 5th RB, Wk8 bye). Send now if you want it done before Sunday; otherwise hold it until after Wk7.

### Challenge: Gronk Memorial

Rule: "Starting TE whose receiving yardage is closest to 69 (over or under)." Our TE is Likely (94 and 99 yds the last two weeks). No lineup
impact; a TE is in the slot either way.

### Open to-dos (from `week-06.md`)

| Item | Status |
|---|---|
| Friday 10/16 checklist (Montgomery IR, add WR, Kamara watch) | **Done** (10/16-10/18, verified `get-matchup 6`) |
| "Still to do: Sunday weather" (Pickens/Likely/Pineiro) | **Dropped**: games are played; no weather issue was noted |
| "Still to do: send #17 Sunday night" | **Dropped 2026-10-20**: RB is healthy again, Maria is our Wk7 opponent (`trades.md`) |
| Waiver scan: "Mon/Tue after Wk6, drop Chiefs DEF; add Strange as Likely's Wk8 cover" | **Carried over → Pitts** (Strange went to Queen 10/17); move #1 above |
| Waiver scan: "drop one K (Pineiro vs. McPherson)" | **Done differently**: McPherson dropped 10/18 for Miller. Now move #2 above (re-add McPherson for Pineiro) |
| Post-game hand-off: Burden's snaps | **Done**: no cause found; benched this week on the flex rule anyway. Recheck the CHI report Wed |
| Post-game hand-off: Mahomes spare after Wk7 | **Carried over**: #19 decision (send now / after Wk7), user's call |

## Pre-game check #2 (2026-10-21, Wed evening; `pre-game-check`, later check, so first-of-week items skipped)

Scripts (one at a time): `get-matchup 7`, `get-alerts 7 2`, `run-challenge 7`, `fantasypros-ecr.js` (10/22, 16-18 experts) all worked,
after reinstalling Playwright's Chromium (`npx playwright install chromium`). The browser binary went missing after the 10/21 dependency bump.
Waiver priority 8, IR 0 of 2, no pending claims. **Pending: trade id 12 (#11 Mahomes ↔ Tuten, Dusty)**, still unanswered.

**Lineup: confirmed, no changes.** Mahomes; Gordon, Brown; Pickens, St. Brown; Likely; W/R/T Burden; K Fitzgerald; DEF Vikings.
ECR moves since this morning: Mahomes QB11 → **QB12** (Rodgers QB13, so the Wk7 cost of the trade is now 1 spot), Pickens WR14 → **WR16**
(range 14-20; Tucker WR30, so no change), Vikings DST1 → **DST2**, Fitzgerald K6, Burden FLEX45 vs. Corum FLEX57 (gap unchanged at 12,
keep Burden). Gordon RB21 vs. Corum RB24 vs. Miller RB26: unchanged, keep Gordon (usage).

**Health:** no Yahoo tags on any starter. Montgomery (Q) is on BN, not IR, so nothing blocks adds. Injury cache from earlier today is
still fresh. Friday finals still to come.

**Alert flags (`get-alerts`):** all of ours are "adding" (Vikings, Miller, Tucker, Pitts, Gordon, Corum): normal waiver churn, no concern.
Opponent: **Patriots DEF, 76k drops.** That's Maria's DEF, and it's normal weekly DEF streaming. Their opponent is CHI (Burden), which is a
small plus for us if anything. Maria's other moves: added Stroud (on her bench), dropped Hurts (IR) and Grupe (K, IR).

**Challenge (Gronk Memorial):** TE receiving yards closest to 69. Field: Kelce (Q), Kittle, LaPorta, Kraft, Fannin, Andrews,
**Likely** (ours), Bowers (Q), T. Warren (Q), McBride. No points yet.

**To-do status (check #2):**

| Item | Status |
|---|---|
| Trade #11 (id 12) | **Carried over**: pending. If accepted before Sunday: add Rodgers (QB13), drop Miller, start Rodgers. If Lamar practices fully Thu/Fri, expect a decline; #19 Warren after Wk7 |
| Friday injury reports (Pickens' final is Sat) | **Carried over → Fri 10/23 / Sat 10/24** |
| Weather recheck (SEA rain, CAR wind) | **Carried over → Sat 10/24** |
| Pickens trade watch (NFL deadline Nov 10) | **Carried over → recheck before each lineup lock** |
| Everything else in the 10/21 to-do table | **Done** (unchanged) |

## Pre-game check #3 (2026-10-22, Thu before TNF; later check, so first-of-week items skipped)

Scripts (one at a time): `get-alerts 7 2` (earlier today), `get-matchup 7`. Both worked. `run-challenge 7` skipped: no Wk7 games played yet, and the rule is known.
No pending claims or trades. **Trade id 12 (#11 Mahomes ↔ Tuten) was rejected 10/22** (`trades.md` updated; don't re-pitch).

**Lineup: confirmed, no changes.** Mahomes; Gordon, Brown; Pickens, St. Brown; Likely; W/R/T Burden; K Fitzgerald; DEF Vikings.

**New tag: Pickens Q (shoulder).** He was limited in DAL's first practice (Thu, for a Monday game). ESPN's Todd Archer says it isn't expected to keep him
out. He's been icing the shoulder after the last two games. **Keep starting him for now.** Since DAL plays Monday night, **decide by Sat/before
Sunday's kickoff**: every bench option (Tucker WR30, Corum) plays Sunday and locks then. Sat final report → Q with full/limited Fri-Sat and
"expected to play" = start Pickens. Doubtful/Out, or DNP Fri-Sat = start **Tucker**.
Montgomery Q → **D** (bench; already out-expected, HOU Wk8 bye). Burden: no tag, not on CHI's final report (10/21), starts tonight.

**To-do status (check #3):**

| Item | Status |
|---|---|
| Trade #11 (id 12) | **Done: rejected 10/22.** No Rodgers add needed. Mahomes starts Wk7 |
| Pickens shoulder (Q) | **New → Sat 10/24** final DAL report; swap to Tucker before Sunday kickoff if Doubtful/Out/DNP |
| Friday injury reports (Pickens' final is Sat) | **Carried over → Fri 10/23 / Sat 10/24** |
| Weather recheck (SEA rain, CAR wind) | **Carried over → Sat 10/24** |
| Pickens trade watch (NFL deadline Nov 10) | **Carried over → recheck before each lineup lock** |
| #19 Mahomes ↔ Warren (Knights) | **Carried over → after Wk7** (now the only live Mahomes idea) |

## Pre-game check #4 (2026-10-24, Sat: Pickens final report and weather)

**Pickens: no injury designation** on DAL's Saturday final report (limited Thu, **full Fri and Sat**). He told reporters the shoulder
won't be an issue Monday. **Start him; no swap to Tucker.** Game context: PHI rules out WR DeVonta Smith; Barkley is Q. One low-tier
source says CeeDee Lamb is out with an ankle injury, with no official designation found: **Unverified**. If true, more targets for Pickens.

**Weather recheck (NWS hourly, 2026-10-24):** no flags.
- KC at SEA (Mahomes, 5:20 pm PT): 54-55°F, wind 2 mph, 32-35% chance of light rain early, then dry. Same as Wednesday.
- TB at CAR (Fitzgerald): sunny, 63-70°F, wind 10-12 mph NE, under the 15 mph kicker flag.

**Lineup: confirmed, no changes.** Mahomes; Gordon, Brown; Pickens, St. Brown; Likely; W/R/T Burden; K Fitzgerald; DEF Vikings.

| Item | Status |
|---|---|
| Pickens shoulder (Q) | **Done:** no designation on the Sat final report; starts |
| Friday/Saturday injury reports | **Done** |
| Weather recheck (SEA rain, CAR wind) | **Done:** no flags |
| Pickens trade watch (NFL deadline Nov 10) | **Carried over → recheck before each lineup lock** |
| #19 Mahomes ↔ Warren (Knights) | **Carried over → Tue 10/27** (playoff odds: worth +10 to +16 points, `season-lessons.md`) |

## Pre-game check #5 (2026-10-24, Sat night; later check)

Scripts (one at a time): `get-matchup 7`, `get-alerts 7 1`, `fantasypros-ecr.js` (updated 10/25, 21-23 experts), `get-free-agents QB`.
All worked. No pending claims or trades. Waiver priority 8, IR 0 of 2. Burden scored **21.7** on TNF.

**New: Montgomery's Yahoo tag is now O**, so he's IR-eligible again. Moving him to IR opens a real bench spot.

**New: Mahomes slid to QB15** (range 11-25, std 2.94). He was QB11-12 earlier in the week. Free agents now ahead of him: **Aaron Rodgers QB12**
(PIT at NO, range 12-18) and Shough QB13. PIT at NO is in Paris, **Sun 9:30 am ET / 6:30 am PT**, PIT −2.5 / 44.5 → **PIT 23.5** vs. **KC 20.0**.
ECR and the implied total both point to Rodgers. There's no QB coin-flip window in `rules.md`; the rule is ECR first, with Vegas.
**Recommendation (user's call): Montgomery → IR, add Rodgers (FA, no drop needed), start Rodgers, Mahomes to BN.** It's a small edge
(~3 spots), but it costs nothing: Allen returns Wk8 and Rodgers can be dropped then. Downsides: Mahomes has the higher ceiling, and the move
gives up flexibility because Rodgers locks at 6:30 am PT. **It must be done before then.** Skip it and keep Mahomes if that's inconvenient.
Reminder: when Montgomery's tag drops back to Q, move him IR → BN before any add (Error #845).

**Rest of the lineup: confirmed** (ECR 10/25): Gordon RB19 (Corum RB29, Miller RB28), Brown RB15, St. Brown WR3, Pickens WR19 (Tucker WR30),
Likely TE5 (Pitts TE11), Fitzgerald K7, Vikings DST2. No Yahoo tags on any starter.

**Alert flags:** ours (Miller, Tucker) are "adding", which is normal churn. Maria added the Panthers DEF (vs. TB, where Fitzgerald kicks for CAR): normal
DEF streaming. Her Puka (Q) is starting; Barkley (Q) is on her bench. League: Knights added Malik Washington.

| Item | Status |
|---|---|
| QB: Rodgers over Mahomes | **Done 10/24** (verified `get-matchup 7`): Montgomery IR (IR 1 of 2), Rodgers added and at QB, Mahomes BN. Drop Rodgers when Allen returns Wk8; move Montgomery IR → BN if his tag drops to Q |
| Pickens trade watch (NFL deadline Nov 10) | **Carried over → recheck before MNF lock** (no news since check #4) |
| #19 Mahomes ↔ Warren (Knights) | **Sent 10/24, pending (trade id 13)** ( Mahomes is benched, so a deal costs nothing this week). See `trades.md`, Sat-night re-check |

**Final pre-lock note (2026-10-24, late):** the user is away Sunday (sailing), so no late swaps. No Sunday starter has a tag, so no hedge is
needed. Pickens (MNF) can still be checked Monday if the user is free.

## Pre-game check #6 (2026-10-26, Mon before MNF; later check)

Auth refreshed by the user. Scripts (one at a time): `get-matchup 7`, `get-alerts 7 3`, `run-challenge 7`. All worked.

**Score: us 92.28, Maria 114.12, and Maria is done** (Barkley on her bench). **Pickens (DAL at PHI) is our last player and needs 21.84+ to win.**
No swap is possible: every bench player has played except Allen (bye). Pickens has no Yahoo tag. Searches found no new news on him.
**The QB swap paid off: Rodgers 13.08 vs. Mahomes 7.0 (+6.08).** Tucker scored 18.8 and Corum 16.6 on the bench. Grade those in post-game.

**New tag: St. Brown Q** (19.7 pts; the cause wasn't found in tonight's search). Hand-off to Tuesday's Wk8 check.

**Challenge (Gronk, TE yards closest to 69):** Likely scored 2.2 pts, so we're out. Known yards: Kittle 88, Kelce 44, Andrews 23. Kraft, Bowers, Fannin
and McBride are missing yardage in the scrape. Settle it in post-game.

**Trades:** #19 **rejected** (see `trades.md`). Dusty added Cousins, so the Tuten fallback is dead too.

| Item | Status |
|---|---|
| #19 Mahomes ↔ Warren | **Done: rejected 10/26** |
| Pickens trade watch | **Done for Wk7:** still on DAL, no tag. Recheck Wk8 (NFL deadline Nov 10) |
| Mahomes trade | **Carried over → Tue 10/27** first Wk8 check |
| St. Brown Q | **New → Tue 10/27** |
| Drop Rodgers when Allen returns | **Carried over → Tue 10/27** |

## Post-game review (2026-10-26, Mon night; `post-game-check`)

Data: `get-matchup 7`, `run-challenge 7`, `get-alerts 8 7`, Sleeper Wks 4-7, `grade-league-decisions 7` + `--summary`, `playoff-odds 7`.
All live and final (pre-stat-correction). No questions needed. `get-scoreboard` was skipped: `run-challenge` already returns every matchup score.
Sleeper doesn't have MNF snap counts yet (Pickens).

**Result: L 105.98 – 114.12 vs. 4th Qtr Maria. We're 2-5** (798.74 PF, 114.1/game, 3rd-best per game). Burden 21.7, St. Brown 19.7 (153 yds),
Gordon 16.8, Pickens 13.7, Rodgers 13.08, Vikings 10, Brown 7.8, Likely 2.2, Fitzgerald 1. Bench: **Tucker 18.8, Corum 16.6**, Pitts 10.7,
Mahomes 7.0, Miller 4.3. Maria: J. Williams 23.6, Puka 17.8, Kyren 17.1, Stroud 16.52, Reichard 13, Fannin 10.1; bench Nix 26.28, Stafford 18.5, Barkley 14.1.

**Recap.** Maria brought a QB room deep enough to bench 26 points of Bo Nix and still win, which is either genius or a cry for help.
We answered with Luther Burden's 130-yard Thursday and Amon-Ra's 153, then sent Isaiah Likely out to catch two balls for 12 yards in
Gronk Memorial week, a tribute so far from 69 that Gronk would file a complaint. Ryan Fitzgerald kicked one point, which is technically
better than zero. The bench (Tucker 18.8, Corum 16.6) would have won it, and nobody ranked a single one of them over a starter.
Pickens needed 22 on Monday night and gave us 13.7 with a touchdown: enough to look respectable, not enough to make it close.

### Decision scorecard (graded on what we knew at decision time)

| # | Decision (when) | What we knew then | Outcome vs. alternative | Cell | Controllable? |
|---|---|---|---|---|---|
| 1 | Gordon (RB21) over Corum (RB22-24) at RB (10/20, kept 10/21) | RB coin flip (~3 spots); usage lopsided for Gordon (56-84% snaps vs. 15-29%) | 16.8 vs. 16.6 (+0.2). Ex-TD 10.8 vs. 10.6 | **Right call, paid off** | Yes |
| 2 | Chase Brown (RB15) at RB (10/20) | 14+ spots ahead of every bench RB | 7.8 vs. Corum 16.6 (**−8.8**). Ex-TD 7.8 vs. 10.6. Corum jumped to 44% snaps / 17 carries; nothing before lock pointed to it | **Right call, bad luck** | Pick yes; Corum's role spike no |
| 3 | St. Brown (WR5) over Tucker (WR30) (10/20) | Clear ECR gap | 19.7 vs. 18.8 (+0.9) | **Right call, paid off** | Yes |
| 4 | Pickens (WR14-19, Q → cleared Sat) over Tucker (WR30) (10/22-10/24) | Limited Thu, full Fri/Sat, no designation; 11-spot ECR gap | 13.7 vs. 18.8 (**−5.1**). Ex-TD 7.7 vs. 12.8 | **Right call, bad luck** | Pick yes; outcome no |
| 5 | Likely (TE4-5) over Pitts (TE11-13) | Gap 6+, outside the TE window; targets 13/11 vs. 6/7 | 2.2 vs. 10.7 (**−8.5**). Ex-TD 2.2 vs. 4.7. Likely saw 4 targets after 11-13 | **Right call, bad luck** | Pick yes; outcome no |
| 6 | Burden at W/R/T over Corum (10/21) | FLEX45 vs. 57, outside the 10-spot window; clean injury report | 21.7 vs. 16.6 (+5.1) | **Right call, paid off** | Yes |
| 7 | Drop Chiefs DEF; Vikings (DST1-2) at DEF (10/20) | DST1, IND implied 17.5 | Vikings 10 (DEF avg 4.4) | **Right call, paid off** | Mostly chance in size |
| 8 | Claim Pitts, drop Kamara (10/20) | Likely's Wk8 bye cover; Kamara RB27, NO bye Wk8 | Pitts 10.7 on our bench; Kamara 9.7 elsewhere; no Wk7 cost | **Right call, paid off** (pays off in Wk8) | Yes |
| 9 | Add Fitzgerald (K6-7), drop Pineiro (K13) after McPherson was claimed (10/21) | Top FA kicker by ECR; covers Pineiro's Wk8 bye | 1 vs. Pineiro 1 (push). McPherson 5 | **Right call, bad luck** (kickers ~random: 45% league-wide) | Pick yes; outcome no |
| 10 | Re-pitch #11 Mahomes ↔ Tuten (10/21) | Lamar not practicing; Dusty cut Cousins | Rejected 10/22; no cost | **Right call** (no result) | Yes |
| 11 | **Late QB swap: Montgomery → IR, add Rodgers (QB12), bench Mahomes (QB15)** (10/24, Sat night) | ECR re-pulled 10/25 had Mahomes 11 → 15; PIT 23.5 vs. KC 20.0 implied | 13.08 vs. 7.0 (**+6.08**) | **Right call, paid off** | Yes |
| 12 | Check #4 (10/24, Sat) confirmed the lineup on **10/22 ECR** | Ranks were 2 days old; Mahomes had already slid | Caught 30 min later by check #5's re-pull. Without it, −6.08 | **Wrong call, got away with it** | Yes, a process gap |
| 13 | Send #19 Mahomes ↔ Warren Sat night, not earlier (10/20 → 10/24) | `season-lessons.md` said move fast (+10-16 playoff odds); held as "after Wk7" | Rejected 10/26. Nothing suggests an earlier send changes the answer | **Right call** (no result; timing was the user's call) | Yes |

### Controllable vs. chance

- **Our side:** the hindsight-best lineup was **+22.4** (Corum for Brown +8.8, Pitts for Likely +8.5, Tucker for Pickens +5.1) → 128.38.
  **The gap we could have known about: 0.** The grader finds **no swaps ECR would have made on our side** (`grade-league-decisions`).
  None of the three is inside a coin-flip window: Brown vs. Corum 14 spots, Likely vs. Pitts 6, Pickens vs. Tucker 11.
- **Smallest flip:** either Corum for Brown (+8.8) or Pitts for Likely (+8.5) alone. **Both chance** (against ECR, beyond the windows).
- **Their side:** Maria's two calls against ECR netted her about +0.5 (Barkley over Marks would have gained her 5.5; Panthers over Patriots gained her 6). **If both teams followed ECR: L by 7.6.**
  Nix's 26.28 on her bench was ECR-correct (QB14 vs. Stroud QB7). So the loss didn't come from her mistakes either.
- **What it came down to:** Likely's quietest game of the season (4 targets), Brown's 7.8 on 75% of snaps, Fitzgerald's 1, and a Corum TD on the
  bench. The one late call we controlled (Rodgers) gained 6.08; without it we lose by 14.2.

### Lessons learned and proposed process updates

1. **Proposed (process): re-pull ECR at every pre-game check before confirming the lineup.** Evidence: Wk7 check #4 confirmed the lineup on
   10/22 ranks; Mahomes had slid QB12 → QB15 by then, and check #5's re-pull found +6.08. n=1, but it's free and closes a clear gap.
   Wording for `pre-game-check` Step 4 (the lineup bullet): *"Re-pull FantasyPros ECR (`fantasypros-ecr.js`) at every check, not just the
   first. Never confirm a lineup on ranks more than ~24h old, and re-rank each slot's best bench or free-agent alternative."*
   Scope: **all seasons** (Structural: it's about how ranks are used, not a 2026 finding). Recommendation: **change now**.
   **Applied 2026-10-26 (user approved):** added to `pre-game-check` Step 4 and `methodology/rules.md` Rule 1.
2. **No start/sit rule changes.** Every lineup call followed ECR. The three bad results were all beyond the windows, and two were TD-driven.
3. **Watch: a QB window.** League-wide, QB pairs ≤3 spots apart: the favorite won 5 of 7 (71%); across-team QB comparisons 57% (n=315). Our Rodgers
   call at 3 spots paid off. Not enough to set a window yet; keep "follow ECR at QB" as is. **Watch.**
4. **Watch, unchanged: the TE item.** The TE favorite won 12 of 24 at >5 spots (50%) and 6 of 14 at ≤5 (43%). Likely vs. Pitts (gap 6) went to the
   lower-ranked TE this week. Still ~50% everywhere; decide at Wk10 per the checklist.
5. **Watch: kickers.** The better-ranked kicker scored more in 45% of 285 pairs. Fitzgerald (K7) scored 1. Promoting "kickers are
   interchangeable" is due for a decision at Wk10.
6. **Scouting:** 19 hits, 19 misses, 1 push (50%) in a partial first week. Too small to change anything.

### Challenge: Gronk Memorial (starting TE whose receiving yards are closest to 69)

**Winner: Brock Bowers, 73 yds (4 off): Dusty Bottoms.** Then Kittle 88 (19), Kraft 48 (21), Fannin 91 (22), Kelce 44 (25), McBride 111 (42),
Andrews 23 (46), LaPorta 18 (51), **Likely 12 (57): we were 9th of 10**; Warren (O) 0. Sleeper `rec_yd`, pre-stat-correction.

### Scouting accuracy (Wk7, partial)

19 hits / 19 misses / 1 push (50%). Best types: **lineup 4-1** and **injury 3-2**. Worst: **winner 2-4** and **weakness 4-5**. Biggest miss: **our own
forecast** (us ~127, actual 105.98, and "we win"). Also missed: Dusty over Gospel, Brigid over Russini.

### Hand-offs to pre-game

- St. Brown is tagged Q after Wk7 (153 yds; cause not found). Check before Wk8.
- Allen is back: drop Rodgers. Move Montgomery IR → BN if his tag drops to Q (Error #845).
- Likely's Wk8 bye: Pitts starts at TE.
- Corum hit 44% of snaps and 17 carries (vs. 15-29%). Check for a role change in the Wk8 ranks.
- Mahomes market: #19 rejected and Dusty has Cousins. Re-scan at the Wk8 first check.
- Pickens' Wk7 snaps: not in Sleeper yet.

## Other-team analysis

Moved 2026-10-23 to `scouting/week-07.md` (all 9 other teams, graded in `reference/scouting-accuracy.md`).

## Injury/Availability Report (cached)

| Player | Status | Note | Checked | Source |
|---|---|---|---|---|
| Whole roster | No Yahoo tags except Montgomery (Q, on IR) | Practice reports not out yet (Tue) | 2026-10-20 | `get-matchup 7` |
| Isaiah Likely | Healthy | Recently returned, game 3 of 3 (knee/groin soft tissue) → Medium | 2026-10-20 | week-05/06 caches |
| Luther Burden III | No injury report found | 39% snaps Wk6 vs. 65% Wks 3-5 | 2026-10-20 | search (no 2026 result) |
| Whole roster (Wed recheck) | No Yahoo tags except Montgomery (Q) | Wednesday reports are out for Sunday teams; Friday finals aren't yet | 2026-10-21 | `get-matchup 7` |
| Patrick Mahomes | **Full practice Wed** (knee, listed as maintenance) | Low tier. KC's weapons are thinner: WR Rashee Rice (hamstring) DNP, Kelce (ankle) limited, RT Jaylon Moore (concussion) DNP, LT Simmons DNP (non-injury). Watch Fri | 2026-10-21 | [Seahawks.com](https://www.seahawks.com/news/2026-week-7-injury-report-chiefs-at-seahawks), [Arrowhead Pride](https://www.arrowheadpride.com/kansas-city-chiefs-injuries/213789/chiefs-seahawks-week-7-wednesday-injury-report-josh-simmons-misses-practice) |
| Chase Brown (game context) | No tag | BAL QB Lamar Jackson (ankle) still not practicing; a backup QB for BAL could mean a more run-heavy CIN script | 2026-10-21 | [CBS Sports](https://www.cbssports.com/nfl/news/nfl-week-7-injury-report-ravens-lamar-jackson-jets-breece-hall/) |
| George Pickens | Healthy; no tag | Called out for lack of effort after the Wk6 GB loss; Schottenheimer said it's on the staff to involve him more. Trade-candidate talk (ESPN's Solak; Jerry Jones open to it), NFL deadline Nov 10. Media noise, not a role change: 11 targets in Wk6, ECR WR14. Keep starting him; recheck for a trade before each lineup lock | 2026-10-21 | [Yahoo](https://sports.yahoo.com/articles/cowboys-wr-george-pickens-called-003839630.html), [Athlon](https://athlonsports.com/nfl/trending/cowboys-brian-schottenheimer-breaks-silence-on-george-pickens-problem) |
| George Pickens (Thu) | **Q, shoulder; limited Thu** (DAL's first practice for a MNF game) | Not expected to keep him out (ESPN's Archer); has iced it after the last two games. Two more practices before the Sat final report | 2026-10-22 | [NBC Sports/PFT](https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/george-pickens-limited-in-thursdays-practice-with-shoulder-injury), [RotoWire](https://www.rotowire.com/football/headlines/george-pickens-injury-dealing-with-shoulder-injury-643793) |
| George Pickens (Sat final) | **No designation**; full practice Fri and Sat | Says the shoulder won't be an issue Mon. CeeDee Lamb reportedly out (ankle), Unverified (low-tier source only) | 2026-10-24 | [PFT](https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/wr-george-pickens-cb-joey-porter-jr-have-no-injury-designation), [Yahoo](https://sports.yahoo.com/articles/cowboys-injuries-tyler-guyton-george-220017533.html), [Blogging the Boys](https://www.bloggingtheboys.com/dallas-cowboys-injuries/223758/injuries-demarvion-overshow-cobie-durant-play-eagles-game), [Hot Takes](https://hottakes.com/articles/george-pickens-clears-injury-report-leaving-cowboys-fans-to-worry-about-632c3f5a-d79b-4173-b3df-67e592bd3ccb) |
| Patrick Mahomes (game context) | Full practice all week (knee, maintenance) | ECR fell to QB15 by 10/25. KC Wed: Rice (hamstring) DNP, Kelce (ankle) limited; Friday designations not found | 2026-10-24 | [Chiefs.com](https://www.chiefs.com/news/week-7-injury-report-chiefs-vs-seahawks-2026) |
| Aaron Rodgers (FA candidate) | No injury listing found | PIT at NO (Paris, 9:30 am ET), PIT −2.5 / 44.5 | 2026-10-24 | [SI](https://www.si.com/betting/steelers-vs-saints-prediction-odds-spread-injuries-trends-for-nfl-week-7-2026), [Saints.com](https://www.neworleanssaints.com/news/injury-report-pittsburgh-steelers-vs-new-orleans-saints-2026-nfl-week-7-wednesday) |
| David Montgomery | Yahoo tag **O** (was D) | IR-eligible again | 2026-10-24 | `get-matchup 7` |
| David Montgomery | Groin, week-to-week; HOU bye Wk8 (Yahoo tag Q → **D** on 10/22) | Likely out Wk7, back Wk9 at the earliest | 2026-10-20 | [RotoBaller](https://www.rotoballer.com/?p=1963820) |
