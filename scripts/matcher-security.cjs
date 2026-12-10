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
