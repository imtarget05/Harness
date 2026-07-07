import { createHash } from 'node:crypto';
import * as fs from 'fs';
import * as path from 'path';

export interface IndexedDocument {
  id: string;
  contentHash: string;
  indexedAt: string;
}

export async function indexDocument(id: string, content: string, indexFile = 'document-index.json'): Promise<IndexedDocument> {
  const filePath = path.resolve(process.cwd(), indexFile);
  const entry: IndexedDocument = {
    id,
    contentHash: createHash('sha256').update(content).digest('hex'),
    indexedAt: new Date().toISOString(),
  };

  const existing: IndexedDocument[] = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf-8')) : [];
  const next = existing.filter((document) => document.id !== id).concat(entry);
  fs.writeFileSync(filePath, `${JSON.stringify(next, null, 2)}\n`);
  return entry;
}