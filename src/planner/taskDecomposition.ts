export interface TaskDecompositionResult {
  tasks: string[];
  heuristics: string[];
}

const TASK_BOUNDARIES = /(?:,|\.|;|\n|\band then\b|\bthen\b|\bafter that\b|\bnext\b)/i;

export function decomposeTask(input: string): TaskDecompositionResult {
  const normalized = input.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return { tasks: [], heuristics: ['empty-input'] };
  }

  const rawSegments = normalized
    .split(TASK_BOUNDARIES)
    .map((segment) => segment.trim())
    .filter(Boolean);

  const tasks = rawSegments.map((segment, index) => `Step ${index + 1}: ${segment}`);
  const heuristics = ['delimiter-splitting'];

  if (tasks.length === 1 && normalized.length > 120) {
    heuristics.push('long-single-task');
  }

  return { tasks, heuristics };
}