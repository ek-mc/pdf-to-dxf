// Exercise the actual ESLint dependency, not an unrelated direct installation.
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const { mkdtempSync, writeFileSync, existsSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const eslintRequire = createRequire(require.resolve('eslint'));
const spawn = eslintRequire('cross-spawn');
assert.equal(eslintRequire('cross-spawn/package.json').version, '7.1.2');
const input = 'quoted " argument & literal';
const result = spawn.sync(process.execPath, ['-e', 'process.stdout.write(process.argv[1])', input], {encoding:'utf8'});
assert.equal(result.status, 0, result.stderr);
assert.equal(result.stdout, input);
if (process.platform === 'win32') {
  const dir = mkdtempSync(join(tmpdir(), 'spawn-security-'));
  try {
    writeFileSync(join(dir, 'forward.cmd'), '@echo off\r\necho %*\r\n');
    // A quoted command previously bypassed batch detection (GHSA-w3gc-668g-rf8f).
    const attack = '" & echo injected > marker.txt & "';
    for (const command of [join(dir, 'forward.cmd'), '"' + join(dir, 'forward.cmd') + '"']) {
    const checked = spawn.sync(command, [attack], {cwd:dir, encoding:'utf8'});
    assert.ifError(checked.error);
    assert.equal(checked.status, 0, checked.stderr);
    assert.equal(existsSync(join(dir, 'marker.txt')), false, 'batch arguments must not execute a second command');
    assert.match(checked.stdout, /injected/);
    }
    console.log('Windows batch argument injection regression passed');
  } finally { rmSync(dir, {recursive:true, force:true}); }
} else {
  console.log('Executable argument roundtrip passed; Windows batch regression requires Windows CI');
}
