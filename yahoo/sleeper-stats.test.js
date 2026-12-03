// yahoo/sleeper-stats.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { extractChallengeStats, isCacheFresh, createPlayerMatcher, normalizeTeam } = require('./sleeper-stats');

test('extractChallengeStats maps a QB stat line (live-captured 2026-08-26, Dak Prescott Week 1 2025)', () => {
  // Real response from https://api.sleeper.com/stats/nfl/2025/1?season_type=regular&position=QB
  const statsObject = {
    pass_att: 34, pass_cmp: 21, pass_inc: 13, pass_lng: 32, pass_yd: 188,
    // no pass_int key at all — Sleeper omits zero-value keys entirely (0 interceptions).
  };
  assert.deepEqual(extractChallengeStats(statsObject, 'QB'), { int: 0, inc: 13, lng: 32 });
});

test('extractChallengeStats reads a nonzero interception count when present', () => {
  const statsObject = { pass_att: 30, pass_cmp: 18, pass_inc: 12, pass_int: 1, pass_lng: 24 };
  assert.deepEqual(extractChallengeStats(statsObject, 'QB'), { int: 1, inc: 12, lng: 24 });
});

test('extractChallengeStats maps a DEF stat line (live-captured 2026-08-26, Dallas Week 1 2025)', () => {
  // Real response from https://api.sleeper.com/stats/nfl/2025/1?season_type=regular&position=DEF
  const statsObject = { sack: 1, qb_hit: 5, tkl: 67, pts_allow: 24 };
  assert.deepEqual(extractChallengeStats(statsObject, 'DEF'), { sack: 1 });
});

test('extractChallengeStats maps receiving yards for WR/RB/TE', () => {
  // rec_yd follows Sleeper's documented field-naming convention (pass_yd/rush_yd/rec_yd);
  // not independently captured in a live sample during this plan's research — worth a
  // quick spot-check against a real receiving player's Week 1 row during implementation.
  const statsObject = { rec: 6, rec_yd: 78, rec_tgt: 9 };
  assert.deepEqual(extractChallengeStats(statsObject, 'WR'), { 'rec yds': 78 });
  assert.deepEqual(extractChallengeStats(statsObject, 'RB'), { 'rec yds': 78 });
  assert.deepEqual(extractChallengeStats(statsObject, 'TE'), { 'rec yds': 78 });
});

test('extractChallengeStats returns an empty object for a position with no tracked stats (K)', () => {
  assert.deepEqual(extractChallengeStats({ fgm: 3 }, 'K'), {});
});

test('extractChallengeStats returns an empty object when statsObject is missing', () => {
  assert.deepEqual(extractChallengeStats(null, 'QB'), {});
  assert.deepEqual(extractChallengeStats(undefined, 'DEF'), {});
});

test('isCacheFresh is false when there is no cache', () => {
  assert.equal(isCacheFresh(null, 1000, () => 5000), false);
});

test('isCacheFresh is false when the cache is older than maxAgeMs', () => {
  assert.equal(isCacheFresh({ fetchedAt: 1000 }, 500, () => 2000), false);
});

test('isCacheFresh is true when the cache is within maxAgeMs', () => {
  assert.equal(isCacheFresh({ fetchedAt: 1000 }, 5000, () => 2000), true);
});

// Trimmed shape of a real https://api.sleeper.app/v1/players/nfl entry. Most have
// yahoo_id: null (live, 2026-12-03: only 225 of 872 active QB/RB/WR/TE/K have one).
function sleeperPlayer(player_id, full_name, position, team, yahoo_id = null) {
  return { player_id, full_name, position, fantasy_positions: [position], team, yahoo_id };
}

function matcher(players, weekTeams) {
  return createPlayerMatcher(Object.fromEntries(players.map((p) => [p.player_id, p])), weekTeams);
}

function yahooPlayer(playerName, position, teamAbbreviation, yahooPlayerId = '1') {
  return { playerName, position, teamAbbreviation, yahooPlayerId };
}

