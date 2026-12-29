# Season Lessons (cross-week audit)

A running audit of lineup decisions across the whole season, not one week at a time. For each loss,
it asks: **could we have known better at decision time, or was it random?** Started 2026-10-05 after
an 0-4 start. Update it in each `post-game-check`.

## Weeks 1-4 audit (2026-10-05)

Every loss so far would have flipped with **one** bench swap. The question is which swaps were
knowable.

| Wk | Margin | Swap that wins | Knowable at the time? | Why |
|---|---|---|---|---|
| 1 | −14.70 | Monangai (19.4) for Dowdle (3.1) | **No: random** | Monangai was officially doubtful (hyperextended knee, no clearance). Starting him would have been reckless. |
| 2 | −2.54 | McLaughlin (16.0) for Pineiro (5.0) | **No: random** | Pineiro was expected to play through illness, so swapping back was reasonable. Kicker scoring is noise. |
| 2 | | **Likely (5.8) for Pitts (2.0)**, wins by 1.3 | **Yes** | Wk1: Likely had 8 targets and 23.8 pts; Pitts had 1 target and 0 pts. Not compared in the notes. |
| 2 | | Monangai (6.8) for Montgomery (3.4) | No | Monangai still not cleared. |
| 3 | −6.90 | Burden (16.3) for McMillan (2.7) | **No: random** | Burden had 7.0 and 4.7 before. McMillan was coming off 100+ yards. No signal. |
| 4 | −1.46 | **Likely (10.1) for Sadiq (0.0)** | **Yes, by the current rules** (revised 2026-10-11 after the league replay; earlier: "close call, not clearly knowable") | Final Sunday ECR had Likely TE10 vs. Sadiq TE12, and targets favored Likely (11.3 vs. 8.3). Both signals agreed. |
| 4 | | **Gordon (17.0) for Montgomery (4.3)** | **No: leaned wrong on the info** (revised) | Wright returned as RB1, and MIA had the slate's lowest total (~14.75). Every agent rated Gordon's case Weak. |

**Verdict (revised 2026-10-11 after the league-wide replay, `league-replay-wk1-4.md`):** Wks 1 and 3 were
mostly bad luck. **Wk2 (Likely over Pitts, TE8 vs. TE17) and Wk4 (Likely over Sadiq, TE10 vs. TE12 with
more targets) were both knowable.** Each single swap would have won. Under the current rules, the Wk4
lineup wins (113.32 vs. 104.68). The Wk2 ECR lineup still loses by ~1, since ECR also swaps Stevenson in
at RB. *Earlier verdict (2026-10-05): Wk4 was "a close call where our lineup was the defensible pick."
That predated the archived Sunday ECR.* The original "2-2 with fixes" claim had hindsight bias. All-play is 16-20 (~1.8 expected wins), and points against is 4th-highest.

### Correction: mechanical backtest (2026-10-05, same night)

The "2-2 with the knowable fixes" verdict above has **hindsight bias**: it picked only the swaps that
worked. A mechanical backtest applied one usage rule to *every* RB/WR/TE slot in Wks 2-4, using only
the prior two weeks of Sleeper data and skipping uncleared players:

| Wk | Rule: opportunity (0.5×carries + 1.5×targets) | Rule: recent half-PPR pts | Actual RB/WR/TE/flex |
|---|---|---|---|
| 2 | 61.0 (−0.1) | 60.3 (−0.8) | 61.1 |
| 3 | 37.7 (−2.0) | 26.0 (−13.7) | 39.7 |
| 4 | 52.0 (−18.7) | 54.6 (−16.1) | 70.7 |

**Neither rule wins a single week, and both lose ground overall.** Usage applied blindly benched
McMillan (38.2 in Wk4). Averaging two weeks also missed Gordon's role change (0 → 17 carries).

**But the TE slot alone is different.** Likely over Pitts/Sadiq by usage gains +3.8 (Wk2), +1.3
(Wk3) and +10.1 (Wk4) = +15.2. That flips **Wk2 and Wk4**. So:
- **TE usage rule: supported.** TE targets have been sticky and predictive.
- **RB/WR usage rule: not supported yet** as a mechanical primary signal. Role *changes* (injury
  to a teammate, a depth-chart move) matter more than averages. Treat usage as one input alongside
  ECR and props, and test it in `source-accuracy.md`.
- Sample is 3 weeks. Re-run the backtest as weeks accumulate.

The attention check on the notes explains the TE miss. In Wk2, Pineiro's illness got 17 mentions and
Likely got 2. In Wk4, Likely got 13 mentions, but only one as a lineup option ("NYG vs. ARI. Bench.").
The rest treated him as a trade chip. **Once a player was labeled trade bait, the lineup analysis
stopped evaluating him.**

### Agent experiment: replaying Week 4 (2026-10-05)

Tested whether more AI viewpoints would have changed the Wk4 lineup. Both runs got the same fact
packet: only what was known Sunday morning before kickoff (Wks 1-3 usage from Sleeper, Vegas lines,
injury reports, depth charts). There were no Wk4 results, no web search, and no repo access. The model's
knowledge ends mid-2026, so it couldn't know the outcomes. FantasyPros ECR and Wk4 props weren't
available historically, so they're not in the packet.

| Run | Setup | Agents | ~Tokens | Lineup picked | Wk4 pts | Result |
|---|---|---|---|---|---|---|
| B | One bench advocate (honest case for each bench player) → fresh judge | 2 | ~100k | **Identical to ours** | 103.22 | Loss by 1.46 |
| A | One advocate per contested player (9) → fresh judge | 10 | ~500k | **Identical to ours** | 103.22 | Loss by 1.46 |

**Findings**
1. **Neither format found the winning swaps.** Every agent, including Gordon's and Likely's own
   advocates, rated their cases Weak or Moderate on the pre-game facts. So the Wk4 audit above was
   too harsh: on the information we had, our lineup was the consensus defensible call. **Wk4 was
   closer to bad luck than a mistake.**
2. **Run A cost 5× more for the same answer.** Advocates from the same model share blind spots, so
   nine advocates aren't nine independent opinions.
3. **Run A's judge was a good error-catcher.** It rejected 8 false or misleading advocate claims,
   including Sadiq's advocate saying Pitts (MNF) could replace him "if the back flares up early."
   That's impossible once Sadiq's game locks, and it's the same flawed hedge reasoning our own notes
   used. Checking claims has value even when it doesn't change the lineup.
4. **The missing ingredient was information, not viewpoints.** More agents re-arguing the same
   packet converge on the same answer. New signals (ECR, props) are the only way to add something.
5. Caveats: one week (n=1). The packet was written after the fact, so its framing could carry
   hindsight (e.g. "weight DvP lightly").

**Decision:** don't build per-player agents. If an agent is added, use one cheap judge-style
**claim checker** on the Saturday pass that verifies each recommendation's claims against the data.
Re-run the Run B format on future weeks once ECR and props are in the packet.

## League-wide grading: what it says about our lineup (2026-10-23, Wks 1-6)

From `grade-league-decisions.js` (521 pairs league-wide, 52 ours; `league-decisions.md`).

1. **Going against ECR likely cost us two wins.** We started the lower-ranked player 10 times, at a net cost of 17.9 points, and 9 of
   those came before the ECR-first rule (2026-10-11). Wk4: Sadiq (TE12, 0.0) over Likely (TE10, 10.1), lost by 1.46. Wk2: Pitts (TE17,
   2.0) over Likely (TE8, 5.8), lost by 2.54. Each single swap wins its game (matches the Wks 1-4 audit above), so we'd likely be 4-2,
   not 2-4.
2. **Since the rule, we've followed it.** One call against ECR in Wks 5-6 (Wk6 Miller RB30 over Kamara RB27), inside the RB window, so
   it's fine by our rules. Both weeks won. Too few weeks to call it proof, but nothing argues against the rule.
3. **Our roster behaves like the league's:** the ECR favorite won 34/51 of our pairs (67%) vs. 69% league-wide. No special rules needed.
4. **Our worst "followed ECR and lost" calls were random:** mostly Burden in Wk3 (WR36, 16.3) beating St. Brown, Pickens and McMillan
   from the bench. That's the "low-usage WR spikes from nowhere" case in "Accept as random." Don't chase it.
5. **TE rankings are shaky league-wide, but mostly not because of us.** Most upsets were other teams (Queen's Kraft lost to his own
   bench 4 times, Gospel's McBride twice to Loveland). Our TE lesson is the opposite: ECR was right about Likely over Pitts and we
   didn't listen. With Pitts covering in Wk8, a small TE gap should lean on health and targets, which the rules already say.

**What it can't tell us yet:** whether our rules beat ECR (since Wk5 we've mostly just followed it), and anything about roster moves
(dropping Stevenson and Marks); the grader only sees start/sit.
**Takeaway:** keep following ECR outside the coin-flip windows. The weekly grading decides whether the TE window widens; check at about Wk10.

## League-wide grading: what it says about trades (2026-10-24, Wks 1-6)

The grader tests start/sit calls, not trades, so it can't say whether a trade worked (that's the "how it played out" lines in
`trades.md`, too few so far). But the same data says three things about trades:

1. **Rankings are a fair way to value RBs, QBs and WRs in a trade, not TEs.** Outside the coin-flip windows the higher-ranked player
   outscored the other 74-76% of the time at RB, QB and FLEX and 68% at WR, but only 50% at TE (n=22, still a watch item). So "my RB
   ranks higher than yours" is solid ground; paying extra for a higher-ranked TE isn't. It backs keeping Pitts rather than selling on
   his rank, and not paying a premium for another team's TE (e.g. Russini's benched Kelce, TE6).
2. **Bench surplus shows who can trade.** Wk6 benches with starter-quality players (QB/TE top 12, RB top 24, WR top 30): Knights (Warren
   RB11, Allgeier RB22, D. Smith WR23), Gospel (Pierce, Downs, Loveland), Russini (Pollard, Metcalf, Kelce), Rayrays (Caleb Williams QB7,
   Shough QB10), us (Mahomes QB9); Brigid and Maria almost none. The Knights are the only team benching a starting RB, which makes them
   the right partner for #19. Rayrays has two spare QBs to sell, so Mahomes's value drops the longer #19 waits (backs Rule 3, move fast
   on QB trades). Brigid and Maria are buyers, not sellers.
3. **Managers differ in how closely they follow rankings.** Knights and Brigid never started a lower-ranked player in six weeks; Maria
   and Dusty did several times and lost ~20-24 points doing it. Thin evidence, but: pitch the Knights with rankings, and look for
   lopsided value with managers who trust their gut over the rankings.

**Suggestion (this season):** `trade-finder` now runs this bench-surplus check weekly on current rosters (step 3).

## League-wide grading: what it says about waivers (2026-10-24, Wks 1-6)

The grader only compares rostered players, so this is indirect. Re-cut by how deep the lower-ranked player was (outside the
coin-flip windows):

| Lower-ranked player | Beat the higher-ranked one |
|---|---|
| RB13-24 | 10 of 23 (43%) |
| RB25-36 | 13 of 59 (22%) |
| RB37+ | 4 of 32 (13%) |
| WR37+ | 24 of 78 (31%) |
| TE, top 12 or below | 11 of 22 (~50%) |

