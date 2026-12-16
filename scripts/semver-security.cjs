// Exercise actual locked development dependencies, isolated to bound ReDoS failures.
const assert = require('node:assert/strict');
const { readdirSync } = require('node:fs');
const { resolve } = require('node:path');
const { spawnSync } = require('node:child_process');
const root = resolve(process.env.SEMVER_ROOT || 'node_modules/.pnpm');
const packages = readdirSync(root).filter(name => /^semver@[67]\./.test(name));
assert.ok(packages.some(name => name.startsWith('semver@6.')));
assert.ok(packages.some(name => name.startsWith('semver@7.')));
for (const name of packages) {
  const child = spawnSync(process.execPath, ['-e', `
    const assert = require('node:assert/strict');
    const semver = require(process.argv[1]);
    const prefix = 'v'.repeat(500000);
    assert.equal(semver.validRange(prefix), null);
    assert.equal(semver.validRange('>= ' + prefix + '1'), '>=1.0.0');
    assert.equal(semver.satisfies('1.2.3', '>= ' + prefix + '1'), true);
    assert.equal(semver.satisfies('2.0.0', '>=1.0.0 <2.0.0'), false);
    assert.equal(semver.satisfies('1.5.0', '>=1.0.0 <2.0.0'), true);
  `, resolve(root, name, 'node_modules/semver')], { encoding: 'utf8', timeout: 10000 });
  assert.ifError(child.error);
  assert.equal(child.status, 0, name + ': ' + child.stderr);
  console.log(name + ': range parsing and bounded hostile input passed');
}
