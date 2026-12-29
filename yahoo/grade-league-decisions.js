// yahoo/grade-league-decisions.js
//
// League-wide start/sit grading. Every week, all 10 managers make start/sit calls, and each
// one is a free test of our own rules: did the player FantasyPros ECR ranked higher actually
// score more? With all 10 teams that's ~10x the evidence our own roster gives us, and it's
// what tests the coin-flip windows in methodology/rules.md / season-lessons.md.
//
// ECR comes from FantasyPros' archived page for the week (`?week=N`), which keeps its final
// Sunday update, so any completed week can be graded. Each starter in a team's final lineup is
// paired with every eligible ranked bench player, and the ECR favorite is scored (raw points,
// and excluding rushing/receiving TDs). QB, DEF and K starters are also compared across teams
// (crossTeamSummary): DEF and K have no bench to pair with, and only some teams bench a QB.
//
// Usage: node yahoo/grade-league-decisions.js <week | first-last> [--out <file>]
//        node yahoo/grade-league-decisions.js --summary   # every graded week so far
//
// Uses the shared Playwright profile, so don't run it alongside another Yahoo script.

const fs = require('node:fs');
const path = require('node:path');
const { normalizeName } = require('./fantasypros-ecr');

const DATA_DIR = path.join(__dirname, '..', 'seasons', '2026', 'Kicker I Hardly Know Her', 'scouting', 'data');
const USER_TEAM_ID = '2'; // J's Pancakes

// ECR gap at or under which a call counts as a coin flip. RB/QB/FLEX are the 2026 windows from
// season-lessons.md (RB and QB widened 3 → 8 on 2026-11-17). TE's rule is now "toss-up unless one is
// top 3", which isn't a gap; 5 stays as the gap bucket. WR/K/DEF have no window; placeholders.
const WINDOWS = { QB: 8, RB: 8, WR: 5, TE: 5, FLEX: 10, K: 3, DEF: 3 };
const INACTIVE = ['O', 'D', 'IR', 'SUSP'];
const round2 = (n) => Math.round(n * 100) / 100;

const decisionsPath = (week) => path.join(DATA_DIR, `week-${String(week).padStart(2, '0')}-decisions.json`);

// Weeks 16-17 are the playoffs: seeds 9-10 have no game, so nobody is setting those lineups and
// they aren't start/sit evidence (owner decision 2026-12-29, all seasons). Keeps only teams in one
// of the week's pairings, both brackets included. No pairings at all means the scrape failed, so
// throw rather than grade nothing. Weeks 1-15 are returned untouched (everyone plays).
const PLAYOFF_WEEKS = [16, 17];

function teamsWithGame(week, teams, pairings) {
  if (!PLAYOFF_WEEKS.includes(week)) return teams;
  if (!pairings.length) throw new Error(`NO_PAIRINGS: found no week ${week} matchups, so can't tell which teams have a game`);
  const playing = new Set(pairings.flatMap((p) => [p.teamAId, p.teamBId]));
  return teams.filter((t) => playing.has(t.teamId));
}

// Per team, each rostered player's positional ECR and FLEX ECR for the week. ecrIndex is
// scout-league.js's buildEcrIndex() over that week's rankings.
function snapshotFromRosters(teams, ecrIndex) {
  const out = {};
  for (const t of teams) {
    const players = {};
    for (const p of t.roster) {
      if (!p.playerName) continue;
      const r = ecrIndex.pos(p);
      const f = ['RB', 'WR', 'TE'].includes(p.position) ? ecrIndex.flex(p) : null;
      players[normalizeName(p.playerName)] = { name: p.playerName, position: p.position, ecr: r ? r.ecr : null, flexEcr: f ? f.ecr : null };
    }
    out[t.teamId] = { teamName: t.teamName, players };
  }
  return { teams: out };
}

function rankFor(snapPlayer, group) {
  if (!snapPlayer) return null;
  return group === 'FLEX' ? snapPlayer.flexEcr : snapPlayer.ecr;
}

function exTd(points, position, tds) {
  return ['RB', 'WR', 'TE'].includes(position) ? points - 6 * (tds ?? 0) : points;
}

function compare(a, b) {
  if (a > b) return true;
  if (a < b) return false;
  return null;
}

