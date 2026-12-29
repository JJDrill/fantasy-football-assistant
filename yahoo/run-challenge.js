// yahoo/run-challenge.js
const { launchContext } = require('./browser');
const { getStandings } = require('./pages/standings-page');
const { getRoster } = require('./pages/roster-page');
const { getPairings } = require('./pages/matchup-page');
const {
  getPlayersMap,
  getWeekRows,
  indexStats,
  createPlayerMatcher,
  extractChallengeStats,
} = require('./sleeper-stats');
const { CHALLENGES } = require('./challenge-config');
const { rankChallenge, TIE_NOTE } = require('./evaluate-challenge');
const { fullName } = require('./player-names');

// This league's current NFL season. Hardcoded, matching this codebase's existing
// convention of hardcoding league-specific constants (see LEAGUE_ID in
// yahoo/pages/base-page.js) — see seasons/2026/Kicker I Hardly Know Her/reference/League_Settings.pdf.
const SEASON = 2026;

function attachMatchupResult(team, pairings) {
  const pairing = pairings.find((p) => p.teamAId === team.teamId || p.teamBId === team.teamId);
  if (!pairing) return { isWinner: null, teamTotal: null };
  const isTeamA = pairing.teamAId === team.teamId;
  const teamTotal = isTeamA ? pairing.teamAScore : pairing.teamBScore;
  const opponentTotal = isTeamA ? pairing.teamBScore : pairing.teamAScore;
  return { isWinner: teamTotal > opponentTotal, teamTotal };
}

function buildMatchups(pairings) {
  return pairings.map((p) => ({
    teams: [
      { team_name: p.teamAName, score: p.teamAScore },
      { team_name: p.teamBName, score: p.teamBScore },
    ],
  }));
}

// Every roster entry (starters and bench alike) gets enriched — unlike the prior
// ESPN-based approach, this is a Map lookup already fetched once per run, not a
// per-player network round-trip, so there's no cost reason to restrict this to specific
// weeks/positions/pool anymore. Mutates `player` in place. Returns null, or the reason its
// stats are missing: a player left out silently could cost someone a challenge.
function enrichWithSleeperStats(player, { matchPlayer, weekStats }) {
  if (!player.playerName) return null;
  const { sleeperId, reason } = matchPlayer(player);
  if (!sleeperId) return reason;
  const statsRow = weekStats.get(sleeperId);
  // No row is normal for a bye, an inactive player or a game not yet played.
  if (!statsRow) return player.points ? `Sleeper has no stat line for ${player.playerName} this week` : null;
  Object.assign(player, extractChallengeStats(statsRow, player.position));
  return null;
}

function toChallengePlayer(rosterEntry) {
  const { playerName, selected_position, teamAbbreviation, opponent, yahooPlayerId, ...rest } = rosterEntry;
  return { name: fullName(playerName), selected_position, ...rest };
}

const MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' };
const ORDINALS = { 1: '1st', 2: '2nd', 3: '3rd' };
const fmt = (n) => String(Math.round(n * 100) / 100);

// One line of the shareable block. A tied place says so on every tied line; the Week 6
// tiebreak (the only one the rules give) says who it went against.
function formatPlace(place, unit) {
  const who = place.player ? `${place.team_name}: ${place.player}` : place.team_name;
  let line = `${MEDALS[place.rank]} ${who}, ${fmt(place.value)} ${unit}`;
  if (place.rank > 1 && place.gap > 0) line += `, ${fmt(place.gap)} back`;
  if (place.tied) line += ` (TIE for ${ORDINALS[place.rank]})`;
  if (place.decidedByTiebreak) line += ' (tied on the stat, lost the team-score tiebreak)';
  return line;
}

// Plain-text top 3 for the league group chat (post-game-check's "Shareable" block). Every
// entry ranked 3rd or better is listed, so a tie can make it longer than three lines.
function formatShareable(summary, { footer = '(Pre-stat-correction)' } = {}) {
  const lines = [`🏈 Wk${summary.week} ${summary.name}: ${summary.title}`];
  if (summary.tieForFirst) lines.push(`⚠️ ${TIE_NOTE} (no Wk${summary.week} tiebreak in the rules)`);
  if (summary.places.length === 0) lines.push('No eligible entries.');
  for (const place of summary.places) lines.push(formatPlace(place, summary.unit));
  if (footer) lines.push(footer);
  return lines.join('\n');
}

