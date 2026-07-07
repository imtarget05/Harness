export interface Artifact {
  name: string;
  url: string;
  type: string;
}

export function attachArtifact(response: string, artifact: Artifact): string {
  return `${response}\n\nArtifact: [${artifact.name}](${artifact.url}) (${artifact.type})`;
}
