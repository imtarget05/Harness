/**
 * Session memory placeholder.
 * Stores transient key‑value pairs for a single session.
 */
export class SessionMemory {
  private store: Record<string, any> = {};

  get(key: string): any {
    return this.store[key];
  }

  set(key: string, value: any): void {
    this.store[key] = value;
  }
}