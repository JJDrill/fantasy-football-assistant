# 2026 Weekly Challenges

Source: `2026_League_Rules.pdf` and `FFL_2026_Weekly_Challenges_Mobile.pdf` (this directory).
$10 prize per week, 15 weeks (Weeks 1-15). Only players in the stated lineup position
count unless a challenge says otherwise.

| Week | Name | Rule |
|------|------|------|
| 1 | Revis and Butthead | Highest-scoring player or D/ST left on the bench, league-wide. |
| 2 | You're Killin' Me, Smalls | Among winning teams, the lowest-scoring starter in a winning lineup. |
| 3 | Scobee Snacks | Highest-scoring starting kicker, league-wide. |
| 4 | Give It Away, Give It Away Now | Starting QB with the most interceptions thrown. |
| 5 | Gotta Catch Jamaal | Starting RB with the most fantasy points. |
| 6 | Sack Up | Team defense (DEF slot) with the most sacks league-wide. Tie broken by highest team fantasy score that week. |
| 7 | Gronk Memorial Challenge | Starting TE whose receiving yardage is closest to 69 (over or under). |
| 8 | Jerry Rice Week | Highest-scoring starting WR, league-wide. |
| 9 | If at First You Don't Succeed | Starting QB with the most incomplete passes. |
| 10 | Horseshoes and Hand Grenades | Losing team with the smallest margin of defeat. |
| 11 | Fatality! | Winning team with the largest margin of victory. |
| 12 | Uncle Rico | Starting QB with the most fantasy points. |
| 13 | Come On! | Highest-scoring team that still loses its matchup. |
| 14 | Closest to 21 | Any starter closest to 21 fantasy points without going over. |
| 15 | Longest Pass | Starting QB who threw the longest single pass. No tiebreak in the rules. **Owner decision (2026-12-05): show ties and flag them for the commissioner** (applies to every week without a written tiebreak; see below). |

Administration: scoring source is final Yahoo scoring after stat corrections. Contact the
commissioner for questions or scoring errors.

## Ties (owner decision, 2026-12-05)

Only Week 6 has a tiebreak in the rules. For every other week, a tie is shown as a tie,
never settled by us: `yahoo/run-challenge.js` lists every tied team with its player and value,
names no winner when 1st is tied, and marks it "TIE: ask the commissioner". Places below a tie
share ranks the usual way (two tied for 1st, then 3rd), and ties for 2nd or 3rd are shown the
same way. This matches how the Wk3 (kicker) and Wk9 (incompletions) ties were already recorded.

**Week 14 (Closest to 21):** St. Brown (ours) and Queen of the Damned's Carnell Tate tied for 1st at 20.2.
Owner decision (2026-12-14): it stays a tie; the owner will not ask the commissioner.
Re-check 2026-12-15 (owner saw St. Brown at 20.5 on Yahoo): live Yahoo scrape and Sleeper both still show 20.2 (10 rec, 92 yds, 1 TD); still a tie, MNF final. Stat corrections finalize Thu 2026-12-17.

**Week 15 (Longest Pass): WON by J's Pancakes (Josh Allen)** (source: owner, 2026-12-23; replaces the tie). Our data had Allen and
Queen of the Damned's Brock Purdy tied for 1st at 50 yds (Sleeper `pass_lng`, final after MNF, pre-stat-correction; Mahomes 19 on MNF was on our bench), Burrow (Gospel)
3rd at 47. Owner decision (2026-12-22) had been to let the tie stand like Wk14. On 2026-12-23 the owner reported that we won; how the tie was settled was not
recorded. The owner closed out the week: no post-stat-correction re-run.

## Resolved: superflex / IDP mismatch (flagged 2026-08-18, fixed 2026-08-26)

Earlier versions of this pack referenced a "starter or superflex" QB in Weeks 4, 9, and 15,
and built Week 6 entirely around a "starting IDP" — but this league's actual roster (per
`League_Settings.pdf`, this directory) is `QB, WR, WR, RB, RB, TE, W/R/T, K, DEF, BN×6, IR×2`,
with **no superflex/OP slot and no IDP slot**. Week 6 as originally written had no eligible
players, and the superflex clause in Weeks 4/9/15 could never apply.

The commissioner reissued `FFL_2026_Weekly_Challenges_Mobile.pdf` on 2026-08-26 with the
mismatch fixed: Weeks 4/9/15 now just say "QB" (no superflex mention), and Week 6 was
redefined from "starting IDP" to "the defensive team [DEF slot] with the most sacks in the
league" — a stat this league's roster actually has. The table above reflects the corrected
wording; `yahoo/challenge-config.js` was updated to match (Week 6 now evaluates the `DEF`
slot's sack total instead of the never-eligible IDP positions).
