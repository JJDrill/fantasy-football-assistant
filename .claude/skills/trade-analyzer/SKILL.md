---
name: trade-analyzer
description: Use when the user wants help evaluating a specific trade offer in the "Kicker? I Hardly Know Her" Yahoo league.
---

# Trade Analyzer

Evaluates a specific trade: players the user gives up vs. players they receive.

**Owner reports:** follow `methodology/owner-reports.md` for everything the owner reads (full player names always; moves as one numbered
list with reasons and a PT deadline; the weekly schedule).

## Steps

1. Ask the user (if not already stated) exactly which players are on each side of the
   trade, and which team they're trading with.
2. **Try live data first, if it's available:**
   - Check whether `yahoo/get-matchup.js` (or the equivalent roster fetch) exists and works.
     If so, use it to see the user's full current roster for context.
   - If unavailable, fall through to the manual path — expected until OAuth + Yahoo API
     approval are done.
3. **Manual path (used until live data works):**
   - Ask the user to paste or screenshot their current full roster from the Yahoo app, so
     you can assess positional depth and how the trade affects it. Ask about the other
     team's roster too, if the user knows it or can share it — helpful but not required.
4. Check `seasons/2026/Kicker I Hardly Know Her/reference/2026_League_Rules.pdf` for trade rules: max 15 trades/season, deadline
   November 21 2026 (Yahoo's `League_Settings.pdf` says November 28; the rules say to tell the commissioner
   about a conflict, so treat Nov 21 as the deadline until it's settled), and that 3 league veto votes cancel a trade — mention these if
   relevant (e.g. if it's getting close to the deadline).
5. **Before any verdict, check these** (added 2026-11-03, after #24 and #26 were both called fair and Yahoo's Evaluate
   screen showed them lopsided):
   - **Bye weeks:** every player received vs. our byes. Never claim a player "covers" a bye without checking his own bye.
   - **Yahoo's Evaluate screen:** say what it's likely to show for each side (Yahoo projects optimal lineups week by week, so a
     player who wouldn't start for us adds ~0, and a team with an empty or Out starter gains that player's full projection),
     and ask the user to check it before sending. If it's lopsided either way (roughly 3x or a 20+ point gap), it isn't
     "fair": say who it favors, and weigh veto risk and fairness to the other manager.
   - Also note if the partner is a **direct playoff rival** (`playoff-odds.js`): help to them counts against us.

6. Give a clear verdict: favors user / favors other team / fair, with the main reasoning
   (positional value, depth impact, rest-of-season outlook, bye weeks) using your general
   knowledge of the players involved.
   If the owner should act, end with numbered steps (`methodology/owner-reports.md` section 3): send, accept or reject the trade, then any
   drop or lineup move it needs. If not, say "No moves needed."
7. **Always record the result in `seasons/2026/Kicker I Hardly Know Her/trades.md`**, with no need to ask first. If the
   trade already has an entry, update it (add a dated `**Update (YYYY-MM-DD):**` line and
   correct the `**Status:**`). Otherwise append a new numbered section following the
   file's existing format: header `## N. <give> ↔ <receive> (vs. <team>) — <status> <date>`,
   then `**Status:**`, `**Give:**`/`**Receive:**`, the verdict with its reasoning and cited
   sources, and anything to watch for. Log trades that were analyzed but never sent, and
   ideas dropped before proposing, too. The file is the season's record of every trade
   considered.
