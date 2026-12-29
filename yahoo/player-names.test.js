const test = require('node:test');
const assert = require('node:assert/strict');
const { fullName, withFullNames } = require('./player-names');

test('fullName names a defense in full and leaves players alone', () => {
  assert.equal(fullName('Chiefs'), 'Kansas City Chiefs DEF');
  assert.equal(fullName('49ers'), 'San Francisco 49ers DEF');
  assert.equal(fullName('San Francisco 49ers'), 'San Francisco 49ers DEF');
  assert.equal(fullName('Chase Brown'), 'Chase Brown');
  assert.equal(fullName(null), null);
});

test('withFullNames covers rosters, claims, flags and transactions without changing the input', () => {
  const input = {
    roster: [{ playerName: 'Chiefs', position: 'DEF' }, { playerName: null }],
    pending: [{ add: 'Browns', drop: 'AJ Barner' }],
    flags: [{ starter: 'Texans', bench: 'Steelers' }],
    points: 7,
  };
  const out = withFullNames(input);
  assert.equal(out.roster[0].playerName, 'Kansas City Chiefs DEF');
  assert.equal(out.roster[1].playerName, null);
  assert.deepEqual(out.pending[0], { add: 'Cleveland Browns DEF', drop: 'AJ Barner' });
  assert.deepEqual(out.flags[0], { starter: 'Houston Texans DEF', bench: 'Pittsburgh Steelers DEF' });
  assert.equal(out.points, 7);
  assert.equal(input.roster[0].playerName, 'Chiefs');
});

test('withFullNames leaves fantasy team names and nested bench lists intact', () => {
  assert.deepEqual(withFullNames({ teamName: 'Chiefs', bench: [{ name: 'Bears' }] }), {
    teamName: 'Chiefs',
    bench: [{ name: 'Chicago Bears DEF' }],
  });
});
