// yahoo/get-free-agents.js
const { launchContext } = require('./browser');
const { getFreeAgents } = require('./pages/free-agents-page');
const { withFullNames } = require('./player-names');

async function main() {
  const position = process.argv[2]; // optional
  const context = await launchContext();
  try {
    const page = await context.newPage();
    const agents = await getFreeAgents(page, { position });
    console.log(JSON.stringify(withFullNames(agents), null, 2));
  } finally {
    await context.close();
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