1. **Waiver RBs are bets on a role, not weekly points.** Most wire RBs rank RB37+ and beat a starter about one week in eight. Add
   them for upside (a handcuff, a backup one injury from the job), not as a fill-in starter. Fits Rule 3 (RBs are scarce).
2. **Waiver WRs pop more often.** A deep WR wins about one in three, so a bye-week WR pickup is a fair one-week gamble.
3. **A streamed TE may do about as well as a ranked one** (same n=22 TE watch item). It matters more to other teams than to us.

**What it can't tell us:** DEF (no pairs: teams roster one), K (5 pairs), and whether our own adds and drops worked. To fill that
gap, `post-game-check` now logs every add we make in `reference/waiver-log.md` (added 2026-10-24): his rank when added, his
points, the dropped player's points, and the best player left on the wire. DEF streaming gets its first real test there.

## League-wide grading: what it says about kickers (2026-10-24, Wks 1-6)

Every team starts one kicker and benches none, so the grader compares each week's 10 starting kickers with each other
(`league-decisions.md`, DEF and K section).

| Kicker's rank that week | Starters | Avg points |
|---|---|---|
| 1-5 | 26 | 8.0 |
| 6-12 | 20 | 10.9 |
| 13+ | 13 | 9.2 |

1. **Kicker rankings predicted nothing.** The better-ranked starter outscored the other only 40% of the time (101 of 250 pairs), worse
   than a coin flip, and the 6-12 tier outscored the top 5. With ~60 kickers that's most likely noise, not low-ranked kickers being better.
2. **Ours fit the pattern.** We started a top-3-ranked kicker in 5 of 6 weeks (Pineiro, McPherson) and averaged 6.8, below every tier.
   Not a mistake; the ranking just didn't help.
3. **Almost no bench data** (4 pairs), since no one carries two kickers, and the finding above says a second one wouldn't help.

**Takeaway:** spend nothing on kickers (suggestion 6 in "This season's rules"). The only kicker challenge (Wk3 "Scobee Snacks") is past.

## League-wide grading: what it says about QBs (2026-10-24, Wks 1-6)

Two views (`league-decisions.md`): starter vs. benched QB on the same team (32 pairs, 7 teams), and every two teams' starting QBs in
the same week (~60 starters).

1. **Within a team, follow the ranking.** The better-ranked QB won 24 of 32 (75%). Benched QBs are usually well behind the starter, so
   these gaps are big.
2. **Across teams, the rankings sort tiers but not close QBs.** Top-5 QBs averaged 22.4, 6-12 averaged 19.9, 13+ averaged 16.6. But the
   better-ranked QB won only 51% with a 1-3 spot gap, 56% at 4-8 and 59% at 9-15; only a 16+ gap was reliable (9 of 10). So the QB
   coin-flip window is likely much wider than the placeholder 3, maybe ~8-15. Watch item through ~Wk10.
3. **Going against the ranking worked 5 of 6 times (+11.8 points),** mostly Rayrays with two close QBs. Too few calls, mostly one
   manager: luck-sized, no rule change.
4. **Mahomes is wasted on our bench.** Allen outscored him 6 of 6 (Allen ranked 1-5 every week, 27.5 a game), so benching Mahomes cost
   nothing, but Mahomes scored 11.5-29.0 a week there: starter points for most teams. That's the strongest case for #19 (Mahomes ↔ Warren).
5. **Point 2 matters for trades:** a QB8 isn't much worse than a QB4 week to week, so QB-needy teams can get by with a mid-ranked QB, and
   with Rayrays selling two, Mahomes's price should be pitched on his season points, not his rank. Backs Rule 3 (move fast).
6. **Wk8:** Queen starts Herbert (ranked ~23-25 most weeks) with Purdy on bye. A plus for us.

## League-wide grading: what it says about RBs (2026-10-24, Wks 1-6)

Starter vs. benched RB on the same team, 127 pairs (`league-decisions.md`), by ECR gap:

| Gap | Better-ranked RB scored more | Excl. TDs |
|---|---|---|
| 1-3 | 3 of 9 (33%) | 5 of 9 (56%) |
| 4-8 | 7 of 16 (44%) | 8 of 16 (50%) |
| 9-15 | 13 of 19 (68%) | 14 of 19 (74%) |
| 16-30 | 50 of 62 (81%) | 53 of 62 (85%) |
| 31+ | 20 of 21 (95%) | 20 of 21 (95%) |

1. **Big gaps: RB ECR is the most reliable of any position. Close gaps: a coin flip, wider than our window.** Within 8 spots the
   better-ranked RB won only 10 of 25, so the RB window (Rule 1, ~3) looks closer to ~8. Same pattern as QB (window looks ~8-15) and
   FLEX (38% within 10, 61% at 11-25, 76% beyond). Small sample (25 pairs): watch item.
2. **TDs flip RB results often:** 23 of 127 pairs (18%) changed winner once TDs were removed. A close RB call lost to a TD is chance.
3. **Our RB2 is the real problem.** League-wide only 7 RB calls went against ECR in six weeks, and 4 were ours (Dowdle over Stevenson
   Wks 1-2, Marks over Stevenson Wk3, Miller over Kamara Wk6; ~9 points net cost). More telling: in those pairs we were choosing among
   RBs ranked 23-34 almost every week (RB2 starters ~8.7 a game), while a 10-team RB2 is about RB20. Without Jacobs we've picked between
   backups, and that's a coin flip whichever way we go.

**Takeaway:** fix RB2 with a better RB, not better start/sit calls. #19 (Mahomes ↔ Warren, ~RB11) is the clearest upgrade on the
roster: 15-20 spots better than what we've started, the size of gap where RB ranks become reliable. Waivers won't fix it (wire RBs at
RB37+ beat a starter ~13% of the time). Between two of our RBs within ~8 spots, call it a coin flip and break it on usage/role.

**Wk10 window check:** if close RB pairs (gap ≤8) are still near 50% after 10 weeks of league grading, propose widening the RB window in
Rule 1 from ~3 to ~8 (and the QB placeholder likewise, from the QB section above). Until then Rule 1 stays at ~3.

## League-wide grading: what it says about WRs (2026-10-24, Wks 1-6)

Starter vs. benched WR on the same team, 160 pairs (`league-decisions.md`), by ECR gap:

| Gap | Better-ranked WR scored more |
|---|---|
| 1-5 | 6 of 9 (67%) |
| 6-10 | 10 of 14 (71%) |
| 11-20 | 22 of 45 (49%) |
| 21-40 | 40 of 59 (68%) |
| 41+ | 29 of 33 (88%) |

1. **WR ECR is only reliable at big gaps.** The small 1-10 rows are noisy; read them together: within ~20 spots the better-ranked WR
   won 38 of 68 (56%). Only past ~20 does ECR clearly beat a coin flip, and even a top-12 favorite won just 72%.
2. **It isn't TDs.** Removing TDs changed the winner in only 8% of WR pairs (RB: 18%). The swings come from targets and big plays,
   which is also why wire WRs at WR37+ beat a starter about a third of the time (waivers section).
3. **Going against ECR broke about even, except benching a top-10 WR.** 11 calls league-wide (Russini 4, Gospel 2, Brian 2, Maria 2,
   Dusty 1; none ours). Maria benching Puka (WR7) in Wk4 cost ~21 points.
4. **Ours: right calls, noisy results.** We followed ECR every time. Pickens (ranked 7-16 in Wks 1-4) scored 4.3, 7.0, 11.7 and 8.5,
   and a lower-ranked bench WR (Burden or Tate) beat him in 4 of 5 pairs. That's point 1's noise, not a mistake.

**Takeaway:**
- **Lineup:** within ~10 WR spots, call it a coin flip and start the **later kickoff** (same tiebreak as FLEX) to keep options open.
  Never bench a top-10 WR on a hunch.
- **Trades:** WR rank is fuzzy within ~20 spots, so don't pay much to move up 10 at WR; 15-20 spots at RB is worth far more.
- **Waivers:** a deep WR is a fair one-week bye fill-in.

**Wk10 window check:** the grader's WR window is a placeholder 5, and Rule 1 has no WR window. If WR pairs within ~20 spots are still
near 55% after 10 weeks, propose a WR window (~10-20) in Rule 1, alongside the RB and QB checks above.

## League-wide grading: what it says about TEs (2026-10-24, Wks 1-6)

Starter vs. benched TE on the same team, 33 pairs across 7 teams (`league-decisions.md`), by ECR gap:

| Gap | Better-ranked TE scored more |
|---|---|
| 1-5 | 5 of 11 (45%) |
| 6-10 | 8 of 16 (50%) |
| 11-20 | 3 of 6 (50%) |

1. **Below the elite tier, TE ECR is a coin flip at every gap: 16 of 33 (48%).** Unlike RB and WR, it never pulls away within 20
   spots (almost no pair is further apart). Week to week, a TE5 and a TE20 look about the same.
2. **Elite TEs are the exception.** Bowers (ranked 1-3) won 4 of 4, McBride 2 of 4; top-3 TEs won 6 of 10. Small, but a true top TE
   separates and nobody else does.
3. **It isn't TDs.** Removing TDs changed only 1 of 33 results. TE weeks swing on targets: Loveland 0 and 0.8, Sadiq 0, Kraft 2.5,
   Pitts 1 and 2 were all ranked TEs.
4. **Ours: ~15 points lost going against ECR, all Wks 2-4.** Pitts over Likely Wks 2-3 (−3.8, −1.3), Sadiq over Likely Wk4 (−10.1,
   Sadiq 0). Given point 1 those were mostly coin flips lost, except Wk4: a rookie with no clear role. Since ECR-first we've started
   Likely (26.9 in Wk5).

**Takeaway:**
- **Lineup:** Rule 1's TE order (ECR, then targets within ~5) is right in spirit, but nearly every non-elite TE call is a toss-up, so
  lean on targets and health, not the size of the ECR gap. Wk8: Pitts covering Likely's bye costs less than his rank suggests.
- **Trades:** don't pay for a TE upgrade unless it's a true top 3. TE12 to TE6 buys almost nothing week to week (e.g. Russini's
  benched Kelce). Suggestion 4 below is softened to match.
- **Wk10 window check:** this is the existing TE watch item. If non-elite TE pairs are still near 50% at any gap after 10 weeks,
  propose in Rule 1: "TE outside the top 3: treat every call as a toss-up; decide on targets, then health tier."

## League-wide grading: what it says about FLEX (2026-10-24, Wks 1-6)

FLEX starter vs. eligible bench player, 154 pairs (`league-decisions.md`), positions mapped from Sleeper.

| FLEX ECR gap | Better-ranked player scored more |
|---|---|
| 1-10 | 5 of 13 (38%) |
| 11-25 | 14 of 23 (61%) |
| 26+ | 90 of 118 (76%) |

| RB vs. WR call, FLEX ECR preferred... | ...and he scored more |
|---|---|
| the RB | 26 of 36 (72%) |
| the WR | 16 of 30 (53%) |

