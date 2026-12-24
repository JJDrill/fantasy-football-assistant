const { test } = require('node:test');
const assert = require('node:assert');
const { findUserMatchup } = require('./matchup-page');

test('findUserMatchup finds the pairing containing the given team id', () => {
  const pairings = [
    { teamAId: '2', teamAName: "J's Pancakes", teamAScore: 88.2, teamBId: '4', teamBName: 'Lil Unk Rayray', teamBScore: 75.1 },
    { teamAId: '1', teamAName: 'True & Living 12th Gospel', teamAScore: 60, teamBId: '10', teamBName: 'Hash Marks Brian', teamBScore: 59 },
  ];
  const result = findUserMatchup(pairings, '2');
  assert.deepStrictEqual(result, {
    userTeamId: '2',
    userTeamName: "J's Pancakes",
    userScore: 88.2,
    opponentTeamId: '4',
    opponentTeamName: 'Lil Unk Rayray',
    opponentScore: 75.1,
    bracket: null,
  });
});

test('findUserMatchup works when the user is teamB in the pairing', () => {
  const pairings = [
    { teamAId: '1', teamAName: 'True & Living 12th Gospel', teamAScore: 60, teamBId: '2', teamBName: "J's Pancakes", teamBScore: 88.2 },
  ];
  const result = findUserMatchup(pairings, '2');
  assert.strictEqual(result.userTeamId, '2');
  assert.strictEqual(result.opponentTeamId, '1');
});

test('findUserMatchup passes through the playoff bracket label (consolation games, Wk16 2026)', () => {
  const pairings = [
    { bracket: 'Championship Bracket', teamAId: '3', teamAName: 'Knights', teamAScore: 0, teamBId: '5', teamBName: 'Brigid', teamBScore: 0 },
    { bracket: 'Consolation Bracket', teamAId: '2', teamAName: "J's Pancakes", teamAScore: 0, teamBId: '4', teamBName: 'THE Lil Unk Rayrays', teamBScore: 0 },
  ];
  const result = findUserMatchup(pairings, '2');
  assert.strictEqual(result.opponentTeamId, '4');
  assert.strictEqual(result.bracket, 'Consolation Bracket');
});

test('teamIdFromHref takes the last path segment of absolute or relative team links', () => {
  const { teamIdFromHref } = require('./matchup-page');
  assert.strictEqual(teamIdFromHref('https://football.fantasysports.yahoo.com/f1/109715/9'), '9');
  assert.strictEqual(teamIdFromHref('/f1/109715/2/'), '2');
});