// finalRoster: Yahoo roster rows for the completed week (final lineup and points).
function decisionPairs({ week, teamId, teamName, finalRoster, snapshot, tdsByName }) {
  const snapTeam = snapshot.teams[teamId];
  if (!snapTeam) return [];
  const lookup = (p) => snapTeam.players[normalizeName(p.playerName)];
  const usable = (p) => p.playerName && Number.isFinite(p.points) && !INACTIVE.includes(p.injuryStatus) && lookup(p);

  const starters = finalRoster.filter((p) => !['BN', 'IR'].includes(p.selected_position) && usable(p));
  const bench = finalRoster.filter((p) => p.selected_position === 'BN' && usable(p));
  const tds = (p) => tdsByName.get(normalizeName(p.playerName)) ?? 0;
  const pairs = [];
  for (const s of starters) {
    const slot = s.selected_position;
    const group = slot === 'W/R/T' ? 'FLEX' : slot;
    for (const b of bench) {
      const eligible = group === 'FLEX' ? ['RB', 'WR', 'TE'].includes(b.position) : b.position === slot;
      if (!eligible) continue;
      const sr = rankFor(lookup(s), group);
      const br = rankFor(lookup(b), group);
      if (sr == null || br == null || sr === br) continue;
      const followed = sr < br;
      const fav = followed ? s : b;
      const other = followed ? b : s;
      const gap = Math.abs(sr - br);
      pairs.push({
        week, teamId, team: teamName, slot, group,
        starter: s.playerName, starterPos: s.position, starterRank: sr, starterPts: s.points,
        bench: b.playerName, benchPos: b.position, benchRank: br, benchPts: b.points,
        gap, window: WINDOWS[group], insideWindow: gap <= WINDOWS[group],
        managerFollowedEcr: followed, favorite: fav.playerName,
        favoriteWon: compare(fav.points, other.points),
        favoriteWonExTd: compare(exTd(fav.points, fav.position, tds(fav)), exTd(other.points, other.position, tds(other))),
        pointsLostVsFavorite: followed ? 0 : round2(b.points - s.points),
      });
    }
  }
  return pairs;
}

// One row per group × inside/outside the window. Ties (favoriteWon null) aren't counted.
function summarize(pairs) {
  const rows = new Map();
  for (const p of pairs) {
    if (p.favoriteWon == null) continue;
    const key = `${p.group}|${p.insideWindow}`;
    if (!rows.has(key)) {
      rows.set(key, { group: p.group, insideWindow: p.insideWindow, n: 0, favoriteWon: 0, favoriteWonExTd: 0, againstEcr: 0, againstEcrPointsLost: 0 });
    }
    const r = rows.get(key);
    r.n++;
    if (p.favoriteWon) r.favoriteWon++;
    if (p.favoriteWonExTd) r.favoriteWonExTd++;
    if (!p.managerFollowedEcr) {
      r.againstEcr++;
      r.againstEcrPointsLost = round2(r.againstEcrPointsLost + p.pointsLostVsFavorite);
    }
  }
  const order = Object.keys(WINDOWS);
  return [...rows.values()]
    .map((r) => ({
      group: r.group, insideWindow: r.insideWindow, n: r.n,
      favoriteWon: r.favoriteWon, favoriteWonPct: Math.round((100 * r.favoriteWon) / r.n),
      favoriteWonExTd: r.favoriteWonExTd, favoriteWonExTdPct: Math.round((100 * r.favoriteWonExTd) / r.n),
      againstEcr: r.againstEcr, againstEcrPointsLost: r.againstEcrPointsLost,
    }))
    .sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || (b.insideWindow - a.insideWindow));
}

// FLEX ECR seemed to overrate WRs against RBs in this half-PPR league (season-lessons.md, FLEX
// section). For RB-vs-WR FLEX pairs: how often the ECR favorite won, split by the favorite's
// position, overall and within FLEX_CLOSE spots.
const FLEX_CLOSE = 25;

function flexRbVsWr(pairs) {
  const rows = new Map();
  for (const p of pairs) {
    if (p.group !== 'FLEX' || p.favoriteWon == null) continue;
    const favPos = p.favorite === p.starter ? p.starterPos : p.benchPos;
    const otherPos = p.favorite === p.starter ? p.benchPos : p.starterPos;
    if (!((favPos === 'RB' && otherPos === 'WR') || (favPos === 'WR' && otherPos === 'RB'))) continue;
    if (!rows.has(favPos)) rows.set(favPos, { favored: favPos, n: 0, favoriteWon: 0, closeN: 0, closeWon: 0 });
    const r = rows.get(favPos);
    r.n++;
    if (p.favoriteWon) r.favoriteWon++;
    if (p.gap <= FLEX_CLOSE) {
      r.closeN++;
      if (p.favoriteWon) r.closeWon++;
    }
  }
  return ['RB', 'WR'].filter((pos) => rows.has(pos)).map((pos) => {
    const r = rows.get(pos);
    return { favored: r.favored, n: r.n, favoriteWon: r.favoriteWon, favoriteWonPct: Math.round((100 * r.favoriteWon) / r.n), closeN: r.closeN, closeWon: r.closeWon };
  });
}

