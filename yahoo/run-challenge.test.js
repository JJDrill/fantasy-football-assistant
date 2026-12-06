const { test } = require('node:test');
const assert = require('node:assert');
const { attachMatchupResult, buildMatchups, toChallengePlayer, enrichWithSleeperStats } = require('./run-challenge');

test('attachMatchupResult: teamA winner returns isWinner true and its own score as teamTotal', () => {
  const team = { teamId: 'A1' };
  const pairings = [
    { teamAId: 'A1', teamAName: 'Team A', teamAScore: 120, teamBId: 'B1', teamBName: 'Team B', teamBScore: 100 },
  ];
  const result = attachMatchupResult(team, pairings);
  assert.deepStrictEqual(result, { isWinner: true, teamTotal: 120 });
});

test('attachMatchupResult: teamB loser returns isWinner false', () => {
  const team = { teamId: 'B1' };
  const pairings = [
    { teamAId: 'A1', teamAName: 'Team A', teamAScore: 120, teamBId: 'B1', teamBName: 'Team B', teamBScore: 100 },
  ];
  const result = attachMatchupResult(team, pairings);
  assert.deepStrictEqual(result, { isWinner: false, teamTotal: 100 });
});

test('attachMatchupResult: no matching pairing returns nulls', () => {
  const team = { teamId: 'C1' };
  const pairings = [
    { teamAId: 'A1', teamAName: 'Team A', teamAScore: 120, teamBId: 'B1', teamBName: 'Team B', teamBScore: 100 },
  ];
  const result = attachMatchupResult(team, pairings);
  assert.deepStrictEqual(result, { isWinner: null, teamTotal: null });
});

test('buildMatchups maps pairings into a teams array shape', () => {
  const pairings = [
    { teamAId: 'A1', teamAName: 'Team A', teamAScore: 120, teamBId: 'B1', teamBName: 'Team B', teamBScore: 100 },
    { teamAId: 'C1', teamAName: 'Team C', teamAScore: 80, teamBId: 'D1', teamBName: 'Team D', teamBScore: 90 },
  ];
  const result = buildMatchups(pairings);
  assert.deepStrictEqual(result, [
    { teams: [{ team_name: 'Team A', score: 120 }, { team_name: 'Team B', score: 100 }] },
    { teams: [{ team_name: 'Team C', score: 80 }, { team_name: 'Team D', score: 90 }] },
  ]);
});

test('toChallengePlayer renames playerName to name and drops teamAbbreviation/opponent/yahooPlayerId', () => {
  const rosterEntry = {
    playerName: 'J. Allen',
    selected_position: 'QB',
    position: 'QB',
    teamAbbreviation: 'BUF',
    opponent: 'MIA',
    yahooPlayerId: '30977',
    points: 25.4,
    int: 1,
  };
  const result = toChallengePlayer(rosterEntry);
  assert.deepStrictEqual(result, {
    name: 'J. Allen',
    selected_position: 'QB',
    position: 'QB',
    points: 25.4,
    int: 1,
  });
});

test('toChallengePlayer handles an empty bench slot without throwing', () => {
  const rosterEntry = {
    playerName: null,
    selected_position: 'BN',
    position: null,
    teamAbbreviation: null,
    opponent: null,
    points: null,
  };
  const result = toChallengePlayer(rosterEntry);
  assert.deepStrictEqual(result, {
    name: null,
    selected_position: 'BN',
    position: null,
    points: null,
  });
});

const matchTo = (sleeperId) => () => ({ sleeperId });

test('enrichWithSleeperStats merges the matched player\'s stats and reports no problem', () => {
  const player = { position: 'QB', playerName: 'Drake Maye', points: 21.26 };
  const weekStats = new Map([['11564', { pass_int: 3, pass_inc: 17, pass_lng: 36 }]]);

  assert.equal(enrichWithSleeperStats(player, { matchPlayer: matchTo('11564'), weekStats }), null);
  assert.deepStrictEqual(player, { position: 'QB', playerName: 'Drake Maye', points: 21.26, int: 3, inc: 17, lng: 36 });
});

test('enrichWithSleeperStats reports an unmatched player and leaves the stats off', () => {
  const player = { position: 'QB', playerName: 'Nobody', points: 10 };
  const matchPlayer = () => ({ reason: 'not found' });
  assert.equal(enrichWithSleeperStats(player, { matchPlayer, weekStats: new Map() }), 'not found');
  assert.deepStrictEqual(player, { position: 'QB', playerName: 'Nobody', points: 10 });
});

