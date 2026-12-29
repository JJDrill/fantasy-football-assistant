// yahoo/player-names.js
//
// Yahoo names a team defense by nickname only ("Chiefs"). Everything the owner reads uses the full
// name ("Kansas City Chiefs DEF"; methodology/owner-reports.md section 2), so the scripts run their
// output through withFullNames just before printing. Lookups keep using the raw Yahoo names.

const DEFENSES = [
  'Arizona Cardinals', 'Atlanta Falcons', 'Baltimore Ravens', 'Buffalo Bills', 'Carolina Panthers', 'Chicago Bears',
  'Cincinnati Bengals', 'Cleveland Browns', 'Dallas Cowboys', 'Denver Broncos', 'Detroit Lions', 'Green Bay Packers',
  'Houston Texans', 'Indianapolis Colts', 'Jacksonville Jaguars', 'Kansas City Chiefs', 'Las Vegas Raiders',
  'Los Angeles Chargers', 'Los Angeles Rams', 'Miami Dolphins', 'Minnesota Vikings', 'New England Patriots',
  'New Orleans Saints', 'New York Giants', 'New York Jets', 'Philadelphia Eagles', 'Pittsburgh Steelers',
  'San Francisco 49ers', 'Seattle Seahawks', 'Tampa Bay Buccaneers', 'Tennessee Titans', 'Washington Commanders',
];
// Yahoo's nickname, and the city + nickname form some pages (and FantasyPros) use.
const BY_NAME = new Map(DEFENSES.flatMap((full) => [[full.split(' ').at(-1), `${full} DEF`], [full, `${full} DEF`]]));

// Keys that hold a player's name in the scripts' output. Fantasy team names (teamName, team_name)
// are left out on purpose: a manager may have named a team "Chiefs".
const NAME_KEYS = new Set(['name', 'playerName', 'player', 'add', 'drop', 'starter', 'bench']);

// Only an exact defense name changes, so real players (always first + last name) are never touched.
function fullName(name) {
  return BY_NAME.get(name) ?? name;
}

// Copy of a script's output with every defense named in full.
function withFullNames(value, key = null) {
  if (typeof value === 'string') return NAME_KEYS.has(key) ? fullName(value) : value;
  if (Array.isArray(value)) return value.map((v) => withFullNames(v));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withFullNames(v, k)]));
  }
  return value;
}

module.exports = { fullName, withFullNames };
