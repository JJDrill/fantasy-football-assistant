// yahoo/evaluate-challenge.js

function playerMatchesPositions(player, positions, includeSuperflex) {
  if (positions === 'any') return true;
  const startedInSuperflexSlot = ['OP', 'SUPERFLEX', 'W/R/T/Q'].includes(player.selected_position);

  if (positions.includes(player.position)) {
    if (player.position === 'QB' && startedInSuperflexSlot) {
      // A QB started in a superflex/OP slot only counts when the challenge
      // explicitly allows it. No current challenge sets includeSuperflex: true
      // (this league's roster has no superflex/OP slot), but the check stays
      // in case that ever changes.
      return Boolean(includeSuperflex);
    }
    return true;
  }
  return false;
}

function isStarter(player) {
  return player.selected_position && player.selected_position !== 'BN' && player.selected_position !== 'IR';
}

function isBench(player) {
  return player.selected_position === 'BN';
}

function buildPool(config, teams) {
  const pool = [];
  for (const team of teams) {
    if (config.teamFilter === 'winners' && !team.isWinner) continue;
    if (config.teamFilter === 'losers' && team.isWinner) continue;
    for (const player of team.players) {
      const positionOk = playerMatchesPositions(player, config.positions, config.includeSuperflex);
      if (!positionOk) continue;
      if (config.pool === 'starters' && !isStarter(player)) continue;
      if (config.pool === 'bench' && !isBench(player)) continue;
      const value = Number(player[config.stat]);
      if (Number.isNaN(value)) continue;
      // team.teamTotal (the team's total fantasy score for the week) is carried
      // along on each pool entry so rankEntries can use it to break ties when
      // config.tiebreak === 'teamTotal' (week 6: most sacks, ties broken by
      // highest team fantasy score that week). It's optional on the input team
      // objects — only required when a challenge actually declares that tiebreak.
      pool.push({ ...player, team_name: team.team_name, statValue: value, teamTotal: team.teamTotal });
    }
  }
  return pool;
}

// Ties (owner decision, 2026-12-05): the league rules give a tiebreak only for Week 6
// (highest team fantasy score). Every other tie is shown as a tie and flagged for the
// commissioner, never settled by whichever entry the engine happened to see first.
// Ranks are shared ("standard competition" ranking): two tied for 1st, then 3rd.
const TIE_NOTE = 'TIE: ask the commissioner';
// Values come from Yahoo/Sleeper with at most 2 decimals; margins are differences of
// those, so anything closer than this is float noise, not a real gap.
const EPSILON = 1e-9;

// Lower key = better place, for each pick strategy. Returns null for an entry the rule
// excludes (closestUnder: over the target).
function placeKey(pick, value, target) {
  switch (pick) {
    case 'max':
    case 'maxMargin':
    case 'maxScore':
      return -value;
    case 'min':
    case 'minMargin':
      return value;
    case 'closest':
      return Math.abs(value - target);
    case 'closestUnder':
      return value <= target ? target - value : null;
    default:
      throw new Error(`Unknown pick strategy: ${pick}`);
  }
}

const round2 = (n) => Math.round(n * 100) / 100;

// Sorts `entries` (each with .value) best-first under config.pick and gives each a shared
// rank. Adds: rank, tied (another entry shares this rank), gap (how far behind 1st, in the
// rule's own terms) and, when the Week 6 tiebreak separated equal values, decidedByTiebreak.
function rankEntries(entries, config) {
  const keyed = [];
  for (const entry of entries) {
    const key = placeKey(config.pick, entry.value, config.target);
    if (key !== null) keyed.push({ entry, key });
  }
  if (keyed.length === 0) return [];
  const sameKey = (a, b) => Math.abs(a.key - b.key) < EPSILON;
  const tiebreakTotal = (k) => k.entry.teamTotal ?? -Infinity;
  const compare = (a, b) => {
    if (!sameKey(a, b)) return a.key - b.key;
    if (config.tiebreak === 'teamTotal') return tiebreakTotal(b) - tiebreakTotal(a);
    return 0;
  };
  keyed.sort(compare); // stable: true ties keep input order, and share a rank below

  const best = keyed[0];
  const ranked = [];
  keyed.forEach((k, i) => {
    const prev = keyed[i - 1];
    const sharesRank = Boolean(prev) && compare(prev, k) === 0;
    const entry = {
      ...k.entry,
      rank: sharesRank ? ranked[i - 1].rank : i + 1,
      gap: round2(k.key - best.key),
    };
    if (prev && !sharesRank && sameKey(prev, k)) entry.decidedByTiebreak = true;
    ranked.push(entry);
  });
  for (const r of ranked) {
    r.tied = ranked.filter((o) => o.rank === r.rank).length > 1;
  }
  return ranked;
}

// Every eligible player for a player_stat challenge, ranked (see rankEntries).
function rankPlayerStatChallenge(config, teams) {
  const pool = buildPool(config, teams).map((p) => ({ ...p, value: p.statValue }));
  return rankEntries(pool, config);
}

// 1st place, or — when 1st is tied — { tie: true, note, entries } listing every tied
// entry, so no tied entry is silently picked as the winner. null if nobody qualifies.
function firstPlace(ranked) {
  const first = ranked.filter((r) => r.rank === 1);
  if (first.length === 0) return null;
  if (first.length === 1) return first[0];
  return { tie: true, note: TIE_NOTE, entries: first };
}

function evaluatePlayerStatChallenge(config, teams) {
  return firstPlace(rankPlayerStatChallenge(config, teams));
}

function withMargins(matchups) {
  const results = [];
  for (const matchup of matchups) {
    const [t1, t2] = matchup.teams;
    const t1Won = t1.score > t2.score;
    results.push({ team_name: t1.name || t1.team_name, score: t1.score, margin: Math.abs(t1.score - t2.score), isWinner: t1Won });
    results.push({ team_name: t2.name || t2.team_name, score: t2.score, margin: Math.abs(t1.score - t2.score), isWinner: !t1Won });
  }
  return results;
}

// Every eligible team for a team_score challenge, ranked (see rankEntries).
function rankTeamScoreChallenge(config, matchups) {
  const teams = withMargins(matchups).filter((t) => (config.filter === 'winners' ? t.isWinner : !t.isWinner));
  const byMargin = config.pick === 'maxMargin' || config.pick === 'minMargin';
  return rankEntries(
    teams.map((t) => ({ ...t, value: byMargin ? t.margin : t.score })),
    config
  );
}

function evaluateTeamScoreChallenge(config, matchups) {
  return firstPlace(rankTeamScoreChallenge(config, matchups));
}

// Ranks a week's challenge from run-challenge.js data ({ teams, matchups }).
function rankChallenge(config, { teams, matchups }) {
  if (config.type === 'team_score') return rankTeamScoreChallenge(config, matchups);
  return rankPlayerStatChallenge(config, teams);
}

module.exports = {
  evaluatePlayerStatChallenge,
  evaluateTeamScoreChallenge,
  rankChallenge,
  rankEntries,
  buildPool,
  isStarter,
  TIE_NOTE,
};