1. **The FLEX window is right at ~10, and 11-25 is only a bit better than a coin flip.** Same pattern as every position.
2. **FLEX ECR overrates WRs against RBs in this league.** In RB-vs-WR pairs the RB outscored the WR 40 of 66 (61%) regardless of rank;
   RBs started at FLEX averaged 14.8, WRs 10.5. Likely cause (a guess, not shown by the data): this is half-PPR, and FLEX ECR may lean
   toward full-PPR value, where WR catches count more.
3. **Not TDs:** removing TDs changed only 13 of 154 results (8%). RBs win on volume.
4. **Ours:** a WR at FLEX every week (McMillan Wks 1-4, FLEX 31-42; Burden Wks 5-6, FLEX 45-49), 13.7 a game but ~10 median
   (McMillan's 38.2 in Wk4 lifts it). That fit our roster, since our RB options were RB23-34. Our two against-ECR FLEX calls (McMillan
   over Stevenson Wks 1-2) netted about even.
5. **Not tested:** the later-kickoff tiebreak (the grader has no kickoff times). It's about reacting to late news, not scoring, so it stays.

**Takeaway:** in a close FLEX call (within ~25 spots) between an RB and a WR, lean RB, then later kickoff (suggestion 7 in "This
season's rules"). If FLEX ECR prefers the RB, trust it. For trades, an RB is worth more than an equally ranked WR here: he fills RB2
and outscores WRs at FLEX. That makes #19 (Mahomes ↔ Warren) better still.

**Wk10 check:** if WR-favored RB-vs-WR pairs are still near 50% and RB-favored ones near 70%, propose making suggestion 7 a Rule. If
FLEX pairs at 11-25 are still near 60%, consider widening the FLEX window from ~10 toward ~20.

## Our games, re-scored as if both teams had followed ECR (2026-10-24, Wks 1-6)

`grade-league-decisions.js` now re-scores our game each week: every starter who was picked over a higher-ranked bench player is
swapped for his best-ranked such player (each bench player used once), for both teams. Swap value = bench points − starter points.

| Wk | Opponent | Result | Our swaps | Their swaps | If both followed ECR |
|---|---|---|---|---|---|
| 1 | Rayrays | L by 14.7 | Stevenson for Dowdle +8.9 | none | L by 5.8 |
| 2 | Brigid | L by 2.5 | Stevenson for Dowdle −2.3; Likely for Pitts +3.8 | none | L by 1.0 |
| 3 | Brian | L by 6.9 | Stevenson for Marks −3.3; Likely for Pitts +1.3 | Boston for Addison −10.4; Thomas Jr. for Odunze −4.6 | **W by 6.1** |
| 4 | Russini | L by 1.5 | Likely for Sadiq +10.1 | Golden for Vele −4.2; Kincaid for Kelce −1.3 | **W by 14.1** |
| 5 | Knights | W by 1.6 | none | none | W by 1.6 |
| 6 | Gospel | W by 15.5 | Kamara for Miller +5.9 | Downs for Bernard −13.5 | W by 34.9 |
| 7 | Maria | L by 8.1 | none | Barkley for Marks +5.5; Panthers for Patriots −6 | L by 7.6 |
| 8 | Queen | W by 1.7 | none | none | W by 1.7 (her Strange-for-Washington, against ECR, would have won it by 1.7: chance) |
| 9 | Dusty | L by 10.7 | Corum for Kamara +5.4 (inside the RB window: a coin flip) | none | L by 5.3 (chance: no swap outside a window on either side) |
| 10 | Rayrays | W by 93.8 | none | none | W by 93.8 (season high, 176.54) |
| 11 | Brigid | L by 22.9 | Loveland for Likely +6.4 (TE1 vs. TE3 on lock-day ECR we never re-pulled; 0.4 ex-TD) | none | L by 16.5 (a roster/production loss: hindsight-best lineup still loses by 4.0) |
| 12 | Brian | L by 37.8 | Corum for Gordon +12.7 (on the 11/29 ranks, published after Corum played Wed; on the 11/25 ranks we used, RB21 vs. RB22, a coin flip) | Rodriguez for Taylor −9.6; Croskey-Merritt for Mason +1.7 (plus an empty DEF slot, Giants 7 on BN, which the grader doesn't count) | L by 17.2 (L by ~29.9 without our post-lock-rank swap: a roster/production loss; we scored 0 TDs) |
| 13 | Russini | L by 22.9 | Brown for Gordon +3.7 (RB21 vs. RB22 on the 30-expert lock-day ranks: a 1-spot coin flip broken on usage; Gordon hurt his ankle in Q1, 34% snaps) | none | L by 19.2 (a roster/production loss: hindsight-best lineup wins by 4.1, but only with Concepcion over Pickens and Barner/Likely over Burden, all against ECR; ex-TD still L 87.4-98.3) |
| 14 | Knights | W by 20.8 | none | Steelers for Lions 0 (both 4, final) | W by 20.8 (a production win: ex-TD 103.1-94.4; hindsight-best lineup +10.4, all against lock-day ECR) |
| 15 | Gospel | W by 18.4 | Burden for Concepcion +13.6 (FLEX 47 vs. 52 at lock: inside the ~10 window, later-kickoff tiebreak) | Bass for Smack +5 (K2 vs. K20) | W by 27.0 (a production win: ex-TD 100.0-81.7; their hindsight-best 108.2 needed Love over Burrow, a QB coin flip) |
| 16 | Rayrays (consolation) | W by 43.5 | St. Brown for Burden +9.2 (WR14 vs. WR21 on Sunday ranks; Burden locked Friday, when St. Brown was ~WR40) | none | W by 52.7 (a production win: ex-TD 104.1-78.6) |

1. **Our own against-ECR calls cost one game outright: Wk4 (Sadiq over Likely).** Following ECR on our side alone would make us 3-3,
   not 2-4. Wk2 is closer than it looks: ECR's whole lineup still loses by 1.0, because Stevenson over Dowdle would have cost 2.3.
   The Wk2 Pitts-for-Likely swap on its own (+3.8) wins it, which is why the Wk1-4 audit counts it as knowable.
2. **Wk3 was decided by Brian's calls, not ours.** Addison over Boston (inside the WR window) and Odunze over Thomas Jr. gained Brian
   15.0. With both teams following ECR we win by 6.1. That's chance, so no rule change.
3. **Rayrays, Brigid and Knights never went against ECR** in their games against us, so those three came down to rosters and scoring.
4. **Both wins were safe:** Wk5 had no swaps on either side; Wk6 we won by 15.5 even though Gospel's call gained 13.5.

**Takeaway:** the record overstates our problems. One loss was our own early mistake (Wk4, now fixed by ECR-first), one was nearly a
coin flip (Wk2), one was an opponent's coin flip landing (Wk3), and only Wk1 was a clear loss with clean lineups. That backs Rule 2:
we're a playoff-scoring team, don't rebuild.

*Correction (2026-10-24):* the first, hand-made version of this table counted one bench player in two slots and flipped only the
Pitts call in Wk2. It said following ECR would have made us 4-2 and won Wk2 by ~1.3; the grader's version (above) shows 3-3, with
Wk2 still a loss by 1.0. It also named Thomas Jr. instead of Boston for Brian's Wk3 call.

## League-wide grading: what it says about the playoffs (2026-10-24, through Wk6)

4 of 10 make it (Wks 16-17), 15-game regular season. The grading doesn't measure standings, but it says where playoff odds come from.

**Odds now** (`node yahoo/playoff-odds.js 6`: Wks 7-15 simulated on the real schedule, 20,000 runs; each team's points per game
regressed halfway to the league average, weekly spread 22; ties broken on points for, which is Yahoo's default and an assumption):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 4-2 | 128.0 | 9.6 | 88% |
| Russini | 5-1 | 117.3 | 9.9 | 86% |
| Brigid | 5-1 | 116.6 | 9.8 | 85% |
| Queen | 4-2 | 112.0 | 8.6 | 57% |
| Maria | 3-3 | 113.6 | 7.6 | 36% |
| **Us** | **2-4** | **115.5** | **6.8** | **21%** |
| Rayrays | 3-3 | 106.1 | 7.2 | 20% |
| Dusty | 2-4 | 101.9 | 5.9 | 5% |
| Gospel | 0-6 | 111.0 | 4.5 | 1% |
| Brian | 2-4 | 88.6 | 5.1 | 1% |

1. **Lineup calls won't get us in.** Since ECR-first our against-ECR calls cost about zero, and league-wide hunches net to nothing.
   From here odds come from roster points per week.
2. **#19 (Mahomes ↔ Warren) is worth about +10 to +16 points of playoff odds.** Warren averages 15.4 half-PPR (median ~11.4; one
   33.8 game) against our RB2 options at 6-11 (Gordon 11.4, Kamara 9.0, Corum 8.0, Miller 6.0), so +4 to +6 a week: **21% → 32%
   at +4, 38% at +6.** That's more than the Wk5 rule of thumb (+5 points of odds per +5 a week), because we're on the bubble with 9
   games left. Mahomes costs us no points (Allen outscored him 6 of 6, and Allen's bye is Wk7), only injury insurance. Nothing else the
   grading found comes close: DEF/K streaming and 10-spot WR/TE upgrades barely move weekly points.
3. **Our record understates us:** 6th in odds but 4th in points per game; 3-3 had we followed ECR (see "Our games, re-scored").
   Queen (57%) has the luckiest record and should drift down; Gospel is a median team at 0-6, so the Wk15 rematch is harder than it looks.
4. **Maria (Wk7) is the direct rival:** 5th at 36%, one spot above us. Wk7 is close to a two-game swing.
5. **Don't count on opponents' mistakes:** most set ECR lineups (Manager habits, `league-decisions.md`).
6. **Playoff weeks are coin flips at the margin.** In Wks 16-17 follow ECR and the tiebreak rules as usual. Don't pick a playoff DEF by
   its Wk16-17 schedule: DEF ranks barely predict even one week.

**Takeaway:** get #19 done, and soon (Rule 3; Rayrays is selling QBs too). Re-run `playoff-odds.js` after each week; the Wk5 estimate
in `league-patterns.md` is superseded.

**After Wk7** (`node yahoo/playoff-odds.js 7`, 2026-10-26; Wks 8-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 5-2 | 127.2 | 9.9 | 91.5% |
| Brigid | 6-1 | 113.4 | 10.2 | 88.1% |
| Russini | 5-2 | 113.2 | 9.2 | 71.0% |
| Queen | 5-2 | 112.7 | 9.0 | 66.6% |
| Maria | 4-3 | 113.7 | 8.2 | 49.7% |
| Rayrays | 3-4 | 104.0 | 6.8 | 11.2% |
| Dusty | 3-4 | 104.6 | 6.7 | 10.9% |
| **Us** | **2-5** | **114.1** | **6.2** | **10.4%** |
| Brian | 2-5 | 85.6 | 4.7 | 0.3% |
| Gospel | 0-7 | 110.2 | 4.0 | 0.2% |

The Maria game was the two-game swing: we went from 21% to 10.4%, and she went from 36% to 49.7%. We're 3rd in points per game but 8th in odds.

**After Wk8** (`node yahoo/playoff-odds.js 8`, 2026-11-03; Wks 9-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 6-2 | 128.1 | 10.4 | 96.5% |
| Russini | 6-2 | 112.5 | 9.5 | 80.4% |
| Brigid | 6-2 | 109.5 | 9.7 | 79.6% |
| Queen | 5-3 | 110.8 | 8.5 | 54.6% |
| Maria | 4-4 | 113.1 | 7.7 | 38.5% |
| Dusty | 4-4 | 110.1 | 7.6 | 31.2% |
| **Us** | **3-5** | **112.2** | **6.7** | **15.3%** |
| Rayrays | 3-5 | 96.9 | 6.0 | 3.1% |
| Gospel | 1-7 | 112.8 | 4.6 | 0.8% |
| Brian | 2-6 | 87.2 | 4.4 | 0.1% |

Beating Queen moved us from 10.4% to 15.3% (she fell from 66.6% to 54.6%). Maria and Dusty both sit at 4-4, a game ahead of us; Dusty (Wk9) is
now a direct rival at 31.2%.

**After Wk9** (`node yahoo/playoff-odds.js 9`, 2026-11-10; Wks 10-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 7-2 | 129.5 | 10.7 | 98.9% |
| Russini | 7-2 | 113.8 | 10.0 | 93.3% |
| Brigid | 6-3 | 106.3 | 9.1 | 70.0% |
| Dusty | 5-4 | 110.9 | 8.1 | 53.0% |
| Queen | 5-4 | 109.0 | 7.9 | 42.2% |
| Maria | 4-5 | 110.9 | 7.0 | 23.5% |
| Rayrays | 4-5 | 99.1 | 6.7 | 8.5% |
| **Us** | **3-6** | **111.6** | **6.1** | **8.4%** |
| Gospel | 2-7 | 115.1 | 5.2 | 2.2% |
| Brian | 2-7 | 86.9 | 4.2 | 0% |

Losing to Dusty was the two-game swing: we fell from 15.3% to 8.4% and they rose from 31.2% to 53%. We're 4th in points per game (111.6) and 8th in
odds, two games behind 4th place with six to play. Rayrays (Wk10) is level with us on odds.

**After Wk10** (`node yahoo/playoff-odds.js 10`, 2026-11-17; Wks 11-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 8-2 | 133.2 | 11.1 | 99.8% |
| Russini | 7-3 | 116.0 | 9.7 | 91.5% |
| Queen | 6-4 | 113.1 | 8.6 | 66.5% |
| Brigid | 6-4 | 105.2 | 8.5 | 51.3% |
| Dusty | 5-5 | 113.2 | 7.7 | 41.0% |
| Maria | 5-5 | 109.5 | 7.4 | 25.3% |
| **Us** | **4-6** | **118.1** | **6.8** | **19.8%** |
| Rayrays | 4-6 | 97.5 | 6.3 | 2.8% |
| Gospel | 3-7 | 112.4 | 5.3 | 1.9% |
| Brian | 2-8 | 81.5 | 3.7 | 0% |

The 176.54 moved us from 8.4% to 19.8% and knocked Rayrays (8.5% → 2.8%) out of the race. We're **2nd in points per game (118.1)** and 7th in odds, one
game behind Dusty and Maria (5-5) with five to play. Wk11 opponent Brigid (51.3%) is the 4th seed today, so Wk11 is another two-game swing.

**After Wk11** (`node yahoo/playoff-odds.js 11`, 2026-11-24; Wks 12-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 9-2 | 134.4 | 11.5 | 100% |
| Russini | 8-3 | 117.3 | 10.2 | 97.2% |
| Brigid | 7-4 | 104.4 | 9.1 | 66.6% |
| Dusty | 6-5 | 114.6 | 8.1 | 56.5% |
| Queen | 6-5 | 110.8 | 8.1 | 46.1% |
| Maria | 6-5 | 110.1 | 7.8 | 30.1% |
| **Us** | **4-7** | **114.0** | **6.1** | **3%** |
| Rayrays | 4-7 | 97.9 | 5.9 | 0.4% |
| Gospel | 3-8 | 111.7 | 4.9 | 0.2% |
| Brian | 2-9 | 79.0 | 3.3 | 0% |

The two-game swing went the wrong way: 19.8% → 3%, and Brigid rose to 66.6%. We're two games behind four teams at 6-5 with four to play, so we'd need
to win out and have most of them lose. Still 4th in points per game (114.0).

**After Wk12** (`node yahoo/playoff-odds.js 12`, 2026-11-30; Wks 13-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 10-2 | 136.0 | 12.0 | 100% |
| Russini | 9-3 | 118.3 | 10.7 | 100% |
| Brigid | 8-4 | 104.2 | 9.6 | 92.8% |
| Queen | 6-6 | 112.3 | 7.6 | 47% |
| Dusty | 6-6 | 111.1 | 7.5 | 34.2% |
| Maria | 6-6 | 109.1 | 7.3 | 23.4% |
| Rayrays | 5-7 | 101.1 | 6.5 | 2.2% |
| **Us** | **4-8** | **109.7** | **5.3** | **0.5%** |
| Gospel | 3-9 | 110.9 | 4.5 | 0% |
| Brian | 3-9 | 80.7 | 4.0 | 0% |

Losing to the league's lowest scorer took us from 3% to 0.5%: two games behind three 6-6 teams with three to play, so we'd need to win out (Russini, then
Wks 14-15) and have Queen, Dusty and Maria all go 1-2 or worse, plus tiebreaks. Effectively out; the rest of the season is mostly about the weekly $10 challenges.

**After Wk13** (`node yahoo/playoff-odds.js 13`, 2026-12-08; Wks 14-15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 11-2 | 131.9 | 12.3 | 100% |
| Russini | 10-3 | 118.1 | 11.1 | 100% |
| Brigid | 8-5 | 102.2 | 9.1 | 80.4% |
| Queen | 7-6 | 111.8 | 8.1 | 60.5% |
| Dusty | 7-6 | 112.2 | 7.8 | 51.1% |
| Maria | 6-7 | 107.0 | 7.0 | 5.9% |
| Rayrays | 6-7 | 102.4 | 7.0 | 2.1% |
| **Us** | **4-9** | **108.4** | **4.9** | **0%** |
| Gospel | 3-10 | 109.0 | 4.0 | 0% |
| Brian | 3-10 | 82.8 | 3.8 | 0% |

The loss to Russini ends it: 4-9 with two to play, three games behind Queen and Dusty (7-6). **Out.** Wks 14-15 are for the $10 challenges.

**After Wk14** (`node yahoo/playoff-odds.js 14`, re-run final 2026-12-15 after MNF; Wk15 simulated):

| Team | Record | PF/game | Proj. wins | Playoff odds |
|---|---|---|---|---|
| Knights | 11-3 | 130.5 | 11.6 | 100% |
| Russini | 11-3 | 119.8 | 11.6 | 100% |
| Brigid | 9-5 | 104.7 | 9.6 | 100% |
| Queen | 7-7 | 112.3 | 7.5 | 61.8% |
| Dusty | 7-7 | 110.8 | 7.4 | 27.1% |
| Rayrays | 7-7 | 103.8 | 7.4 | 11% |
| Maria | 6-8 | 106.6 | 6.5 | 0.1% |
| **Us** | **5-9** | **110.2** | **5.5** | **0%** |
| Gospel | 4-10 | 109.1 | 4.5 | 0% |
| Brian | 3-11 | 80.9 | 3.4 | 0% |

We beat the Knights (their 3rd loss) and are still out. Three 7-7 teams (Queen, Dusty, Rayrays) fight for the 4th spot in Wk15; Brigid clinched.

**Final regular-season standings (after Wk15, 2026-12-22; from `run-challenge.js 15` standings. `playoff-odds.js` only runs through Wk14, since there's nothing left to simulate):**

| Seed | Team | Record | PF | PA |
|---|---|---|---|---|
| 1 | Knights | 12-3 | 1988.38 | 1590.88 |
| 2 | Russini | 12-3 | 1789.10 | 1548.06 |
| 3 | Brigid | 10-5 | 1562.22 | 1548.52 |
| 4 | Queen | 8-7 | 1670.00 | 1670.78 |
| 5 | Dusty | 7-8 | 1674.96 | 1824.34 |
| 6 | Rayrays | 7-8 | 1539.10 | 1630.40 |
| 7 | **Us** | **6-9** | **1648.66** | **1625.12** |
| 8 | Maria | 6-9 | 1582.60 | 1625.40 |
| 9 | Gospel | 4-11 | 1614.50 | 1618.12 |
| 10 | Brian | 3-12 | 1188.98 | 1576.88 |

Queen took the 4th spot (beat Maria 98.28-90.30; Dusty and Rayrays both lost). We finished 6-9 with the **5th-most points** (1648.66, 109.9/game) and more PF than PA: about a
.500 team's scoring with a 6-9 record. Our season is over (no Wk16 matchup for us in Yahoo); Wks 16-17 are the playoffs for the top 4.

*Correction (2026-12-29):* we did have a Wk16 game, in the Consolation Bracket (seeds 5-8).

**Playoff results, Wk16 (final, 2026-12-29; from `get-scoreboard.js 16`):**

| Bracket | Result | Wk17 |
|---|---|---|
| Championship | Queen (4) beat Knights (1) 96.54-91.28 | Final: Queen vs. Brigid |
| Championship | Brigid (3) beat Russini (2) 114.32-97.9 | |
| Consolation | **Us (7) beat Rayrays (6) 128.14-84.6** | **5th-place game: us vs. Dusty** |
| Consolation | Dusty (5) beat Maria (8) 85.74-75.96 | |

## Recurring mistakes (the part we can fix)

1. **The TE blind spot: Likely never got re-ranked.** Targets by week: Likely 8 / 10 / 5 / 12;
   Pitts 1 / 3 / 2 / 3. Every week the TE question was framed as "Pitts vs. the new guy" (Pitts vs. Sadiq
   in Wk4), and Likely stayed on the bench. That cost about +3.8 (Wk2), +1.3 (Wk3) and +10.1 (Wk4).
2. **Trusting role/name over usage at RB.** Montgomery's carries: 20 / 6 / 11 / 10. Marks: 9 / 8 / 5 / 6.
   Two halves of one stalled Houston backfield started every week because the matchup grade said
   "Favorable." Gordon's Wk3 usage was a clear signal we overrode with a matchup/committee worry.
3. **Leaning on matchup grades.** They're 7/21 (33%) this season; `Favorable` is 5/16. See
   `matchup-grade-accuracy.md`.
4. **The "inactive" hedge covers only half the Q-tag risk.** A late-game backup protects against a
   scratch, but not against "active but limited or bad," because the player locks at kickoff.
5. **The lock-day check slips (Wk7, Wk8, Wk11): lineups confirmed on 2-day-old ECR.** (Added 2026-11-26, Wk11 post-game
   lesson 1, user approved. Fix: `pre-game-check` now schedules the lock-day check at the end of check #1.)
   **Slipped a 4th time in Wk15** (started at noon PT, after the 10am lock; cost 0). **Owner decision 2026-12-22 (Wk15 post-game
   lesson 1), all seasons:** the lock-day check is now a **fixed timed run at 8:45am PT every Sunday**: a recurring Orca automation
   (moved from 8:30am to 8:45am PT, timezone America/Los_Angeles), not a note for anyone to trigger. `pre-game-check` confirms it at
   check #1 and flags any check that starts after a lock in its first line.
6. **A provisional post-game flagged only the teams it noticed (Wk14).** The first Wk14 run (before MNF ended) flagged Brigid's
   Lawrence and Jaguars DEF but missed Gospel's Meyers and Maria's Little (JAX K), so "Gospel under 110" was graded a hit at 101.98; it
   finished 110.18, a miss. (Added 2026-12-15, Wk14 post-game lesson 4, owner approved, all seasons. Fix: `post-game-check` Step 2 sweeps
   every team's starters for live games, DEF and K included, marks the affected challenge entries, scouting rows and grader pairs
   provisional, and re-runs once final; Step 11's HTML provisional notice names every team with a live starter.)

## This season's rules (2026)

**All-seasons rules are in `methodology/rules.md`** (split out 2026-10-23): bye/inactive check, re-rank the whole group, ECR first,
no matchup grades, process vs. outcome, judge on points scored, read the trade market, and more. This section holds how those apply in
2026 (the calibrated numbers) plus suggestions that only fit this year's league and roster. Each one is marked **Rule** (follow it) or
**Suggestion** (lean this way, and re-check as the season goes).

1. **Rule: evidence order by position, with the 2026 tie windows** (applies all-seasons rules 2-5; revised 2026-10-11 after the
   league-wide replay, `league-replay-wk1-4.md`; RB window added 2026-10-20; **RB, TE and QB revised 2026-11-17** after the Wk10
   post-game, user approved):
   - **TE:** ECR + Vegas. **If neither TE is top 3, every call is a toss-up: decide on targets, then health tier. A top-3 TE starts. If both are top 3, ECR + Vegas decides (ECR-first).**
     (Both-top-3 clause added 2026-11-26, Wk11 post-game lesson 2, user approved: a clarification of the default; Wk11 lock day had
     Loveland TE1 vs. Likely TE3, league-wide n=1.)
     (League-wide Wks 1-10: neither top 3, the better-ranked TE won 16 of 34 (47%) at any gap; one of them top 3, 14 of 20 (70%).)
     *Was: targets break ties within ~5 ECR spots.*
   - **RB:** ECR + Vegas → usage, mainly to catch role changes (a teammate hurt, a depth-chart move, a snap jump like Gordon's)
     → health tier. **Within ~8 ECR spots it's a coin flip:** break it with usage/role change, then health tier (Wk6 Kamara vs. Miller).
     (Wks 1-10: gap 4-8, the favorite won 16 of 32 (50%); gap ≤3, 38%. *Was ~3.*)
     **Watch (owner decision 2026-12-01, Wk12 post-game lesson 2): rising role vs. steady share.** Candidate wording, *not applied*: "In a
     coin flip, a clear rising role (snap share up 15+ points over the last 2 games) beats a steady higher share." Gordon-vs-Corum coin
     flips: Wk7 ✓, Wk8 ✗, Wk9 ✗ (✓ ex-TD), Wk12 ✗ (Corum 36% → 51% → 74%); n=1 for the trend case. Log the snap trend for each RB coin
     flip and revisit with 3+ cases.
     **Watch (owner decision 2026-12-08, Wk13 post-game lesson 2): a big implied-total gap before usage.** Candidate wording, *not applied*:
     "In a coin flip, if the two RBs' implied team totals differ by ~7+ points, start the higher-total RB; otherwise use usage/role change,
     then health tier." Usage vs. Vegas when they disagreed in an RB coin flip: Vegas 2-0 (Wk12 Corum, gap ~4.5, −12.7; Wk13 Brown, gap ~14,
     −3.7; Wk13 confounded by Gordon's in-game ankle). **Log both teams' implied totals next to the usage tiebreak for every close RB call in
     Wks 14-15, and decide at the season-end review.** *Wk14 (owner decision 2026-12-14): no test case (record still Vegas 2-0); the
     watch stays open through Wk15 and is decided at the season-end review.*
   - **WR:** ECR + Vegas. Override only for a clear role change ECR hasn't caught. (No window: within 20 spots the favorite still won 60%.)
   - **Flex:** FLEX ECR. Within ~10 flex spots it's a coin flip: compare everyone in the window, any position, then start the
     **later kickoff**. (Gap 11-25: 69%, so the window stays ~10.)
     **Watch (owner decision 2026-12-22, Wk15 post-game lesson 2): not changed; on the season-end review watch list (below).** Candidate
     wording, *not applied*: "Inside a coin-flip window, start the ECR favorite unless a tiebreak signal is clear (implied team-total gap
     of ~7+, a real role change, or a health-tier gap). Later kickoff only breaks an exact tie." Our coin-flip tiebreaks against the ECR
     favorite: 0-6 since Wk5 (−47.7), incl. Wk15 Concepcion over Burden at FLEX (−13.6); league-wide favorite 54% inside the windows (n=190).
   - **QB:** ECR + Vegas. **Within ~8 spots it's a coin flip: break it on implied team total, then health tier.** (Wks 1-10: within a
     team, gap under 8, 15 of 30 (50%); across teams 53% at 1-3, 61% at 4-8.) Low stakes for us while Allen ranks QB1-5.
     **Watch (owner decision 2026-11-26, Wk11 lesson 3): the implied-total tiebreak is 0-3 for us (Wk9 −2.6, Wk10 −12.08, Wk11 −10.8,
     Allen over Mahomes each time). Not changed; revisit at the Wk13 post-game** with our record and the league-wide QB pairs.
     **Reconfirmed 2026-12-01 (Wk12 post-game lesson 1): now 0-4 (Wk12 −1.62); keep it, decide at the Wk13 post-game as planned.**
     **Reviewed at the Wk13 post-game (2026-12-08): kept; watch closed (owner decision 2026-12-08).** 0-4 for us, but in every case the implied
     total and ECR picked the same QB, so it was the ECR favorite losing coin flips (league-wide close QBs 46%, n=39). Revisit only if it ever
     picks against ECR. **Next season (tooling, all seasons):** save each week's implied totals with the grader's pairs
     (`grade-league-decisions.js`) so the tiebreak can be tested league-wide.
   - **K/DEF:** ECR + Vegas → health tier. Kickers: see `methodology/rules.md` (interchangeable) and suggestion 6.
2. **Rule: we're a playoff-scoring team; don't rebuild** (applies all-seasons rule 7; 2026-10-23). Through Wk6 we're 2-4 but **4th in
   average points (115.5)**, above the league median in 4 of 6 weeks, with losses by 2.5 and 1.5. Make changes that add points,
   not changes that react to the record.
3. **Rule: move fast on QB trades; RBs are the scarce asset** (applies all-seasons rule 12; 2026-10-23, Wk7 scouting). Five teams carry
   two starting-caliber QBs (Russini, Rayrays, Gospel, Maria, us), and only Knights clearly need one (Dusty too if Lamar sits). When a
   QB-needy team shows up, pitch promptly. RBs are short league-wide (Brigid most of all), so our RB depth is worth more in trades than
   the spare QB. Re-check supply and demand on each `team-scout` run; drop this if more teams need QBs.
4. **Suggestion: TE is an edge for us, but a noisy one; keep a real backup.** Maria (Fannin), Rayrays (Andrews) and Queen (Kraft) get
   under ~7 a week at TE (Wk7 scouting). Likely is scarce, not just good, so lean toward keeping Pitts after Likely's Wk8 bye rather than
   cutting him. *Softened 2026-10-24:* league grading shows non-elite TE weeks are close to random (better-ranked TE won 48%, TEs
   section), so the edge is real over a season but small and unreliable in any one week. Not a reason to turn down a good trade.
5. **Suggestion: manager reads for trade pitches** (applies all-seasons rule 13). Smokin Base Brian: no moves all season, don't
   bother. Man Coverage Brigid: 3 moves, set-and-forget, only a clearly-good-for-them offer. THE Lil Unk Rayrays and Knights: active,
   the best places to pitch. Dusty: rejected trade id 12, don't re-pitch that deal (`trades.md`).
6. **Suggestion: kickers are interchangeable** (2026-10-24, league grading Wks 1-6: better-ranked kicker won 40%). Start any kicker
   whose team plays that week, preferring indoors or good weather. No waiver priority, no backup kicker, no lineup time on K matchups;
   put that roster spot and attention on an RB handcuff instead. **When choosing between kickers, skip the one whose team faces our
   DEF** (added 2026-11-03 after Wk8: Shrader scored 1 against our Jaguars' 20; a good DEF day starves that kicker, and the swap is free). **Promoted 2026-11-17** to `methodology/rules.md` (Lineup, "Kickers are
   interchangeable", Provisional): better-ranked kicker won 198 of 410 (48%) over Wks 1-10. The DEF tiebreak above stays here as the 2026 detail.
7. ~~**Suggestion: in a close FLEX call, lean RB over WR**~~ **Dropped 2026-11-17** (Wk10 post-game, user approved): within 25 FLEX spots the
   favored RB won 5 of 13 and the favored WR 7 of 13 (Wks 1-10), so close RB-vs-WR calls are coin flips. Close FLEX calls follow Rule 1
   (compare everyone in the window, then later kickoff). Original text kept below for the record.
   *Original (2026-10-24, league grading Wks 1-6):* Within ~25 FLEX spots, start the RB,
   then use the later kickoff (Rule 1) as the next tiebreak. FLEX ECR's RB picks won 72% against WRs, its WR picks only 53%, and RBs
   at FLEX averaged 14.8 vs. 10.5 (66 RB-vs-WR pairs, only 10 of them close). **Wk10 check** in the FLEX section above.
   *Caveat (2026-10-24, once the grader split it out):* the 10 close RB-vs-WR pairs don't back this yet. The favored RB won 1 of 5
   and the favored WR 2 of 5, so close calls look like coin flips either way. The lean rests on the overall split; treat it as the
   weakest suggestion here until close pairs build up.
   *Wk9 update (2026-11-10):* close pairs now run against it (RB-favored 4 of 12, WR-favored 6 of 11). User chose **watch**; decide at the Wk10
   post-game. Meanwhile it no longer screens anyone out of a FLEX coin flip: every player inside ~10 FLEX spots gets compared (`lineup-advice`).

*Superseded 2026-10-11: "usage → Vegas → health → matchup grade" for every position. That made usage
primary at RB/WR, which the backtest didn't support.*

## Season-end review watch list (2026)

Open items the season-end review decides (keep / drop / change, with scope). Nothing here is applied yet.

1. **Coin-flip tiebreak: start the ECR favorite; later kickoff only for exact ties** (owner decision 2026-12-22, Wk15 post-game lesson 2:
   don't change the rule now). Evidence: our tiebreaks against the ECR favorite are 0-6 since Wk5 (−47.7: Wk6 Miller/Kamara, Wk9 Kamara/Corum,
   Wk11 Likely/Loveland, Wk12 Gordon/Corum, Wk13 Gordon/Brown, Wk15 Concepcion/Burden FLEX); Vegas 3-0 when it disagreed with our tiebreak;
   league-wide the favorite won 102 of 190 (54%) inside the windows. Candidate wording in Rule 1 (Flex line). If adopted: this season's Rule 1
   for every position, and a candidate for `methodology/rules.md` (all seasons, Provisional).
2. **RB usage vs. Vegas in close calls** (owner decisions 2026-12-08 and 2026-12-14): Vegas 2-0, no Wk14-15 test case (Wk16 Marks vs. Brown unscored: Brown inactive). Rule 1 (RB line);
   item 1 would absorb it.
3. **RB rising role vs. steady share** (owner decision 2026-12-01): n=1 for the trend case. Rule 1 (RB line).
4. **Health ladder:** Medium starters 9 of 16 below average, 4 of 16 Limited by snaps (through Wk16); no better than Low (Wk15 post-game lesson 3). Owner decision 2026-12-29: no change now.
   Injury-risk tier tracker below.
5. **Scouting prediction types:** which types to keep (`scouting-accuracy.md`, season 49-41-4 through Wk16).
6. **Grade each player by his rank at his own lock time** (owner decision 2026-12-29, Wk16 post-game lesson 3: not now). `grade-league-decisions.js` uses FantasyPros' final Sunday ranks, so a player who locked Wed-Sat is judged on ranks
   published later. Two sound calls of ours read as against ECR that way: Wk12 Gordon over Corum (12.7) and Wk16 Burden over St. Brown (9.2). Options: save the ranks at each lock, or mark those swaps "ranked after lock". Scope: all seasons (tooling).

## Injury-risk tier tracker

Tests whether the `lineup-advice` health risk ladder (Low / Medium / High) predicts anything.
Log every **started** player who carried a Yahoo injury tag, appeared on an injury report, or
got the recently-returned bump that week. Appended by `post-game-check`.

**Two risks, rated separately** (split 2026-10-11):
- **Play risk:** will he be inactive or leave the game early? Practice trend and the final
  designation drive it, and the inactive list settles most of it before kickoff.
- **Limited risk:** if he plays, will his role shrink (fewer snaps, a pitch count, a decoy)?
  Injury type (soft tissue), the recently-returned bump and pitch-count reports drive it.
  This is the risk that cost us with Sadiq in Wk4, and no pre-kickoff hedge covers it.
The overall **Tier** stays the start/sit input (the higher of the two, in practice). The two
sub-ratings are logged so we can learn which one actually predicts a bad game.

**Outcomes, two ways:**
- **Snap % (game vs. prior):** his offensive snap share in that game vs. his average over the
  previous 2-3 healthy games (Sleeper `off_snp`/`tm_off_snp`). A drop of **10+ points** = **Limited**.
  This is the low-noise test of Limited risk: a touchdown can hide a reduced role, and a healthy
  player can still score 3.
- **Pts vs. pos avg:** league-wide average of started players at his position that week (flex
  counted under the real position). "Below avg" = a bad outcome.
- **In-game injury?** (added 2026-10-11) If the snap drop came from an injury **during** the game
  (left early, didn't return), write **"In-game"** in the Role column instead of "Limited." Those
  don't count against the pre-game tier: no pre-game report could predict them. League-wide in
  Wks 2-4, 10+ pt snap drops meant a below-average game 82% of the time (vs. 51%), but most were
  in-game exits (Achane, Jefferson, Rice, Chase). Check game recaps or the injury report for an
  "exited / did not return" note.
If High-tier starters aren't Limited or Below avg more often than Low-tier ones over the season,
the ladder isn't earning its place.

| Wk | Player | Pos | Practice trend | Final report | Injury type | Recently returned? | Play risk | Limited risk | Tier | Snap % (game vs. prior) | Role | Pts | Pos avg | Result |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | Josh Allen | QB | Practiced Wed onward | No designation | Knee contusion | No | Low | Low | Low | 100% vs. 100% | Full | 19.52 | 19.20 | Above avg |
| 4 | Kenyon Sadiq | TE | Limited Wed/Thu/Fri | Q, active Sunday | Back (soft tissue) | No (injured that week) | Medium | High | High | 69% vs. — (not pulled) | — | 0.00 | 9.23 | Below avg |
| 5 | Isaiah Likely | TE | Limited Wed/Thu, full Fri | No designation | Knee/groin (soft tissue) | Yes (game 1 of 3) | Low | Medium | Medium | 80% vs. 73% (Wks 2-4) | Full | 26.9 | 11.91 | Above avg |
| 6 | Isaiah Likely | TE | Full Wed onward | No designation | Foot (listed, not limiting) | Yes (game 2 of 3) | Low | Low | Low | 91% vs. 77% (Wks 3-5) | Full | 20.9 | 7.90 | Above avg |
| 6 | Josh Allen | QB | No report | No designation | None | No | Low | Low | Low | 100% vs. 100% | Full | 18.3 | 19.93 | Below avg |
| 6 | George Pickens | WR | No report | No designation | None | No | Low | Low | Low | 88% vs. 86% | Full | 10.3 | 10.64 | Below avg |
| 6 | Luther Burden III | WR | No report | No designation | None | No | Low | Low | Low | **39% vs. 65%** (Wks 3-5) | Limited (cause not found) | 13.5 | 10.64 | Above avg |
| 6 | Blake Corum | RB | No report | No designation | None (role risk only) | No | Low | Low | Low | 28% vs. 24% | Full | 13.0 | 11.67 | Above avg |
| 6 | Tre Tucker | WR | No report | No designation | None (role risk only) | No | Low | Low | Low | 70% vs. 66% | Full | 24.2 | 10.64 | Above avg |
| 7 | Isaiah Likely | TE | Full | No designation | Knee/groin (soft tissue, earlier) | Yes (game 3 of 3) | Low | Medium | Medium | 86% vs. 79% (Wks 4-6) | Full | 2.2 | 8.08 | Below avg |
| 7 | George Pickens | WR | Limited Thu, full Fri/Sat | No designation (Q midweek) | Shoulder | No | Low | Low | Low | 60% vs. 88% (Wks 5-6) (filled 2026-11-03) | Limited | 13.7 | 11.63 | Above avg |
| 8 | Amon-Ra St. Brown | WR | DNP Wed; Thu/Fri not logged | Q (Friday report not found) | Ankle (hurt Wk7, finished game) | Yes (game 1 of 2) | Medium | Medium | Medium | **72% vs. 87%** (Wks 4, 5, 7) | Limited | 9.1 | 11.80 | Below avg |
| 8 | George Pickens | WR | Limited Wed/Thu/Fri | Q, "expected to play" | Shoulder + **new hamstring** (soft tissue) | Yes (Q in Wk7) | Low | High | High (retro, 2026-11-03; no tier set pre-game) | **57% vs. 79%** (Wks 5-7) | Limited | 5.8 | 11.80 | Below avg |
| 9 | Amon-Ra St. Brown | WR | Limited Wed/Thu/Fri | Q, "good to go" Sun (active) | **New rib** (ankle from Wk7 earlier) | Yes (game 2 of 2) | Medium | Medium | Medium | **75% vs. 87%** (Wks 4, 5, 7) | Limited | 12.6 | 13.29 | Below avg (just) |
| 10 | Amon-Ra St. Brown | WR | Limited Wed/Thu/Fri | Q, active (expected to play) | Rib (contact, not soft tissue) | Yes (Q Wks 8-9) | Medium | High (limited all week + Q) | High | **66% vs. 87%** (Wks 4, 5, 7) | Limited (no exit report found) | 23.8 (11.8 ex-TD) | 12.18 | Above avg (2 TDs; just below ex-TD) |
| 10 | George Pickens | WR | Limited Wed/Thu, full Fri | Off the report (cleared) | Hamstring (soft tissue), missed Wk9 | Yes (game 1 of 3) | Low | Medium | Medium | 89% vs. ~87% (Wks 4-6) | Full | 38.0 (20.0 ex-TD) | 12.18 | Above avg |
| 11 | Amon-Ra St. Brown | WR | Not found (no Yahoo tag after Wed) | No designation | Rib (contact) | Yes (game 1 of 2) | Low | Medium | Medium | 79% vs. 87% (Wks 4, 5, 7) | Full (−8) | 12.2 (6.2 ex-TD) | 10.59 | Above avg (below ex-TD) |
| 11 | George Pickens | WR | Not found (no tag) | No designation | Hamstring (soft tissue), missed Wk9 | Yes (game 2 of 3) | Low | Medium | Medium | **75% vs. ~88%** (Wks 6, 10) | Limited (no exit report found; 10 targets) | 20.3 (14.3 ex-TD) | 10.59 | Above avg |
| 11 | Luther Burden III | WR | Cleared protocol 11/17; no tag | No designation | Concussion (Wk9) | Yes (game 1 of 2) | Low | Medium | Medium | 59% vs. 57% (Wks 8-9) | Full | 2.3 | 10.59 | Below avg (3 targets) |
| 12 | Amon-Ra St. Brown | WR | No 2026 report found; no tag | No designation | Rib (contact) | Yes (game 2 of 2) | Low | Medium | Medium | 86% vs. 73% (Wks 9-11) | Full | 18.1 (no TD) | 10.87 | Above avg |
| 12 | George Pickens | WR | No report found; no tag | No designation | Hamstring (soft tissue), missed Wk9 | Yes (game 3 of 3) | Low | Medium | Medium | 77% vs. 82% (Wks 10-11) | Full (−5) | 9.2 | 10.87 | Below avg (9 targets) |
| 12 | Luther Burden III | WR | No report found; no tag | No designation | Concussion (Wk9) | Yes (game 2 of 2) | Low | Medium | Medium | 80% vs. 58% (Wks 9, 11) | Full | 6.0 | 10.87 | Below avg (7 targets, 3 catches) |
| 12 | Chase Brown | RB | No report found; no tag | No designation | None | No | Low | Low | Low | 59% vs. 66% (Wks 10-11) | Full (−7) | 3.5 | 17.05 | Below avg (12 carries for 27) |
| 12 | Ollie Gordon II | RB | No report found; no tag | No designation | None | No | Low | Low | Low | 84% vs. 72% (Wks 9-11) | Full | 14.8 | 17.05 | Below avg |
| 12 | Colston Loveland | TE | No report; no tag at lock | No designation | None pre-game (knee, in-game) | No | — (not tiered: healthy at lock) | — | — | **9% vs. 90%** (Wks 9, 11) | **In-game** (carted off, 2nd series) | −1.0 | 8.40 | Below avg (doesn't count against the tier) |
| 13 | Blake Corum | RB | Not on the Rams' report | No designation | None | No | Low | Low | Low | 83% vs. 63% (Wks 10, 12) | Full | 12.0 (no TD) | 11.51 | Above avg (just) |
| 13 | Ollie Gordon II | RB | Limited Wed, full Thu/Fri | Off the final report (Q Wed-Thu) | Ankle | No | Low | Low | Low | **34% vs. 76%** (Wks 10-12) | **In-game** (re-hurt the ankle in Q1, came back; 7 carries) | 4.6 | 11.51 | Below avg (counts only weakly: the drop followed an in-game tweak) |
| 13 | Isaiah Likely | TE | Off the Wed/Thu reports | No designation | Groin (soft tissue, Q in Wk12) | Yes (game 1 of 3) | Low | Medium | Medium | 79% vs. 81% (Wks 10-12) | Full | 15.2 (9.2 ex-TD) | 7.49 | Above avg (also ex-TD) |
| 13 | Luther Burden III | WR | Not on the Bears' report | No designation | None (rain, gusts 20-30 mph) | No | Low | Low | Low | **52% vs. 70%** (Wks 11-12) | Limited (no injury found; weather game) | 6.0 | 12.17 | Below avg (6 targets, 5 catches) |
| 13 | Amon-Ra St. Brown | WR | No tag | No designation | Rib (earlier) | No (bump ended Wk12) | Low | Low | Low | 86% vs. 77% (Wks 10-12) | Full | 9.1 | 12.17 | Below avg |
| 13 | George Pickens | WR | No tag | No designation | Hamstring (earlier) | No (bump ended Wk12) | Low | Low | Low | 73% vs. 80% (Wks 10-12) | Full (−7) | 3.8 | 12.17 | Below avg (5 targets) |
| 14 | Isaiah Likely | TE | No tag | No designation | Groin (soft tissue, Q in Wk12) | Yes (game 2 of 3) | Low | Medium | Medium | 82% vs. 79% (Wks 12-13) | Full | 16.1 (10.1 ex-TD) | 7.78 | Above avg (also ex-TD) |
| 14 | Chase Brown | RB | No tag | No designation | None | No | Low | Low | Low | 82% vs. 62% (Wks 12-13) | Full | 19.0 (13.0 ex-TD) | 12.78 | Above avg (17 carries, rain) |
| 14 | Woody Marks | RB | No tag (added Sat) | No designation | None | No | Low | Low | Low | 50% vs. 49% (Wks 12-13) | Full | 7.0 | 12.78 | Below avg (13 carries for 40) |
| 14 | Blake Corum | RB | No tag | No designation | None found | No | Low | Low | Low | **32% vs. 79%** (Wks 12-13) | Limited (no injury found; Kyren Williams 71%) | 11.6 (no TD) | 12.78 | Below avg (just; 11 carries for 93) |
| 14 | Amon-Ra St. Brown | WR | No tag | No designation | Rib (earlier) | No | Low | Low | Low | 86% vs. 86% (Wks 12-13) | Full | 20.2 (14.2 ex-TD) | 15.08 | Above avg |
| 14 | Luther Burden III | WR | No tag | No designation | None | No | Low | Low | Low | 77% vs. 66% (Wks 12-13) | Full | 13.1 (7.1 ex-TD) | 15.08 | Below avg |
| 15 | KC Concepcion Jr. | WR (FLEX) | Off Cleveland's Wed-Fri reports (limited Wed/Thu in Wk14) | No designation | Hamstring (soft tissue, Wk14) | Yes (game 2 of 3) | Low | Medium | Medium (Low-Medium at lock) | **75% vs. 86%** (Wks 12-13) | Limited (no exit report found; 3 targets) | 4.6 | 10.80 | Below avg |
| 15 | Isaiah Likely | TE | No tag | No designation | Groin (soft tissue, Q in Wk12) | Yes (game 3 of 3) | Low | Medium | Medium | 85% vs. 81% (Wks 13-14) | Full | 3.0 | 7.22 | Below avg (5 targets, 2 catches) |
| 15 | Amon-Ra St. Brown | WR | No tag; no Lions report item | No designation | Rib (earlier) | No | Low | Low | Low | **42% vs. 86%** (Wks 13-14) | Limited (cause not found; Yahoo shows him Q after the game, so possibly in-game) | 4.9 | 10.80 | Below avg (3 targets) |
| 15 | Blake Corum | RB | Not on the Rams' report | No designation | None | No | Low | Low | Low | 81% vs. 79% (Wks 12-13; Wk14's 32% excluded, cause never found) | Full | 22.4 (16.4 ex-TD) | 12.85 | Above avg (27 carries for 149) |
| 15 | Chase Brown | RB | No tag | No designation | None | No | Low | Low | Low | 71% vs. 73% (Wks 13-14) | Full | 10.1 (no TD) | 12.85 | Below avg (13 carries for 88) |
| 15 | George Pickens | WR | No tag; active | No designation | None (back from the Wk14 bye) | No | Low | Low | Low | 74% vs. 75% (Wks 12-13) | Full | 11.5 (no TD; 11 targets) | 10.80 | Above avg |
| 16 | KC Concepcion Jr. | WR (FLEX) | Limited Wed/Thu, full Fri | No designation (Q midweek) | Knee; hamstring (Wk14) | Yes (game 3 of 3) | Low | Medium | Medium | 81% vs. 77% (Wks 13-15) | Full | 4.0 | 11.02 | Below avg (3 of 7 targets) |
| 16 | Woody Marks | RB | Not on the Texans' report | No designation | None | No | Low | Low | Low | 51% vs. 53% (Wks 13-15) | Full | 8.9 | 10.41 | Below avg (17 carries for 68) |
| 16 | Blake Corum | RB | Not listed | No designation | None | No | Low | Low | Low | **53% vs. 82%** (Wks 13, 15; Wk14's 32% excluded) | Limited (cause not found) | 14.0 (8.0 ex-TD) | 10.41 | Above avg (below ex-TD) |
| 16 | Luther Burden III | WR | Not on the report found | No designation | None (wind game) | No | Low | Low | Low | **50% vs. 70%** (Wks 14-15) | Limited (cause not found) | 3.7 | 11.02 | Below avg (4 targets) |
| 16 | George Pickens | WR | Not on the final report | No designation | None | No | Low | Low | Low | 87% vs. 74% (Wks 13, 15) | Full | 26.3 (14.3 ex-TD) | 11.02 | Above avg |
| 16 | Isaiah Likely | TE | Not on the final report | No designation | None | No (bump ended Wk15) | Low | Low | Low | 91% vs. 84% (Wks 14-15) | Full | 19.1 (13.1 ex-TD) | 7.15 | Above avg |

**Week 6 note (2026-10-20):** the one **High**-tier player, Kamara (Q, back; limited all week), was **benched** for Kendre Miller,
so he isn't a starter row. He played 26% of snaps vs. 32% average over Wks 3-5 (not a 10+ drop, so Full by the snap test) and scored
13.9, above the 11.67 RB average. He outscored Miller (8.0) by 5.9, all from **one receiving TD** (7.9 without it). His role
did shrink a bit (7 carries, Miller 20), so the High tier's limited-risk read was roughly right. Grade: **right call, bad luck.**
Ladder record so far: High-tier started 1 (Sadiq Wk4, bust); High-tier benched 1 (Kamara Wk6, a TD-driven boom). n=2, keep watching.
Burden's snap drop came with no injury tag, so the Low tier can't be blamed for it.
**Cross-week audit, Wk6 (W 128.20-112.74):** hindsight-best lineup +5.9 (Kamara for Miller, a TD). **Knowable gap: 0.** Every call
followed the rules. The opponent's best bench swaps (Loveland for Watson +7.6, Pierce for Stevenson +9.4) would have beaten us by 1.5,
so the margin was **their mistakes plus Tucker's 2 TDs**, both outside our control. Process slip: trade #17 was planned for Sunday
night and never sent or formally dropped (no cost this time).

**Cross-week audit, Wk7 (L 105.98-114.12):** hindsight-best lineup +22.4 (Corum for Brown, Pitts for Likely, Tucker for Pickens), all against
ECR and outside the windows. **Knowable gap: 0** (the grader finds no ECR swaps on our side). If both teams had followed ECR: L by 7.6, so chance.
Likely (Medium tier, game 3 of 3 back) played 86% of snaps but saw 4 targets: a quiet game, not a limited one. **Process slip:** check #4
confirmed the lineup on 2-day-old ECR; check #5's re-pull found Rodgers over Mahomes (+6.08). Proposed fix: re-pull ECR at every check.

**Cross-week audit, Wk8 (W 99.16-97.48):** hindsight-best lineup +6.4 (Corum for Gordon: Corum's TD, 0.4 ex-TD). **Knowable gap: 0**
(no ECR swaps either side; following ECR on both sides leaves the margin at +1.68). Every decision graded "Right call"; the two coin-flip
losses (Pitts over Hockenson −12.2, Shrader over Fitzgerald −8) were chance. Queen's Strange-for-Washington swap (+3.4, against ECR) would
have beaten us, so the win was luck at the margin, while the Jaguars claim (+13) and Allen over her Herbert were the controllable edge.
Both Q WRs (St. Brown Medium, Pickens High retro) played limited snaps and finished below average; no comparable bench option existed.
**Process slip:** no check logged after Wed (Thu/Fri reports, Vegas, lock-day ECR); cost 0. Ladder record now: High-tier started 2,
both below avg and Limited/bust (Sadiq, Pickens); Medium 3, 2 below avg.

**Week 9 note (2026-11-10):** the other Medium-tier WR, **Pickens (hamstring, limited all week, Q), was inactive**, so he isn't a starter row. Medium play
risk came true; the planned swap (Burden to WR, Corum to FLEX) was made at 8:48am PT, so it cost nothing. Ladder record now: High-tier started 2,
both bad; **Medium started 4, 3 below avg and 2 Limited by snaps** (St. Brown both weeks), plus 1 Medium inactive. Medium is looking like
"expect a slightly reduced game," not "fine." n is still tiny.

**Cross-week audit, Wk9 (L 106.76-117.44):** hindsight-best lineup +17.9 (Concepcion for Kamara +10.4, Corum for Gordon +4.9, Mahomes for Allen +2.6).
No single swap flips it (Concepcion alone is 0.28 short), and every swap that does is inside a coin-flip window (FLEX 6 spots, RB 1 spot, QB 3 spots) or
was a TD-only result (Corum's TD; Gordon wins ex-TD). **Knowable gap: 0.** If both teams had followed ECR: L by 5.3, so chance. Allen (13.86, his
season low) vs. Jefferson (7.3) needed a 17.25-point gap and produced 6.6. Dusty's own miss (Jacobs, 15% snaps, 0.5, over Wilson 9.0 / Johnson 10.4)
didn't matter. Dropped trade #26 would have won it by ~4.8 in hindsight (Coleman 16.8 at our RB2, Dusty's FLEX down to Johnson); the drop was sound
on Yahoo's Evaluate numbers. **No "Wrong call" cells.** One process note: check #9 compared only the two RBs at FLEX; Concepcion (2 FLEX spots behind
Kamara, usage clearly ahead) wasn't weighed directly because suggestion 7's RB lean screened him out.

**Cross-week audit, Wk10 (W 176.54-82.78):** season high and the league's top score. Hindsight-best lineup +13.48 (Mahomes for Allen +12.08, QB1 vs. QB8;
Kamara for Gordon +1.4, two TDs on 25% snaps). **Knowable gap: 0**; no ECR swaps on either side. Rayrays' own misses (Shough over Lock, Myers over Stevens,
Seahawks over Bills, Charbonnet over Price) total ~12 and didn't matter. Every decision graded "Right call"; both Q WRs started and paid off (Pickens 38.0,
St. Brown 23.8). 11 rushing/receiving TDs set the size of the win, but ex-TD we still score ~110.5. **No "Wrong call" cells.** Ladder record now: High
started 3 (2 busts; St. Brown Limited by snaps but saved by 2 TDs); Medium started 5 (3 below avg; Pickens Wk10 above).

**Cross-week audit, Wk11 (L 72.76-95.64):** our season low. Hindsight-best lineup +18.9 (Mahomes for Allen +10.8, QB2 vs. QB4 coin flip broken on implied
total; Loveland for Burden at FLEX +8.1, outside the window) → 91.66, **still a loss**. **Knowable gap: +6.4** (Loveland over Likely: lock-day ECR had Loveland
TE1 vs. TE3, but no Saturday check ran and the Sunday 9:57am check had no time to re-pull; 0.4 ex-TD). If both teams had followed ECR: L by 16.5. Brigid made
no swaps against ECR. Seven of nine starters finished below their position average; ex-TD it's 60.8 vs. 77.6, so this was production, not TDs or lineup.
**One "Wrong call" cell: the lock-day check slipped for the 3rd time (Wk7, Wk8, Wk11).** Proposed: schedule a Sunday ~8:45am PT check at check #1.
Ladder record now: High started 3 (unchanged); Medium started 8 (4 below avg; Pickens Limited by snaps but above avg in Wk11).

**Cross-week audit, Wk12 (L 62.14-99.96):** our new season low. Hindsight-best lineup from the roster: +32.92 (Corum for Brown +24.0, Likely for Loveland +4.5,
Concepcion for Burden +2.8, Mahomes for Allen +1.62) → 95.06, **still a 4.9-point loss**. Keeping Shrader (14) instead of the Sunday-morning McLaughlin (2) add
would have made that hindsight lineup a win by 7.1. **Knowable gap: 0.** The grader's one swap for us (Corum for Gordon, +12.7) uses the 11/29 ranks, which came out
after Corum played on Wednesday; on the 11/25 ranks we had, it was RB21 vs. RB22, a coin flip broken on the rules' usage tiebreak. Burden over Corum at FLEX (FLEX32
vs. 35, later-kickoff tiebreak) cost 21.5 in hindsight, also inside a window. Loveland (the right TE on lock-day ECR) left on his 2nd series: in-game injury. We scored
**zero** rushing/receiving TDs; Brian's starters scored five (Taylor 2, Odunze 2, Mason 1), but ex-TD it's still 62.14 vs. 69.96. Brian left ~27.6 on his bench
(empty DEF with the Giants' 7 on BN; BTJ 1.2 at FLEX over Rodriguez 21.8) and still won easily. **No "Wrong call" cells.** Process notes: check #4 ran at 6:27am PT,
before inactives (partial slip of recurring mistake #5; no inactive starters, cost 0); the owner's 9:14am K swap wasn't logged in the week file (owner
2026-12-01: swapped after seeing Shrader mass-dropped that morning; drop churn alone isn't a reason, so a process slip, harmless move). **Owner decisions (2026-12-01):** log the owner's own moves, approved and applied
(`pre-game-check` Step 3); RB rising-role tiebreak, watch (Rule 1 RB line); QB implied-total tiebreak, kept, decide at the Wk13 post-game.
Ladder record now: High started 3 (unchanged); **Medium started 11, 6 below avg** (St. Brown above; Pickens, Burden below, all Full by snaps).

**Cross-week audit, Wk13 (L 93.38-116.32; 4-9, eliminated):** hindsight-best lineup from the roster: **+27.0** (Concepcion for Pickens +12.1, Likely to FLEX for Burden
+9.2 with Barner at TE +0.9, Judkins for Gordon +4.8) → 120.38, a 4.1-point win. **Knowable gap: 0.** The grader's one swap for us (Brown for Gordon, +3.7) is a 1-spot RB coin
flip (RB21 vs. RB22, 30 experts) broken on the usage tiebreak; Burden over Brown at FLEX (FLEX37 vs. 39) was the ECR favorite in a coin flip; Concepcion (WR26 vs. Pickens WR11)
and Barner (TE12, two MNF TDs; added Sun 9:42am) were outside every window. Russini made no swaps against ECR. TDs went 3-1 to Russini (Gibbs, Irving, Golden vs. Likely);
ex-TD it's 87.38 vs. 98.32, still a loss, so **a production loss** for the 4th week in five. Gordon re-hurt his ankle in Q1, came back, and played 34% of snaps. **No "Wrong
call" cells.** Notes: the usage-vs.-Vegas RB case went to Vegas again (Wk12 and Wk13: Vegas 2-0, usage 0-2; watch); the Bucs claim landed on BN with the DEF slot empty, and
check #2 caught it 3 days before lock (cost 0). Ladder record now: High started 3 (unchanged); **Medium started 12, 6 below avg** (Likely above). Low starters this week: 5,
4 below avg (Gordon in-game; Burden Limited by snaps in the rain).

**Week 14 note (2026-12-14):** both tiered players who weren't Low were **benched**. **Concepcion (Medium: hamstring, limited Wed/Thu, Q tag removed Fri)** played **67% of
snaps vs. 86%** (Wks 12-13), Limited by the snap test, and scored 12.4 (WR avg 15.08, below), though still 5.4 more than Marks, who started over him. **Judkins (High:
concussion protocol)** was ruled out and didn't play. Both reads held: Medium = a reduced game, High = likely out.

**Cross-week audit, Wk14 (W 133.14-112.36; 5-9, eliminated; final after MNF, re-run 2026-12-15; no starter of either team was in it):** hindsight-best lineup from the roster: **+10.4**
(Concepcion for Marks at FLEX +5.4, Bucs for Browns at DEF +5) → 143.54. **Knowable gap: 0**; the grader finds no swaps against ECR for us. Knights: one swap (Lions over
Steelers, 0: both 4, final); their best bench swap (Nabers for D. Smith, 0 on 4 targets) +10.1 against ECR. Ex-TD it's 103.14 vs. 94.36, still a win (TDs 5-3 to us). **No "Wrong
call" cells.** Losses on calls: Marks over Concepcion (−5.4, outside the window at lock; ECR, Vegas and the health tier all said Marks) and Browns over Bucs (−5, a DST near-tie
broken by Vegas). Process: lock-day check ran with a fresh re-pull; the owner's Saturday St. Brown-to-BN slip was caught by the verification and fixed the same day (cost 0).
Ladder record now: High started 3 (unchanged; Judkins benched and out); **Medium started 13, 6 below avg** (Likely above; Concepcion benched, Limited, below).

**Week 15 note (2026-12-22):** two Medium starters, both below average: **Concepcion** (hamstring a week earlier, off every report; Low-Medium at lock) was Limited by the snap test
again (75% vs. 86%) and scored 4.6; **Likely** (groin, game 3 of 3) played full snaps and scored 3.0 on 5 targets. **Judkins (High: concussion, out)** was on IR. The biggest snap
drop came from a **Low** player: St. Brown, 42% vs. 86% with no pre-game tag (now Q in Yahoo; cause not found), so it can't count against the ladder. **Season record: High started
3 (unchanged); Medium started 15, 8 below avg (53%), and 4 of the 15 were Limited by the snap test (St. Brown Wk8 and Wk9, Pickens Wk11, Concepcion Wk15).** Medium reads as
"a coin flip on the result, sometimes a reduced role," not "expect a bad game." For the season-end review.

**Cross-week audit, Wk15 (W 106.04-87.68; 6-9 final, 7th; eliminated; final after MNF, no provisional marks needed: our Chiefs DEF and Mahomes (BN) were the only league
starters/bench in NE-KC, and the Chiefs' 6 was in before this review):** hindsight-best lineup from the roster: **+17.1** (Burden for Concepcion at FLEX +13.6, Barner for Likely
+3.5) → 123.14. **Knowable gap: 0**: Burden vs. Concepcion was a FLEX coin flip (5-6 spots at lock, inside ~10) broken by the written later-kickoff tiebreak, and Barner (TE17)
vs. Likely (TE4) was outside every window with targets agreeing (Likely 11-12 targets/game vs. 2). The grader lists Burden-for-Concepcion as our one swap against ECR (+13.6), inside the
window. Gospel: one swap against ECR (Bass over Smack at K, +5); hindsight-best 108.2 (Love 27.3 on BN for Burrow 17.18), which would have won by 2.2, but only the +5 was
knowable for them. Ex-TD 100.04 vs. 81.68 (TDs 1-1: Corum, Watson): **a production win.** **No "Wrong call" result cells.** One process slip: the lock-day check started at noon PT
instead of ~8:45am (recurring mistake #5, 4th time: Wk7, Wk8, Wk11, Wk15); cost 0 because nothing at 10am needed changing. Ladder: Medium started 15, 8 below avg.

**Week 16 note (2026-12-29):** the ladder's other test went against it. **St. Brown (High: broken rib, Q, decided Monday)** was benched, then played **76% of snaps** (vs. 86% before the injury; Limited by the
snap test) and scored 12.9, above the WR average. **Chase Brown (Medium: ankle, Q)** was benched and ruled inactive. Concepcion (Medium) played a full role and still finished below average. **Medium started 16, 9 below avg, 4 Limited; High
started 3 (unchanged), benched 3 (Kamara and St. Brown both beat the average, Judkins out).** Both unexplained snap drops (Corum, Burden) were Low players.

**Cross-week audit, Wk16 (W 128.14-84.6, consolation semifinal; final after MNF):** hindsight-best lineup from the roster: **+17.0** (St. Brown for Burden +9.2, Barner for Concepcion +4.8, Chiefs for Bucs +3) → 145.14. **Knowable gap: 0 from the
roster, +10.3 with the Gordon add** we recommended 65 minutes before lock (FLEX43 vs. Concepcion's 66; missed, not declined: the owner didn't see it before lock). The grader's St. Brown-for-Burden swap uses Sunday ranks; Burden locked Friday. Rayrays made no swaps against ECR, and their
hindsight-best was 97.5. Ex-TD 104.14 vs. 78.6 (TDs 4-1): **a production win.** **One "Wrong call, cost us points" cell** (Gordon; not the game), and one process slip that cost 0 (check #1's "no game", a scraper bug fixed the same day).
Cause of the late call: Gordon was the top-ranked option Fri 12/25, was cleared that day, and then fell out of the next two checks. Fixed 2026-12-29 (owner approved, all seasons): `pre-game-check` carries every close-call option forward.

**Recently returned** (column added 2026-10-08): "Yes (game N of 2/3)" when the `lineup-advice`
bump applied, meaning within 2 games of the last Q/D/O or missed game, or 3 for soft tissue. Log
those starters even when they have no tag that week. That's the case this column tests.

Wk4 play/limited ratings were assigned retroactively on 2026-10-11. Tiers for Wk4 were assigned retroactively (2026-10-05) from the `week-04.md` injury cache.
Wk5 (logged 2026-10-13): Likely was the only tiered starter. Montgomery had no tag before kickoff and left Wk5 in the 2nd quarter with a groin injury (14% of snaps); that was an in-game injury and he wasn't tiered, so he isn't logged. Wk5 was a 1.56-pt win, so there's no loss to audit.
Weeks 1-3 have no tagged starters worth tiering (Dowdle Wk1-2 was healthy at lineup time).

## Accept as random (don't over-correct)

- Kicker swings (Wk2 McLaughlin +11).
- A just-recovered backup booming (Wk1 Monangai) when he wasn't cleared.
- A low-usage WR spiking out of nowhere (Wk3 Burden).
- Opponent ceiling weeks (Wk1 Rayrays 135.86, 2nd-highest that week).
