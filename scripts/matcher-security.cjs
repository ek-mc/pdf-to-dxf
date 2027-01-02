// Use API Extractor's resolved matcher to detect shared-cache poisoning across callers.
const assert = require('node:assert/strict');
const { createRequire } = require('node:module');
const pluginRequire = createRequire(require.resolve('vite-plugin-dts'));
const extractorRequire = createRequire(pluginRequire.resolve('@microsoft/api-extractor'));
const { minimatch } = extractorRequire('minimatch');
const options = JSON.parse('{"__proto__":{"nocase":true}}');
minimatch('SECURITY-CACHE.TXT', 'security-cache.txt', options);
assert.equal(minimatch('SECURITY-CACHE.TXT', 'security-cache.txt'), false);
assert.equal(minimatch('security-cache.txt', '*.txt'), true);
assert.equal(minimatch('SECURITY-CACHE.TXT', '*.txt'), false);
assert.equal({}.nocase, undefined);
console.log('Matcher isolation, ordinary matching and prototype controls passed');

// GHSA-2mvf-44v5-7m6v: defaults() must not poison an independent caller.
const inherited = JSON.parse('{"__proto__":{"nocase":true},"braceExpandMax":5}');
minimatch.defaults(inherited)('SECURITY-INHERITED.TXT', 'security-inherited.txt');
assert.equal(minimatch('SECURITY-INHERITED.TXT', 'security-inherited.txt', {braceExpandMax:5}), false);
// GHSA-49wm-jrhm-7jr8: non-finite numeric options must not collide with null.
const limited = minimatch.defaults({braceExpandMax:null});
limited('cache-a', 'cache-{a,b}', {braceExpandMax:Infinity});
const {Minimatch} = extractorRequire('minimatch');
assert.equal(limited('cache-a', 'cache-{a,b}'), new Minimatch('cache-{a,b}', {braceExpandMax:null}).match('cache-a'));
// Keep the documented globstar depth cap intact after a non-finite cache priming call.
const deepPattern = '**/a' + '/**/a'.repeat(201) + '/b';
const deepPath = 'a/'.repeat(202) + 'b';
const depthLimited = minimatch.defaults({maxGlobstarRecursion:null});
depthLimited(deepPath, deepPattern, {maxGlobstarRecursion:Infinity});
assert.equal(depthLimited(deepPath, deepPattern), false);
assert.equal(minimatch('cache-a', 'cache-{a,b}', {braceExpandMax:2}), true);
console.log('Inherited and non-finite option cache isolation passed');

// Check merged brace rows keep directory and suffix alternatives correlated.
const rows = new Minimatch('{src/a.ts,src/b.ts,test/a.js,test/b.js}');
for (const name of ['a', 'b']) {
  assert.equal(rows.match(`src/${name}.ts`), true);
  assert.equal(rows.match(`test/${name}.js`), true);
  assert.equal(rows.match(`src/${name}.js`), false);
  assert.equal(rows.match(`test/${name}.ts`), false);
}
