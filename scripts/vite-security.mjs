import { createServer as createHttpServer } from 'node:http';
import assert from 'node:assert/strict';
import { createServer, build } from 'vite';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Load actual Vite virtual modules with attacker-controlled quotes/newlines.
// Generated JavaScript must parse and must never execute the suffix as code.
// Use a private, non-listening HTTP server instead of binding shared port 24678.
const server = await createServer({
  server: { middlewareMode: true, watch: null, ws: { server: createHttpServer() } },
  optimizeDeps: { noDiscovery: true },
});
try {
  for (const prefix of ['__vite-browser-external:', '__vite-optional-peer-dep:']) {
    const suffix = 'probe"); globalThis.__viteSecurityCanary = true; //\n` ${process} :peer:parent';
    const result = await server.environments.client.pluginContainer.load(prefix + suffix);
    assert.ok(result, `Vite must handle ${prefix}`);
    const code = typeof result === 'string' ? result : result.code;
    delete globalThis.__viteSecurityCanary;
    try { await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64')); }
    catch (error) {
      // Optional peer module deliberately throws; syntax errors are regressions.
      assert.notEqual(error.name, 'SyntaxError');
      assert.match(error.message, /Could not resolve/);
    }
    assert.equal(globalThis.__viteSecurityCanary, undefined);
  }
} finally { await server.close(); }

console.log('Real Vite virtual-module injection parsing/canary checks passed');

// Regression for PR #67: a stale Rolldown override broke Vite's builtin
// import-analysis plugin before any application code could be bundled.
const fixture = await mkdtemp(join(tmpdir(), 'pdf-vite-contract-'));
try {
  await writeFile(join(fixture, 'entry.js'), 'export const value = 42;\n');
  const result = await build({ configFile: false, root: fixture, logLevel: 'silent',
    build: { write: false, minify: false,
      lib: { entry: join(fixture, 'entry.js'), formats: ['es'], fileName: 'contract' } } });
  const outputs = Array.isArray(result) ? result : [result];
  assert.ok(outputs.some(bundle => bundle.output.some(chunk =>
    chunk.type === 'chunk' && chunk.code.includes('42'))), 'Vite/Rolldown must emit a real library chunk');
} finally { await rm(fixture, { recursive: true, force: true }); }
console.log('Vite/Rolldown builtin-plugin library-build regression passed');
