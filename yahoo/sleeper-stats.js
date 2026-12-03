// yahoo/sleeper-stats.js
//
// Sleeper (api.sleeper.app / api.sleeper.com) is a free, unauthenticated public API that
// exposes every per-week stat category this project needs (interceptions, incompletions,
// longest pass, sacks, receiving yards) in one JSON call per week for the whole league —
// see docs/superpowers/specs/2026-08-26-sleeper-stats-replacement-design.md for the full
// rationale (it replaces roster-page.js's unverified stat1=S scrape and
// player-gamelog.js's ESPN cross-referencing, both removed in this same change).

const fs = require('node:fs');
const path = require('node:path');
const axios = require('axios');
const { normalizeName } = require('./fantasypros-ecr');

const CACHE_PATH = path.join(__dirname, '.cache', 'sleeper-players.json');
const DEFAULT_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 1 day — this mapping changes slowly.

// Sleeper's stat objects are sparse — a key is absent entirely when its value would be 0
// (live-confirmed: a QB's 0-interception game had no `pass_int` key at all), so every
// lookup below defaults to 0 rather than reading `undefined`. Only the stats relevant to
// a player's actual position are included, mirroring how roster-page.js's prior
// `extractCategoryStats` gated by table/column presence — a kicker's stat line should
// never get a fabricated `sack: 0`.
function extractChallengeStats(statsObject, position) {
  if (!statsObject) return {};
  const stats = {};
  if (position === 'QB') {
    stats.int = statsObject.pass_int ?? 0;
    stats.inc = statsObject.pass_inc ?? 0;
    stats.lng = statsObject.pass_lng ?? 0;
  }
  if (position === 'DEF') {
    stats.sack = statsObject.sack ?? 0;
  }
  if (position === 'WR' || position === 'RB' || position === 'TE') {
    stats['rec yds'] = statsObject.rec_yd ?? 0;
  }
  return stats;
}

function isCacheFresh(cache, maxAgeMs, now = Date.now) {
  return Boolean(cache) && typeof cache.fetchedAt === 'number' && now() - cache.fetchedAt < maxAgeMs;
}

const TEAM_ALIASES = { JAC: 'JAX', WSH: 'WAS', LA: 'LAR', LVR: 'LV', OAK: 'LV' };

function normalizeTeam(abbr) {
  if (!abbr) return null;
  const up = abbr.toUpperCase();
  return TEAM_ALIASES[up] ?? up;
}

// Returns match(yahooPlayer) -> { sleeperId } or { reason } when there is no safe match.
//
// Sleeper's `yahoo_id` can't be the join key: it is null for most players (2026-12-03: 647
// of 872 active QB/RB/WR/TE/K) and a few ids sit on two players. So name and position must
// always agree, plus either the yahoo_id or the team, and exactly one player must qualify.
// `weekTeams` (Sleeper id -> team in the week being read) covers players who have since
// been traded or released. A team defense's Sleeper id is its team code.
function createPlayerMatcher(playersById, weekTeams = new Map()) {
  const byName = new Map();
  for (const player of Object.values(playersById)) {
    if (!player.full_name) continue;
    const name = normalizeName(player.full_name);
    if (!byName.has(name)) byName.set(name, []);
    byName.get(name).push(player);
  }

  return function match({ playerName, position, teamAbbreviation, yahooPlayerId }) {
    const team = normalizeTeam(teamAbbreviation);
    if (position === 'DEF') {
      return playersById[team]?.position === 'DEF' ? { sleeperId: team } : { reason: `no Sleeper defense for team ${team}` };
    }

    const named = (byName.get(normalizeName(playerName)) ?? []).filter((p) =>
      (p.fantasy_positions ?? [p.position]).includes(position)
    );
    const sameId = named.filter((p) => p.yahoo_id && String(p.yahoo_id) === yahooPlayerId);
    if (sameId.length === 1) return { sleeperId: sameId[0].player_id };

    const sameTeam = named.filter(
      (p) => !p.yahoo_id && team && [p.team, weekTeams.get(p.player_id)].some((t) => normalizeTeam(t) === team)
    );
    if (sameTeam.length === 1) return { sleeperId: sameTeam[0].player_id };
    return {
      reason: `${sameTeam.length || 'no'} Sleeper players match ${playerName} (${position}, ${team})`,
    };
  };
}

// Caches Sleeper's full player list to disk (multi-MB, slow-changing) rather than
// re-fetching on every run-challenge.js invocation. Re-fetches automatically once the
// cache is missing or older than maxAgeMs. Returns the players keyed by Sleeper id.
async function getPlayersMap({ cachePath = CACHE_PATH, maxAgeMs = DEFAULT_MAX_AGE_MS } = {}) {
  let cache = null;
  if (fs.existsSync(cachePath)) {
    try {
      cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    } catch {
      cache = null; // corrupt cache file — treat as absent, re-fetch below.
    }
  }

  if (!isCacheFresh(cache, maxAgeMs)) {
    let res;
    try {
      res = await axios.get('https://api.sleeper.app/v1/players/nfl');
    } catch (err) {
      throw new Error(`SLEEPER_FETCH_FAILED: could not fetch Sleeper's player list — ${err.message}`);
    }
    cache = { fetchedAt: Date.now(), players: res.data };
    fs.mkdirSync(path.dirname(cachePath), { recursive: true });
    fs.writeFileSync(cachePath, JSON.stringify(cache));
  }

  return cache.players;
}

// Not cached — stat corrections can land after initial publication (see
// seasons/2026/Kicker I Hardly Know Her/reference/challenges.md: "scoring source is final Yahoo scoring after stat
// corrections"), so this should be fresh on every call.
async function getWeekRows(season, week) {
  let res;
  try {
    res = await axios.get(`https://api.sleeper.com/stats/nfl/${season}/${week}`, {
      params: { season_type: 'regular' },
    });
  } catch (err) {
    throw new Error(`SLEEPER_FETCH_FAILED: could not fetch Sleeper stats for season ${season} week ${week} — ${err.message}`);
  }
  return res.data;
}

function indexStats(rows) {
  return new Map(rows.map((row) => [row.player_id, row.stats || {}]));
}

async function getWeekStats(season, week) {
  return indexStats(await getWeekRows(season, week));
}

module.exports = {
  extractChallengeStats,
  isCacheFresh,
  normalizeTeam,
  createPlayerMatcher,
  getPlayersMap,
  getWeekRows,
  indexStats,
  getWeekStats,
};
