/**
 * Workspace context placeholder.
 * Holds arbitrary contextual data for the current workspace.
 */
export class WorkspaceContext {
  private data: Record<string, any> = {};

  get(key: string): any {
    return this.data[key];
  }

  set(key: string, value: any): void {
    this.data[key] = value;
  }
}