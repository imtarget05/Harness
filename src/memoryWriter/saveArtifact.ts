import * as fs from 'fs';
import * as path from 'path';
import { Artifact } from '../response/artifact';

export function registerArtifact(artifact: Artifact, indexFile = 'artifacts.json'): Artifact[] {
  const filePath = path.resolve(process.cwd(), indexFile);
  let index: Artifact[] = [];
  if (fs.existsSync(filePath)) {
    index = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as Artifact[];
  }
  const next = index.filter((entry) => entry.url !== artifact.url).concat(artifact);
  fs.writeFileSync(filePath, `${JSON.stringify(next, null, 2)}\n`);
  return next;
}