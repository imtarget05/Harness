/**
 * Session placeholder.
 * Stores per‑user session data in memory.
 */
type SessionData = Record<string, any>;

const sessions = new Map<string, SessionData>();

export function getSession(userId: string): SessionData {
  if (!sessions.has(userId)) {
    sessions.set(userId, {});
  }
  return sessions.get(userId)!;
}

export function setSession(userId: string, data: SessionData): void {
  sessions.set(userId, data);
}