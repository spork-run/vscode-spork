import test from 'node:test';
import assert from 'node:assert/strict';
import Module from 'node:module';

// Minimal vscode mock so we can verify provider registration & endpoint resolution without Electron
const mockRegistrations = [];
const mockCommands = new Map();
let currentMode = 'hosted';

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'vscode') {
    return {
      EventEmitter: class {
        constructor() {
          this.listeners = [];
          this.event = (fn) => this.listeners.push(fn);
        }
        fire() {
          for (const fn of this.listeners) fn();
        }
        dispose() {}
      },
      Uri: { parse: (s) => ({ toString: () => s, raw: s }) },
      McpHttpServerDefinition: class {
        constructor(label, uri, headers, version) {
          this.label = label;
          this.uri = uri;
          this.headers = headers;
          this.version = version;
        }
      },
      ConfigurationTarget: { Global: 1 },
      lm: {
        registerMcpServerDefinitionProvider(id, provider) {
          mockRegistrations.push({ id, provider });
          return { dispose() {} };
        },
      },
      workspace: {
        getConfiguration: () => ({
          get: (_k, def) => currentMode || def,
          update: async (_k, v) => {
            currentMode = v;
          },
        }),
        onDidChangeConfiguration: () => ({ dispose() {} }),
      },
      commands: {
        registerCommand: (name, fn) => {
          mockCommands.set(name, fn);
          return { dispose() {} };
        },
      },
      window: { showInformationMessage: () => {} },
      env: { openExternal: async () => true },
    };
  }
  return origLoad.apply(this, arguments);
};

const ext = await import('../extension.js');

test('registers spork.mcpProvider pointing to hosted OAuth MCP and switches to sandbox cleanly', async () => {
  const ctx = { subscriptions: [] };
  ext.activate(ctx);

  assert.equal(mockRegistrations.length, 1);
  assert.equal(mockRegistrations[0].id, 'spork.mcpProvider');

  const hostedDefs = mockRegistrations[0].provider.provideMcpServerDefinitions();
  assert.equal(hostedDefs.length, 1);
  assert.equal(hostedDefs[0].uri.toString(), 'https://mcp.spork.run/mcp');

  await mockCommands.get('spork.useSandboxMcp')();
  const sandboxDefs = mockRegistrations[0].provider.provideMcpServerDefinitions();
  assert.equal(sandboxDefs[0].uri.toString(), 'https://mcp.spork.run/try');

  await mockCommands.get('spork.useHostedMcp')();
  const backToHosted = mockRegistrations[0].provider.provideMcpServerDefinitions();
  assert.equal(backToHosted[0].uri.toString(), 'https://mcp.spork.run/mcp');
});
