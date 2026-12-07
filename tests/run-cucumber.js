const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const cucumberCli = path.join(__dirname, 'node_modules', '@cucumber', 'cucumber', 'bin', 'cucumber.js');
if (!fs.existsSync(cucumberCli)) {
  console.error('Cucumber is not installed. Run npm install from the tests directory first.');
  process.exitCode = 1;
} else {
  const result = spawnSync(
    process.execPath,
    [cucumberCli, '--config', 'tests/cucumber.js'],
    {
      cwd: path.resolve(__dirname, '..'),
      stdio: 'inherit',
    },
  );

  if (result.error) {
    console.error('Unable to start Cucumber:', result.error.message);
    process.exitCode = 1;
  } else {
    process.exitCode = result.status ?? 1;
  }
}
