# Owner Reports: Schedule, Names and Move Steps

The one shared place for how anything the owner reads is written and when the checks run. Every skill points here; don't copy these
rules into a skill. Owner-approved 2026-12-29, all seasons.

## 1. Weekly schedule (PT)

| When | Check | Main job |
|---|---|---|
| Tue 7:00am | Post-game review | Last week, backward-looking |
| **Tue 8:00am** | **First pre-game check of the week** | **Waivers lead.** Claims have to be in before they process Tuesday night |
| Thu 3:00pm | Re-check | **Confirm which claims went through**, then practice reports and Thursday's lock |
| Sat 4:00pm | Saturday check | Final injury reports, Saturday locks |
| Sun 8:45am | Lock-day check | Inactives, fresh ranks, before the 10:00am lock |

There is no Wednesday check (the first check moved from Wed 9:00am on 2026-12-29). Orca automations run the schedule. If a time changes, change it here.

**Making moves in Yahoo** (added 2026-12-29, owner approved): checks only read and recommend. Only the `make-moves` skill clicks, and only for a numbered
list the owner approved: lineup swaps, and (added 2026-12-29) waiver claims with a named add, drop and order. Approving swaps never approves claims.
**Creating, ordering and canceling claims is switched off for the rest of the 2026 season** (owner, 2026-12-29): the owner makes any claim by hand. First live use
is next season, on a low-stakes claim the owner approves, with no other claim pending. Approved lineup swaps stay available. Free-agent
adds, plain drops, IR moves and trades stay with the owner. It has its own Chrome profile, so it can't break a check's login, but don't run it during a check: the check could read a half-made lineup.

**Tuesday 8:00am notes**
- **Don't overlap the post-game review.** Both use the one Yahoo browser profile. If the review hasn't been committed yet, do the non-Yahoo work first and
  run the Yahoo scripts once it has finished.
- **Check the rankings are for the new week** (`week` in the `fantasypros-ecr.js` output). If they are still last week's, say so and re-pull before
  naming claims. Early ranks have few experts, so label them early.
- Practice reports mostly aren't out. Say which start/sit calls wait for Thursday or later. **Claims don't wait.**

**What the first check leads with, before the lineup:**
1. **Claim deadline in PT** (normally Tue 11:59pm; confirm the waiver date Yahoo shows on each player).
2. **IR blocks:** every player in an IR slot who no longer has an O or IR tag. Each one blocks all adds and claims (Error #845).
3. **Targets**, each with the reason and who he would replace.
4. **Drops:** the count from the live roster (active players, open spots, IR players coming back), and the player to drop for each claim.
5. **Backup claims in order**, and what happens if each one wins or fails.

**What the Thursday check confirms:** which claim won, that the right player was dropped, where the new player landed (a claimed player lands on the
bench and never starts by himself), and the step to start him if he should start. If every claim failed, look at who is a free agent now.

## 2. Full names

Always write a player's **full name**, everywhere the owner reads it: summaries, tables, reports, chart labels, steps, questions, week files and
commit messages. Never a surname alone, even on second mention. Similar names can cause a wrong swap (Chase Brown and Amon-Ra St. Brown).

- Name a defense in full: **Kansas City Chiefs DEF**, not "Chiefs" or "KC". The Yahoo scripts print this form (`yahoo/player-names.js`).
- Keep suffixes that Yahoo shows (Luther Burden III, KC Concepcion Jr.).
- Expand any short name or team code that comes from a source before writing it down.
- Before finishing, re-read the text for surnames on their own. Files written before 2026-12-29 stay as they are.

## 3. Move steps

Give every recommended lineup or roster change as **one numbered list**, one move per step, in an order Yahoo accepts, each with its reason. The deadline
in PT sits above the list. If a step has a later deadline than the list, put it at the end of that step.

**Do these by Tue 12/29 11:59pm PT:**
1. Move Player A out of IR to WR - reason for the move
2. Move Player B out of BN to WR - reason for the move
3. Create a waiver claim for Player C, dropping Player D - reason for the waiver
4. Create a waiver claim for Player E, dropping Player D - reason for the backup claim

- **A displaced player gets his own step** saying where he goes ("Move Player F out of WR to BN - Player B takes his spot"). If Yahoo moves him
  automatically as part of the swap, still list it and say "(Yahoo does this in the swap)".
- **A plain drop is its own step** ("Drop Player G - reason"). In a claim, say that the dropped player stays on the roster until the claim processes.
- **An add of a free agent** is written "Add Player H, dropping Player G - reason".
- **No moves:** say "No moves needed." Don't leave the list out.
- Conditional moves ("only if he's inactive") go in a separate list with the condition above it.

**Check the order against the live roster before writing it.** Walk through the list one step at a time and track the roster after each step:
1. **Size:** never more than 15 active players. Moving someone out of IR needs an open spot, so a drop may have to come first.
2. **IR blocks:** clear every untagged IR player before any add or claim.
3. **No empty starting slot:** put the replacement in before dropping or benching a starter. (2026-12-29: dropping the Tampa Bay Buccaneers DEF before
   moving the Kansas City Chiefs DEF in left the DEF slot empty for a few minutes.)
4. **Eligibility and locks:** each player can play the slot he is sent to, and nobody in the step has kicked off.
5. **Claims:** first choice first. A backup claim normally names the **same** drop, so only one can win; use a different drop only if we want both players.

In the HTML report, use the `steps` block (`yahoo/render-report.js`).