function printFlexRbVsWr(rows) {
  console.log('\nFLEX, RB vs. WR calls:\n');
  console.log(`| FLEX ECR preferred | Pairs | He scored more | Within ${FLEX_CLOSE} spots |`);
  console.log('|---|---|---|---|');
  for (const r of rows) console.log(`| the ${r.favored} | ${r.n} | ${r.favoriteWon} (${r.favoriteWonPct}%) | ${r.closeWon} of ${r.closeN} |`);
}

// The lineup ECR would have set, one swap per against-ECR starter: each takes his best-ranked
// favored bench player not already used by an earlier slot (a bench player can only start once).
// gain = bench points − starter points, so positive means following ECR would have scored more.
function ecrSwaps(pairs, teamId) {
  const best = new Map();
  for (const p of pairs) {
    if (p.teamId !== teamId || p.managerFollowedEcr) continue;
    const key = `${p.slot}|${p.starter}`;
    if (!best.has(key)) best.set(key, []);
    best.get(key).push(p);
  }
  const used = new Set();
  const swaps = [];
  for (const options of best.values()) {
    const pick = options.filter((p) => !used.has(p.bench)).sort((a, b) => a.benchRank - b.benchRank)[0];
    if (!pick) continue;
    used.add(pick.bench);
    swaps.push({ slot: pick.slot, starter: pick.starter, bench: pick.bench, gain: round2(pick.benchPts - pick.starterPts) });
  }
  return swaps;
}

// Our game re-scored as if both teams had followed ECR. pairing is getPairings()'s row for our game.
function matchupReplay(pairs, pairing, teamId) {
  const weAreA = pairing.teamAId === teamId;
  const theirId = weAreA ? pairing.teamBId : pairing.teamAId;
  const ourScore = weAreA ? pairing.teamAScore : pairing.teamBScore;
  const theirScore = weAreA ? pairing.teamBScore : pairing.teamAScore;
  const ourSwaps = ecrSwaps(pairs, teamId);
  const theirSwaps = ecrSwaps(pairs, theirId);
  const sum = (swaps) => swaps.reduce((t, s) => t + s.gain, 0);
  const margin = round2(ourScore - theirScore);
  return {
    opponent: weAreA ? pairing.teamBName : pairing.teamAName,
    ourScore, theirScore, margin, ourSwaps, theirSwaps,
    ecrMargin: round2(margin + sum(ourSwaps) - sum(theirSwaps)),
  };
}

// Per manager across graded weeks: against-ECR swaps (ecrSwaps, so a bench player counts once a
// week), how many paid off, and the net effect on their score (positive = gained them points).
// weeks: [{ week, pairs }]. A team counts a game for each week it has any pairs.
function managerHabits(weeks) {
  const rows = new Map();
  for (const { pairs } of weeks) {
    for (const teamId of new Set(pairs.map((p) => p.teamId))) {
      const team = pairs.find((p) => p.teamId === teamId).team;
      if (!rows.has(teamId)) rows.set(teamId, { team, games: 0, calls: 0, paidOff: 0, cost: 0, net: 0 });
      const r = rows.get(teamId);
      r.games++;
      for (const s of ecrSwaps(pairs, teamId)) {
        r.calls++;
        if (s.gain < 0) r.paidOff++;
        if (s.gain > 0) r.cost++;
        r.net = round2(r.net - s.gain);
      }
    }
  }
  return [...rows.values()].sort((a, b) => b.calls - a.calls);
}

function printManagerHabits(rows) {
  console.log('\nManager habits (calls against ECR, from ecrSwaps):\n');
  console.log('| Team | Games | Calls against ECR | Paid off / cost | Net effect on their score |');
  console.log('|---|---|---|---|---|');
  for (const r of rows) console.log(`| ${r.team} | ${r.games} | ${r.calls} | ${r.paidOff} / ${r.cost} | ${r.net > 0 ? '+' : ''}${r.net} |`);
}

function printMatchups(rows) {
  console.log('\nOur games, re-scored as if both teams had followed ECR:\n');
  console.log('| Wk | Opponent | Margin | Our swaps | Their swaps | Margin if both followed ECR |');
  console.log('|---|---|---|---|---|---|');
  const fmt = (swaps) => swaps.map((s) => `${s.bench} for ${s.starter} ${s.gain > 0 ? '+' : ''}${s.gain}`).join('; ') || 'none';
  for (const { week, matchup: m } of rows) {
    console.log(`| ${week} | ${m.opponent} | ${m.margin} | ${fmt(m.ourSwaps)} | ${fmt(m.theirSwaps)} | ${m.ecrMargin} |`);
  }
}

