declare module 'vscode' {
    export interface ExtensionContext {
        subscriptions: Array<{ dispose(): unknown }>;
    }

    export interface InputBoxOptions {
        prompt?: string;
    }

    export const commands: {
        registerCommand(command: string, callback: (...args: any[]) => unknown): { dispose(): void };
    };

    export const window: {
        showInputBox(options?: InputBoxOptions): Promise<string | undefined>;
        showInformationMessage(message: string): Promise<string | undefined>;
    };
}
