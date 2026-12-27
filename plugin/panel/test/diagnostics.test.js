import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runDiagnostics } from '../src/cep/diagnostics.js';

const TOKEN = 'a'.repeat(64);

function makeDeps({
  token = TOKEN,
  sessionAt = Date.now(),
  execResult = 'pong',
} = {}) {
  const calls = [];
  const fs = {
    existsSync: () => token !== null,
    readFileSync: () => token,
  };
  return {
    calls,
    getHost: () => ({
      getMcpSessions: () => sessionAt
        ? [{ sessionId: 'session-1', lastActivityAt: sessionAt }]
        : [],
    }),
    fs,
    platform: {
      fs,
      paths: {
        configRoot: '/Users/tester/.ae-mcp',
        join: (parts) => parts.join('/'),
      },
      resolveExecutable: async (id) => {
        throw new Error('diagnostics must not look for a program: ' + id);
      },
    },
    fetchImpl: async (url, options = {}) => {
      calls.push({ url, options });
      if (!options.method) {
        return {
          ok: true,
          json: async () => ({ ok: true, pluginVersion: '0.9.6', port: 11488 }),
        };
      }
      const body = JSON.parse(options.body);
      if (body.code === '"pong"') {
        return { ok: true, json: async () => ({ ok: true, result: execResult }) };
      }
      return { ok: true, json: async () => ({ ok: true, result: 'unsaved' }) };
    },
  };
}

test('runDiagnostics checks host, MCP session and AE, and starts no AI CLI', async () => {
  const deps = makeDeps();
  const items = await runDiagnostics({ ...deps, port: 11488 });
  assert.deepEqual(items.map((item) => item.id), [
    'host-listening',
    'token-file',
    'mcp-session',
    'ae-project',
    'extendscript-ping',
  ]);
  assert.ok(items.every((item) => item.ok));
  assert.match(items[0].detail, /0\.9\.6/);
  assert.match(items[3].detail, /unsaved/);
  assert.equal(deps.calls[1].options.headers['x-ae-mcp-token'], TOKEN);
  assert.doesNotMatch(JSON.stringify(items), /offline service|repair-service/i);
});

test('runDiagnostics reports missing token while stale MCP activity stays neutral', async () => {
  const stale = Date.now() - (11 * 60 * 1000);
  const items = await runDiagnostics({
    ...makeDeps({ token: null, sessionAt: stale }),
    port: 11488,
  });
  assert.equal(items.find((item) => item.id === 'token-file').ok, false);
  const session = items.find((item) => item.id === 'mcp-session');
  assert.equal(session.ok, true);
  assert.equal(session.detail, 'No recent MCP session');
});

test('runDiagnostics treats a never-used MCP session as neutral', async () => {
  const items = await runDiagnostics({ ...makeDeps({ sessionAt: 0 }), port: 11488 });
  const session = items.find((item) => item.id === 'mcp-session');
  assert.equal(session.ok, true);
  assert.equal(session.detail, 'No recent MCP session');
});

test('runDiagnostics exec probes identify as the panel-internal client', async () => {
  const deps = makeDeps();
  await runDiagnostics({ ...deps, port: 11488 });
  const execCalls = deps.calls.filter((call) => call.url.endsWith('/exec'));
  assert.equal(execCalls.length, 2);
  for (const call of execCalls) {
    assert.equal(
      call.options.headers['x-ae-mcp-client'],
      'panel-diagnostics/internal',
    );
  }
});