// QB, DEF and K: every team starts one. No one benches a DEF or K, and only some teams bench a QB,
// so decisionPairs sees little of them. Instead record each team's starter with its ECR, and
// compare starters across teams (below).
const CROSS_TEAM_POSITIONS = ['QB', 'DEF', 'K'];
const TIERS = [[1, 5, '1-5'], [6, 12, '6-12'], [13, Infinity, '13+']];

function crossTeamStarters({ week, teamId, teamName, finalRoster, snapshot }) {
  const snapTeam = snapshot.teams[teamId];
  if (!snapTeam) return [];
  return finalRoster
    .filter((p) => CROSS_TEAM_POSITIONS.includes(p.selected_position) && p.playerName && Number.isFinite(p.points))
    .map((p) => {
      const snap = snapTeam.players[normalizeName(p.playerName)];
      return { week, teamId, team: teamName, position: p.selected_position, player: p.playerName, rank: snap?.ecr ?? null, points: p.points };
    })
    .filter((s) => s.rank != null);
}

// Did the better-ranked of two teams' starters (same week, same position) score more? Plus
// average points by ECR tier. Ties and equal ranks aren't counted as pairs.
function crossTeamSummary(starters) {
  const pairs = [];
  const tiers = [];
  for (const position of CROSS_TEAM_POSITIONS) {
    const rows = starters.filter((s) => s.position === position);
    let n = 0;
    let won = 0;
    for (const week of new Set(rows.map((s) => s.week))) {
      const wk = rows.filter((s) => s.week === week);
      for (let i = 0; i < wk.length; i++) {
        for (let j = i + 1; j < wk.length; j++) {
          const [a, b] = wk[i].rank < wk[j].rank ? [wk[i], wk[j]] : [wk[j], wk[i]];
          if (a.rank === b.rank || a.points === b.points) continue;
          n++;
          if (a.points > b.points) won++;
        }
      }
    }
    if (n) pairs.push({ position, n, favoriteWon: won, favoriteWonPct: Math.round((100 * won) / n) });
    for (const [lo, hi, tier] of TIERS) {
      const inTier = rows.filter((s) => s.rank >= lo && s.rank <= hi);
      if (inTier.length) {
        tiers.push({ position, tier, n: inTier.length, avgPoints: round2(inTier.reduce((t, s) => t + s.points, 0) / inTier.length) });
      }
    }
  }
  return { pairs, tiers };
}

function printCrossTeamSummary({ pairs, tiers }) {
  console.log('\nQB/DEF/K, starters compared across teams (same week):\n');
  console.log('| Position | Pairs | Better-ranked starter scored more |');
  console.log('|---|---|---|');
  for (const r of pairs) console.log(`| ${r.position} | ${r.n} | ${r.favoriteWon} (${r.favoriteWonPct}%) |`);
  console.log('\n| Position | ECR tier | Starters | Avg points |');
  console.log('|---|---|---|---|');
  for (const t of tiers) console.log(`| ${t.position} | ${t.tier} | ${t.n} | ${t.avgPoints} |`);
}

function printSummary(rows) {
  console.log('| Group | ECR gap | Pairs | ECR favorite won | Excl. TDs | Calls against ECR | Points lost going against ECR |');
  console.log('|---|---|---|---|---|---|---|');
  for (const r of rows) {
    const gap = r.insideWindow ? `≤${WINDOWS[r.group]} (coin-flip window)` : `>${WINDOWS[r.group]}`;
    console.log(`| ${r.group} | ${gap} | ${r.n} | ${r.favoriteWon} (${r.favoriteWonPct}%) | ${r.favoriteWonExTd} (${r.favoriteWonExTdPct}%) | ${r.againstEcr} | ${r.againstEcrPointsLost} |`);
  }
}

async function loadTds(week) {
  const { getWeekStats, getPlayersMap } = require('./sleeper-stats');
  await getPlayersMap(); // refreshes the on-disk Sleeper player cache when stale
  const players = JSON.parse(fs.readFileSync(path.join(__dirname, '.cache', 'sleeper-players.json'), 'utf8')).players;
  const stats = await getWeekStats(2026, week);
  const byName = new Map();
  for (const p of Object.values(players)) {
    if (!p.full_name || !['RB', 'WR', 'TE'].includes(p.position)) continue;
    const st = stats.get(p.player_id);
    if (st) byName.set(normalizeName(p.full_name), (st.rush_td ?? 0) + (st.rec_td ?? 0));
  }
  return byName;
}

