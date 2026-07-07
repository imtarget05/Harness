/**
 * Artifact store placeholder.
 * Stores artifacts metadata in a JSON file.
 */
import * as fs from 'fs';
import * as path from 'path';
import { Artifact } from '../response/artifact';

const indexFile = path.resolve(process.cwd(), 'artifacts-index.json');

export function addArtifactMeta(artifact: Artifact): void {
  let index: Artifact[] = [];
  if (fs.existsSync(indexFile)) {
    index = JSON.parse(fs.readFileSync(indexFile, 'utf-8'));
  }
  index.push(artifact);
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 2));
}