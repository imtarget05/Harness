/**
 * VSCode extension placeholder.
 * Registers a command that sends a task to the Harness orchestrator.
 */
import * as vscode from 'vscode';
import { Orchestrator } from '../orchestrator';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('harness.runTask', async () => {
    const input = await vscode.window.showInputBox({ prompt: 'Enter task description' });
    if (input) {
      const orch = new Orchestrator();
      const decision = await orch.handle({ input });
      vscode.window.showInformationMessage(`Routing: ${decision.selectedAgent}`);
    }
  });
  context.subscriptions.push(disposable);
}

export function deactivate() { }