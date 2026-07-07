export interface ExecutionStep {
  id: string;
  action: string;
  dependsOn?: string[];
  retryable?: boolean;
  timeoutMs?: number;
}

export class ExecutionPlan {
  readonly steps: ExecutionStep[] = [];

  addStep(step: ExecutionStep): void {
    if (!step.id || !step.action) {
      throw new Error('Execution step requires id and action');
    }
    if (this.steps.some((existing) => existing.id === step.id)) {
      throw new Error(`Duplicate execution step id: ${step.id}`);
    }
    this.steps.push(step);
  }

  validate(): void {
    const ids = new Set(this.steps.map((step) => step.id));
    for (const step of this.steps) {
      for (const dependency of step.dependsOn ?? []) {
        if (!ids.has(dependency)) {
          throw new Error(`Missing dependency ${dependency} for step ${step.id}`);
        }
      }
    }
  }

  toJSON(): { steps: ExecutionStep[] } {
    return { steps: [...this.steps] };
  }
}