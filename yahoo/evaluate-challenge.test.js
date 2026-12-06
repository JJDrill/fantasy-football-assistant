// yahoo/evaluate-challenge.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluatePlayerStatChallenge, evaluateTeamScoreChallenge } = require('./evaluate-challenge');

test('week 1: highest-scoring bench player wins', () => {
  const config = { pool: 'bench', positions: 'any', stat: 'points', pick: 'max' };
  const teams = [
    { team_name: 'A', players: [{ name: 'Bench Star', selected_position: 'BN', position: 'WR', points: 28 }] },
    { team_name: 'B', players: [{ name: 'Bench Dud', selected_position: 'BN', position: 'RB', points: 5 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  assert.equal(winner.name, 'Bench Star');
  assert.equal(winner.team_name, 'A');
});

test('week 7: TE closest to 69 receiving yards wins, over or under', () => {
  const config = { pool: 'starters', positions: ['TE'], stat: 'rec yds', pick: 'closest', target: 69 };
  const teams = [
    { team_name: 'A', players: [{ name: 'TE Over', selected_position: 'TE', position: 'TE', 'rec yds': 74 }] },
    { team_name: 'B', players: [{ name: 'TE Under', selected_position: 'TE', position: 'TE', 'rec yds': 65 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  assert.equal(winner.name, 'TE Under'); // |65-69|=4 vs |74-69|=5
});

test('week 14: starter closest to 21 points without going over', () => {
  const config = { pool: 'starters', positions: 'any', stat: 'points', pick: 'closestUnder', target: 21 };
  const teams = [
    { team_name: 'A', players: [{ name: 'Over', selected_position: 'RB', position: 'RB', points: 22 }] },
    { team_name: 'B', players: [{ name: 'Perfect', selected_position: 'WR', position: 'WR', points: 21 }] },
    { team_name: 'C', players: [{ name: 'Close', selected_position: 'QB', position: 'QB', points: 19 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  assert.equal(winner.name, 'Perfect');
});

test('week 2: lowest-scoring starter among winning teams wins', () => {
  const config = { pool: 'starters', positions: 'any', teamFilter: 'winners', stat: 'points', pick: 'min' };
  const teams = [
    { team_name: 'A', isWinner: true, players: [{ name: 'A Starter', selected_position: 'RB', position: 'RB', points: 4 }] },
    { team_name: 'B', isWinner: true, players: [{ name: 'B Starter', selected_position: 'WR', position: 'WR', points: 9 }] },
    { team_name: 'C', isWinner: false, players: [{ name: 'C Starter', selected_position: 'QB', position: 'QB', points: 1 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  // C Starter has the lowest points overall (1) but C is a losing team and
  // should be excluded by teamFilter: 'winners'.
  assert.equal(winner.name, 'A Starter');
});

test('week 6: DEF sacks tied, tiebreak resolves by highest team weekly score, not iteration order', () => {
  const config = {
    pool: 'starters',
    positions: ['DEF'],
    stat: 'sack',
    pick: 'max',
    tiebreak: 'teamTotal',
  };
  const teams = [
    {
      team_name: 'A',
      teamTotal: 88,
      players: [{ name: 'Eagles (first, lower team score)', selected_position: 'DEF', position: 'DEF', sack: 5 }],
    },
    {
      team_name: 'B',
      teamTotal: 121,
      players: [{ name: 'Vikings (second, higher team score)', selected_position: 'DEF', position: 'DEF', sack: 5 }],
    },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  // Both defenses tie at 5 sacks. Eagles is encountered first by reduce/iteration
  // order, but Vikings' team scored higher that week, so Vikings must win.
  assert.equal(winner.name, 'Vikings (second, higher team score)');
  assert.equal(winner.team_name, 'B');
});

test('week 6: no tie on DEF sacks, tiebreak is irrelevant, pure max wins', () => {
  const config = {
    pool: 'starters',
    positions: ['DEF'],
    stat: 'sack',
    pick: 'max',
    tiebreak: 'teamTotal',
  };
  const teams = [
    { team_name: 'A', teamTotal: 200, players: [{ name: 'Low Sacks High Score', selected_position: 'DEF', position: 'DEF', sack: 1 }] },
    { team_name: 'B', teamTotal: 50, players: [{ name: 'High Sacks Low Score', selected_position: 'DEF', position: 'DEF', sack: 3 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  assert.equal(winner.name, 'High Sacks Low Score');
});

test('week 11: winning team with largest margin of victory', () => {
  const config = { filter: 'winners', pick: 'maxMargin' };
  const matchups = [
    { teams: [{ team_name: 'A', score: 120 }, { team_name: 'B', score: 100 }] },
    { teams: [{ team_name: 'C', score: 90 }, { team_name: 'D', score: 88 }] },
  ];
  const winner = evaluateTeamScoreChallenge(config, matchups);
  assert.equal(winner.team_name, 'A');
  assert.equal(winner.margin, 20);
});

test('week 12: QB points, excludes QB started in superflex/OP slot', () => {
  const config = { pool: 'starters', positions: ['QB'], includeSuperflex: false, stat: 'points', pick: 'max' };
  const teams = [
    { team_name: 'A', players: [{ name: 'QB1', selected_position: 'QB', position: 'QB', points: 18 }] },
    { team_name: 'B', players: [{ name: 'QB2-in-superflex', selected_position: 'OP', position: 'QB', points: 40 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  // QB2 scored higher but was started in the superflex slot, not the QB slot,
  // so week 12 (starter only, not superflex) must exclude them.
  assert.equal(winner.name, 'QB1');
});

test('week 9: QB incompletions, includes QB started in superflex/OP slot', () => {
  const config = { pool: 'starters', positions: ['QB'], includeSuperflex: true, stat: 'inc', pick: 'max' };
  const teams = [
    { team_name: 'A', players: [{ name: 'QB1', selected_position: 'QB', position: 'QB', inc: 10 }] },
    { team_name: 'B', players: [{ name: 'QB2-in-superflex', selected_position: 'OP', position: 'QB', inc: 15 }] },
  ];
  const winner = evaluatePlayerStatChallenge(config, teams);
  assert.equal(winner.name, 'QB2-in-superflex');
});

test('week 10: losing team with smallest margin of defeat', () => {
  const config = { filter: 'losers', pick: 'minMargin' };
  const matchups = [
    { teams: [{ team_name: 'A', score: 120 }, { team_name: 'B', score: 100 }] }, // B lost by 20
    { teams: [{ team_name: 'C', score: 92 }, { team_name: 'D', score: 90 }] }, // D lost by 2
  ];
  const winner = evaluateTeamScoreChallenge(config, matchups);
  assert.equal(winner.team_name, 'D');
  assert.equal(winner.margin, 2);
});

test('week 13: highest-scoring team that still loses', () => {
  const config = { filter: 'losers', pick: 'maxScore' };
  const matchups = [
    { teams: [{ team_name: 'A', score: 120 }, { team_name: 'B', score: 130 }] },
    { teams: [{ team_name: 'C', score: 90 }, { team_name: 'D', score: 95 }] },
  ];
  const winner = evaluateTeamScoreChallenge(config, matchups);
  assert.equal(winner.team_name, 'A'); // A lost 120-130, highest score among losers
});

// Ties (owner decision, 2026-12-05): no tiebreak in the rules -> show the tie, flag it for
// the commissioner, never pick the first-seen entry. Ranks are shared: 1, 1, 3.
const { rankChallenge, TIE_NOTE } = require('./evaluate-challenge');
const { CHALLENGES } = require('./challenge-config');

const qb = (team_name, name, lng, extra = {}) => ({
  team_name,
  players: [{ name, selected_position: 'QB', position: 'QB', lng, ...extra }],
});

test('week 15: a tie for 1st returns every tied QB and no single winner', () => {
  const teams = [qb('A', 'Allen', 64), qb('B', 'Maye', 64), qb('C', 'Goff', 51)];
  const result = evaluatePlayerStatChallenge(CHALLENGES[15], teams);
  assert.equal(result.tie, true);
  assert.equal(result.note, TIE_NOTE);
  assert.deepEqual(result.entries.map((e) => [e.team_name, e.name, e.value]), [
    ['A', 'Allen', 64],
    ['B', 'Maye', 64],
  ]);
});

test('week 15: places below a tie for 1st skip to 3rd', () => {
  const teams = [qb('A', 'Allen', 64), qb('B', 'Maye', 64), qb('C', 'Goff', 51)];
  const ranked = rankChallenge(CHALLENGES[15], { teams });
  assert.deepEqual(ranked.map((r) => [r.name, r.rank, r.tied, r.gap]), [
    ['Allen', 1, true, 0],
    ['Maye', 1, true, 0],
    ['Goff', 3, false, 13],
  ]);
});

test('week 15: a tie for 2nd shares 2nd, the next place is 4th, 1st is a clean winner', () => {
  const teams = [qb('A', 'Allen', 70), qb('B', 'Maye', 55), qb('C', 'Goff', 55), qb('D', 'Love', 40)];
  const ranked = rankChallenge(CHALLENGES[15], { teams });
  assert.deepEqual(ranked.map((r) => [r.name, r.rank, r.tied]), [
    ['Allen', 1, false],
    ['Maye', 2, true],
    ['Goff', 2, true],
    ['Love', 4, false],
  ]);
  assert.equal(evaluatePlayerStatChallenge(CHALLENGES[15], teams).name, 'Allen');
});

test('week 15: no tie ranks 1, 2, 3 with gaps to 1st', () => {
  const teams = [qb('A', 'Allen', 48), qb('B', 'Maye', 66), qb('C', 'Goff', 57)];
  const ranked = rankChallenge(CHALLENGES[15], { teams });
  assert.deepEqual(ranked.map((r) => [r.name, r.rank, r.tied, r.gap]), [
    ['Maye', 1, false, 0],
    ['Goff', 2, false, 9],
    ['Allen', 3, false, 18],
  ]);
  const winner = evaluatePlayerStatChallenge(CHALLENGES[15], teams);
  assert.equal(winner.tie, undefined);
  assert.equal(winner.name, 'Maye');
});

test('week 6: equal sacks settled by the team-score tiebreak are not a tie', () => {
  const def = (team_name, name, sack, teamTotal) => ({
    team_name,
    teamTotal,
    players: [{ name, selected_position: 'DEF', position: 'DEF', sack }],
  });
  const ranked = rankChallenge(CHALLENGES[6], { teams: [def('A', 'Steelers', 5, 84.5), def('B', 'Ravens', 5, 146.52)] });
  assert.deepEqual(ranked.map((r) => [r.name, r.rank, r.tied, Boolean(r.decidedByTiebreak)]), [
    ['Ravens', 1, false, false],
    ['Steelers', 2, false, true],
  ]);
});

test('week 7: TEs equally close to 69 (one over, one under) tie', () => {
  const te = (team_name, name, yds) => ({
    team_name,
    players: [{ name, selected_position: 'TE', position: 'TE', 'rec yds': yds }],
  });
  const result = evaluatePlayerStatChallenge(CHALLENGES[7], [te('A', 'Over', 73), te('B', 'Under', 65)]);
  assert.equal(result.tie, true);
  assert.equal(result.entries.length, 2);
});

test('week 10: equal margins of defeat tie despite float noise', () => {
  const matchups = [
    { teams: [{ team_name: 'A', score: 100.3 }, { team_name: 'B', score: 100.1 }] }, // B lost by 0.2 (float: 0.19999…)
    { teams: [{ team_name: 'C', score: 90.2 }, { team_name: 'D', score: 90 }] }, // D lost by 0.2
  ];
  const result = evaluateTeamScoreChallenge(CHALLENGES[10], matchups);
  assert.equal(result.tie, true);
  assert.deepEqual(result.entries.map((e) => e.team_name), ['B', 'D']);
});
