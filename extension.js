'use strict';

const vscode = require('vscode');

const HOSTED_MCP_URL = 'https://mcp.spork.run/mcp';
const SANDBOX_MCP_URL = 'https://mcp.spork.run/try';

/**
 * Resolve the active Spork remote MCP endpoint from user settings.
 * Auth is delegated entirely to VS Code's native MCP OAuth 2.1 flow (no hardcoded keys).
 */
function resolveEndpoint(mode) {
  return mode === 'sandbox'
    ? { label: 'Spork (Keyless Sandbox)', uri: SANDBOX_MCP_URL, version: '1.0.0' }
    : { label: 'Spork', uri: HOSTED_MCP_URL, version: '1.0.0' };
}

function activate(context) {
  const didChange = new vscode.EventEmitter();
  context.subscriptions.push(didChange);

  if (vscode.lm && typeof vscode.lm.registerMcpServerDefinitionProvider === 'function') {
    const provider = {
      onDidChangeMcpServerDefinitions: didChange.event,
      provideMcpServerDefinitions() {
        const mode = vscode.workspace.getConfiguration('spork').get('mode', 'hosted');
        const ep = resolveEndpoint(mode);
        if (typeof vscode.McpHttpServerDefinition === 'function') {
          return [new vscode.McpHttpServerDefinition(ep.label, vscode.Uri.parse(ep.uri), undefined, ep.version)];
        }
        return [
          {
            label: ep.label,
            uri: vscode.Uri.parse(ep.uri),
            version: ep.version,
          },
        ];
      },
    };
    context.subscriptions.push(vscode.lm.registerMcpServerDefinitionProvider('spork.mcpProvider', provider));
  }

  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('spork.mode')) {
        didChange.fire();
      }
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('spork.useHostedMcp', async () => {
      await vscode.workspace.getConfiguration('spork').update('mode', 'hosted', vscode.ConfigurationTarget.Global);
      didChange.fire();
      vscode.window.showInformationMessage('Spork MCP switched to hosted OAuth 2.1 endpoint (https://mcp.spork.run/mcp).');
    }),
    vscode.commands.registerCommand('spork.useSandboxMcp', async () => {
      await vscode.workspace.getConfiguration('spork').update('mode', 'sandbox', vscode.ConfigurationTarget.Global);
      didChange.fire();
      vscode.window.showInformationMessage('Spork MCP switched to keyless /try sandbox (10 free credits/week).');
    }),
    vscode.commands.registerCommand('spork.openDashboard', async () => {
      await vscode.env.openExternal(vscode.Uri.parse('https://spork.run/app'));
    }),
    vscode.commands.registerCommand('spork.openDocs', async () => {
      await vscode.env.openExternal(vscode.Uri.parse('https://spork.run/agents/vscode'));
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate, resolveEndpoint, HOSTED_MCP_URL, SANDBOX_MCP_URL };
