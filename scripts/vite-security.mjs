import assert from 'node:assert/strict';
import { createServer } from 'vite';

// Load actual Vite virtual modules with attacker-controlled quotes/newlines.
// Generated JavaScript must parse and must never execute the suffix as code.
const server = await createServer({ server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true } });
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