// The week's challenge result from run-challenge's own data: the top 3 places with shared
// ranks, and no winner when 1st is tied (owner decision, 2026-12-05: show ties and flag
// them for the commissioner). Every eligible entry is in `ranked` for the full table.
function summarizeChallenge(config, { teams, matchups }) {
  const ranked = rankChallenge(config, { teams, matchups }).map((r) => {
    const place = { rank: r.rank, tied: r.tied, team_name: r.team_name, player: r.name ?? null, value: r.value, gap: r.gap };
    if (r.decidedByTiebreak) place.decidedByTiebreak = true;
    return place;
  });
  const places = ranked.filter((p) => p.rank <= 3);
  const first = ranked.filter((p) => p.rank === 1);
  const tieForFirst = first.length > 1;
  const summary = {
    week: config.week,
    name: config.name,
    title: config.title,
    unit: config.unit,
    winner: first.length === 1 ? first[0] : null,
    tieForFirst,
    note: tieForFirst ? TIE_NOTE : null,
    places,
    ranked,
  };
  summary.shareable = formatShareable(summary);
  return summary;
}

async function main() {
  const week = process.argv[2];
  if (!week) {
    console.error('Usage: node yahoo/run-challenge.js <week>');
    process.exit(1);
  }
  const weekNum = Number(week);

  const context = await launchContext();
  try {
    const page = await context.newPage();

    const standings = await getStandings(page);
    const pairings = await getPairings(page, week);

    const rosters = [];
    // Sequential (not Promise.all) — getRoster() navigates the shared `page` object,
    // and concurrent navigations on one Page race each other. See get-matchup.js's
    // two-tab fix for the same issue.
    //
    // Each team's fetch is isolated: one bad team shouldn't crash the whole run and
    // produce zero output for the other nine. On failure, push a placeholder so
    // `rosters` stays index-aligned with `standings` for the zip below.
    for (const team of standings) {
      try {
        rosters.push(await getRoster(page, team.teamId, { week }));
      } catch (err) {
        console.error(`Failed to fetch roster for team ${team.teamId} (${team.teamName}): ${err.message}`);
        rosters.push({ teamId: team.teamId, teamName: team.teamName, roster: [], fetchError: err.message });
      }
    }

    // Sleeper is now the only source for int/sack/rec-yds/inc/lng, for every week — unlike
    // the removed ESPN module, a fetch failure here should surface loudly rather than
    // degrade silently, since silent nulls here would make every player's category stats
    // look plausibly-but-wrongly absent for the whole week, not just one player. See
    // docs/superpowers/specs/2026-08-26-sleeper-stats-replacement-design.md's "Error
    // handling" section.
    const playersById = await getPlayersMap();
    const weekRows = await getWeekRows(SEASON, weekNum);
    const weekStats = indexStats(weekRows);
    const matchPlayer = createPlayerMatcher(playersById, new Map(weekRows.map((row) => [row.player_id, row.team])));
    const missingStats = [];
    for (const roster of rosters) {
      for (const player of roster.roster) {
        const reason = enrichWithSleeperStats(player, { matchPlayer, weekStats });
        if (reason) missingStats.push({ team_name: roster.teamName, name: player.playerName, reason });
      }
    }

    const teams = standings.map((team, i) => {
      const { isWinner, teamTotal } = attachMatchupResult(team, pairings);
      return {
        team_name: rosters[i].teamName,
        isWinner,
        teamTotal,
        players: rosters[i].roster.map(toChallengePlayer),
        fetchError: rosters[i].fetchError || null,
      };
    });

    const matchups = buildMatchups(pairings);
    const config = CHALLENGES[weekNum];
    const challenge = config ? summarizeChallenge(config, { teams, matchups }) : null;
    console.log(JSON.stringify({ week: weekNum, challenge, missingStats, standings, teams, matchups }, null, 2));
  } finally {
    await context.close();
  }
}

module.exports = {
  attachMatchupResult,
  buildMatchups,
  toChallengePlayer,
  enrichWithSleeperStats,
  summarizeChallenge,
  formatShareable,
};

if (require.main === module) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