test('enrichWithSleeperStats reports a missing stat line only for a player who scored', () => {
  const run = (points) =>
    enrichWithSleeperStats({ position: 'QB', playerName: 'X', points }, { matchPlayer: matchTo('1'), weekStats: new Map() });
  assert.match(run(12.5), /no stat line/);
  assert.equal(run(0), null);
  assert.equal(run(null), null);
});

test('enrichWithSleeperStats leaves an empty roster slot unchanged', () => {
  const player = { position: null, playerName: null, selected_position: 'BN' };
  const matchPlayer = () => assert.fail('should not try to match an empty slot');
  assert.equal(enrichWithSleeperStats(player, { matchPlayer, weekStats: new Map() }), null);
  assert.deepStrictEqual(player, { position: null, playerName: null, selected_position: 'BN' });
});

const { summarizeChallenge } = require('./run-challenge');
const { CHALLENGES } = require('./challenge-config');

const qbTeam = (team_name, name, lng) => ({
  team_name,
  players: [{ name, selected_position: 'QB', position: 'QB', lng }],
});

test('summarizeChallenge: a tie for 1st has no winner and the shareable block flags it', () => {
  const teams = [qbTeam('Knights', 'Prescott', 64), qbTeam('Maria', 'Stafford', 64), qbTeam('Brian', 'Maye', 51)];
  const summary = summarizeChallenge(CHALLENGES[15], { teams, matchups: [] });
  assert.equal(summary.winner, null);
  assert.equal(summary.tieForFirst, true);
  assert.equal(summary.note, 'TIE: ask the commissioner');
  assert.deepStrictEqual(summary.places.map((p) => [p.rank, p.team_name, p.player, p.value]), [
    [1, 'Knights', 'Prescott', 64],
    [1, 'Maria', 'Stafford', 64],
    [3, 'Brian', 'Maye', 51],
  ]);
  assert.equal(
    summary.shareable,
    [
      '🏈 Wk15 Longest Pass: longest pass by a starting QB',
      '⚠️ TIE: ask the commissioner (no Wk15 tiebreak in the rules)',
      '🥇 Knights: Prescott, 64 yds (TIE for 1st)',
      '🥇 Maria: Stafford, 64 yds (TIE for 1st)',
      '🥉 Brian: Maye, 51 yds, 13 back',
      '(Pre-stat-correction)',
    ].join('\n')
  );
});

test('summarizeChallenge: a tie for 3rd lists both tied entries, 1st is the winner', () => {
  const teams = [
    qbTeam('Knights', 'Prescott', 70),
    qbTeam('Maria', 'Stafford', 60),
    qbTeam('Brian', 'Maye', 51),
    qbTeam('Unk', 'Williams', 51),
    qbTeam('Dusty', 'Love', 30),
  ];
  const summary = summarizeChallenge(CHALLENGES[15], { teams, matchups: [] });
  assert.equal(summary.winner.player, 'Prescott');
  assert.equal(summary.tieForFirst, false);
  assert.equal(summary.ranked.length, 5);
  assert.equal(
    summary.shareable,
    [
      '🏈 Wk15 Longest Pass: longest pass by a starting QB',
      '🥇 Knights: Prescott, 70 yds',
      '🥈 Maria: Stafford, 60 yds, 10 back',
      '🥉 Brian: Maye, 51 yds, 19 back (TIE for 3rd)',
      '🥉 Unk: Williams, 51 yds, 19 back (TIE for 3rd)',
      '(Pre-stat-correction)',
    ].join('\n')
  );
});

test('summarizeChallenge: no tie gives one winner and a plain top 3', () => {
  const teams = [qbTeam('Knights', 'Prescott', 45), qbTeam('Maria', 'Stafford', 72), qbTeam('Brian', 'Maye', 58)];
  const summary = summarizeChallenge(CHALLENGES[15], { teams, matchups: [] });
  assert.equal(summary.winner.team_name, 'Maria');
  assert.equal(summary.note, null);
  assert.doesNotMatch(summary.shareable, /TIE/);
  assert.match(summary.shareable, /🥉 Knights: Prescott, 45 yds, 27 back/);
});

test('summarizeChallenge: team-score challenges list the team with no player', () => {
  const matchups = [
    { teams: [{ team_name: 'A', score: 120 }, { team_name: 'B', score: 100 }] },
    { teams: [{ team_name: 'C', score: 90 }, { team_name: 'D', score: 88 }] },
  ];
  const summary = summarizeChallenge(CHALLENGES[11], { teams: [], matchups });
  assert.match(summary.shareable, /🥇 A, 20 pts\n🥈 C, 2 pts, 18 back/);
});
