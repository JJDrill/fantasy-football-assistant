---
name: waiver-targets
description: Use when the user wants waiver-wire or free-agent pickup suggestions for the "Kicker? I Hardly Know Her" Yahoo league.
---

# Waiver Targets

Suggests free agents worth adding, given the user's roster needs.

**Owner reports:** follow `methodology/owner-reports.md` for everything the owner reads (full player names always; moves as one numbered
list with reasons and a PT deadline; the weekly schedule).

## Steps

1. Determine the position(s) of interest, if any (e.g. "I need a WR"), or consider all
   positions.
2. **Try live data first, if it's available:**
   - Check whether `yahoo/get-free-agents.js` exists. If it exists,
     run `node yahoo/get-free-agents.js <position>` (or without a position for all) to see
     currently-available free agents, and `node yahoo/get-matchup.js <current week>` (or
     `yahoo/smoke-test-roster.js`) to see the user's current roster.
   - If any of these are missing or error, fall through to the manual path — expected until
     OAuth + Yahoo API approval are done and the scripts are built.
3. **Manual path (used until live data works):**
   - Ask the user to paste or screenshot their current roster and, separately, the waiver
     wire / available-players list for the position(s) they're interested in from the Yahoo
     app.
4. Cross-reference `seasons/2026/Kicker I Hardly Know Her/reference/2026_League_Rules.pdf` for the season acquisition cap (60
   total) — remind the user this cap exists, and ask/note how many they've used if that's
   known.
5. **Check the roster can take an add** (added 2026-12-29, owner approved): list every IR-slotted player with no O/IR tag (each blocks all
   claims, Error #845), count active players against 15, and work out the drops needed. Give the claim deadline in PT.
6. Recommend 2-3 specific pickups with one-line reasoning each (role, opportunity, matchup),
   using your general knowledge since neither the live data nor manual pastes include
   forward-looking projections.
   Write them as numbered claim steps in claim order, each with its drop, then the backups, and say what happens if each claim
   wins or fails (`methodology/owner-reports.md` sections 1 and 3).
