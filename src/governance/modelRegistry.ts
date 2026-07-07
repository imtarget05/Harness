/**
 * Model registry placeholder.
 * Tracks available LLM models and versions.
 */
export interface ModelInfo {
  name: string;
  version: string;
  provider: string;
}

export class ModelRegistry {
  private models: ModelInfo[] = [];

  register(model: ModelInfo): void {
    this.models.push(model);
  }

  list(): ModelInfo[] {
    return this.models;
  }

  find(name: string): ModelInfo | undefined {
    return this.models.find((m) => m.name === name);
  }
}