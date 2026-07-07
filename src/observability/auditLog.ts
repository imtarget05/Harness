import * as fs from 'fs';
import * as path from 'path';

const auditFile = path.resolve(process.cwd(), 'audit.log');

export interface AuditEntry {
  timestamp: string;
  event: string;
  details: Record<string, unknown>;
}

export function recordAudit(event: string, details: Record<string, unknown> = {}): AuditEntry {
  const entry: AuditEntry = {
    timestamp: new Date().toISOString(),
    event,
    details,
  };
  fs.appendFileSync(auditFile, `${JSON.stringify(entry)}\n`);
  return entry;
}