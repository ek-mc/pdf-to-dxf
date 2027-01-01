// Exercise ESLint's actual YAML parser without large allocations.
const assert = require('node:assert/strict');
const {createRequire} = require('node:module');
const eslintRequire = createRequire(require.resolve('eslint'));
const configRequire = createRequire(eslintRequire.resolve('@eslint/eslintrc'));
const yaml = configRequire('js-yaml');
assert.deepEqual(yaml.load('checks:\n  - lint\n  - test\n'), {checks:['lint','test']});
assert.equal(yaml.load('? [alpha, beta]\n: ok\n')['alpha,beta'], 'ok');
// GHSA-2xrw-5p2q-h55j: flat aliases inside keys must have bounded normalization.
const doc = 'value: &v "'+'x'.repeat(1024)+'"\n? ['+Array(32).fill('*v').join(', ')+']\n: bounded\n';
const parsed = yaml.load(doc);
const key = Object.keys(parsed).find(k => k !== 'value');
assert.ok(key.length <= 259, `expanded sequence key was ${key.length} chars`);
assert.equal(parsed[key], 'bounded');
assert.throws(() => yaml.load('? [[nested]]\n: rejected\n'), /nested arrays/);
console.log('Actual YAML ordinary and bounded alias-key regressions passed');