async function gradeWeek(context, week, outFile) {
  const { buildEcrIndex, fetchAllEcr } = require('./scout-league');
  const { getStandings } = require('./pages/standings-page');
  const { getRoster } = require('./pages/roster-page');
  const { getPairings } = require('./pages/matchup-page');
  const ecrByPos = await fetchAllEcr(week);
  if (ecrByPos.QB.week !== week) throw new Error(`ECR_WEEK_MISMATCH: FantasyPros returned week ${ecrByPos.QB.week} for week ${week}`);
  const tdsByName = await loadTds(week);

  const page = await context.newPage();
  const allTeams = await getStandings(page);
  const pairings = await getPairings(page, week);
  const teams = teamsWithGame(week, allTeams, pairings);
  const skippedTeams = allTeams.filter((t) => !teams.includes(t)).map((t) => t.teamName);
  const pairing = pairings.find((p) => p.teamAId === USER_TEAM_ID || p.teamBId === USER_TEAM_ID);
  // One tab per team, same as get-all-rosters.js, so navigations don't race.
  const rosters = await Promise.all(teams.map(async (t) => {
    const tp = await context.newPage();
    try {
      return await getRoster(tp, t.teamId, { week });
    } finally {
      await tp.close();
    }
  }));
  const withRosters = teams.map((t, i) => ({ teamId: t.teamId, teamName: t.teamName, roster: rosters[i].roster }));
  const snapshot = snapshotFromRosters(withRosters, buildEcrIndex(ecrByPos));
  const pairs = withRosters.flatMap((t) => decisionPairs({
    week, teamId: t.teamId, teamName: t.teamName, finalRoster: t.roster, snapshot, tdsByName,
  }));
  const starters = withRosters.flatMap((t) => crossTeamStarters({
    week, teamId: t.teamId, teamName: t.teamName, finalRoster: t.roster, snapshot,
  }));
  const matchup = pairing ? matchupReplay(pairs, pairing, USER_TEAM_ID) : null;

  const file = outFile ?? decisionsPath(week);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ week, ecrLastUpdated: ecrByPos.QB.lastUpdated, gradedAt: new Date().toISOString(), skippedTeams, matchup, pairs, starters }, null, 1));
  console.log(`Week ${week} (ECR updated ${ecrByPos.QB.lastUpdated}): ${pairs.length} pairs, ${starters.length} QB/DEF/K starters → ${file}`);
  if (skippedTeams.length) console.log(`Skipped, no week ${week} game: ${skippedTeams.join(', ')}`);
  return { pairs, starters, matchup };
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--summary') {
    const files = fs.existsSync(DATA_DIR) ? fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('-decisions.json')).sort() : [];
    const data = files.map((f) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), 'utf8')));
    const pairs = data.flatMap((d) => d.pairs);
    console.log(`Weeks graded: ${files.map((f) => Number(f.slice(5, 7))).join(', ') || 'none'}. Pairs: ${pairs.length}.\n`);
    printSummary(summarize(pairs));
    printFlexRbVsWr(flexRbVsWr(pairs));
    printMatchups(data.filter((d) => d.matchup));
    printManagerHabits(managerHabits(data));
    printCrossTeamSummary(crossTeamSummary(data.flatMap((d) => d.starters ?? [])));
    return;
  }
  const m = /^(\d+)(?:-(\d+))?$/.exec(args[0] ?? '');
  if (!m) {
    console.error('Usage: node yahoo/grade-league-decisions.js <week | first-last> [--out <file>] | --summary');
    process.exit(1);
  }
  const first = Number(m[1]);
  const last = Number(m[2] ?? m[1]);
  const oi = args.indexOf('--out');
  const outFile = oi >= 0 && first === last ? args[oi + 1] : null;

  const { launchContext } = require('./browser');
  const context = await launchContext();
  const all = [];
  const starters = [];
  const matchups = [];
  try {
    for (let w = first; w <= last; w++) {
      const r = await gradeWeek(context, w, outFile);
      all.push(...r.pairs);
      starters.push(...r.starters);
      if (r.matchup) matchups.push({ week: w, matchup: r.matchup });
    }
  } finally {
    await context.close();
  }
  console.log('');
  printSummary(summarize(all));
  printFlexRbVsWr(flexRbVsWr(all));
  printMatchups(matchups);
  printCrossTeamSummary(crossTeamSummary(starters));
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = { teamsWithGame, snapshotFromRosters, decisionPairs, summarize, crossTeamStarters, crossTeamSummary, flexRbVsWr, ecrSwaps, matchupReplay, managerHabits, WINDOWS, decisionsPath };