test('matcher finds a player with no yahoo_id by name, position and team', () => {
  const match = matcher([sleeperPlayer('11564', 'Drake Maye', 'QB', 'NE')]);
  assert.deepEqual(match(yahooPlayer('Drake Maye', 'QB', 'NE')), { sleeperId: '11564' });
});

test('matcher ignores suffixes and punctuation, and uses team to separate father and son', () => {
  const match = matcher([
    sleeperPlayer('1', 'Marvin Harrison', 'WR', null),
    sleeperPlayer('2', 'Marvin Harrison', 'WR', 'ARI'),
  ]);
  assert.deepEqual(match(yahooPlayer('Marvin Harrison Jr.', 'WR', 'Ari')), { sleeperId: '2' });
});

test('matcher separates players who share a name by position and team', () => {
  const match = matcher([
    sleeperPlayer('1', 'Josh Allen', 'QB', 'BUF'),
    sleeperPlayer('2', 'Josh Allen', 'LB', 'BUF'),
    sleeperPlayer('3', 'Josh Allen', 'QB', 'SEA'),
  ]);
  assert.deepEqual(match(yahooPlayer('Josh Allen', 'QB', 'Buf')), { sleeperId: '1' });
});

test('matcher follows a team change through that week\'s team', () => {
  const players = [sleeperPlayer('1', 'Joe Moved', 'RB', 'DAL')];
  assert.deepEqual(matcher(players, new Map([['1', 'DEN']]))(yahooPlayer('Joe Moved', 'RB', 'Den')), { sleeperId: '1' });
});

test('matcher follows a team change through a yahoo_id that agrees on name and position', () => {
  const match = matcher([sleeperPlayer('6806', 'J.K. Dobbins', 'RB', null, 32725)]);
  assert.deepEqual(match(yahooPlayer('J.K. Dobbins', 'RB', 'Den', '32725')), { sleeperId: '6806' });
});

test('matcher reports instead of guessing', () => {
  const reported = (players, player) => {
    const result = matcher(players)(player);
    assert.equal(result.sleeperId, undefined);
    assert.match(result.reason, /Sleeper/);
  };
  // Only a namesake on another team.
  reported([sleeperPlayer('1', 'Mike Williams', 'WR', 'LAC')], yahooPlayer('Mike Williams', 'WR', 'NYJ'));
  // Two candidates that can't be told apart.
  reported(
    [sleeperPlayer('1', 'Mike Williams', 'WR', 'NYJ'), sleeperPlayer('2', 'Mike Williams Jr.', 'WR', 'NYJ')],
    yahooPlayer('Mike Williams', 'WR', 'NYJ')
  );
  // Sleeper says this player has a different Yahoo id.
  reported([sleeperPlayer('1', 'Mike Williams', 'WR', 'NYJ', 999)], yahooPlayer('Mike Williams', 'WR', 'NYJ'));
  // A yahoo_id on someone with another name (Sleeper has duplicate yahoo_ids).
  reported([sleeperPlayer('1', 'Someone Else', 'WR', 'NYJ', 1)], yahooPlayer('Mike Williams', 'WR', 'NYJ'));
  // No team on either side is not agreement.
  reported([sleeperPlayer('1', 'Mike Williams', 'WR', null)], yahooPlayer('Mike Williams', 'WR', null));
});

test('matcher matches a team defense by team code, across both sites\' spellings', () => {
  const match = matcher([{ player_id: 'JAX', position: 'DEF', team: 'JAX' }, { player_id: 'WAS', position: 'DEF', team: 'WAS' }]);
  assert.deepEqual(match(yahooPlayer('Jaguars', 'DEF', 'Jax')), { sleeperId: 'JAX' });
  assert.deepEqual(match(yahooPlayer('Commanders', 'DEF', 'Wsh')), { sleeperId: 'WAS' });
  assert.equal(match(yahooPlayer('Nobody', 'DEF', 'XXX')).sleeperId, undefined);
});

test('normalizeTeam handles case, aliases and a missing team', () => {
  assert.equal(normalizeTeam('Jac'), 'JAX');
  assert.equal(normalizeTeam('Buf'), 'BUF');
  assert.equal(normalizeTeam(null), null);
});
