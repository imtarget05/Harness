export async function executeParallel<T>(steps: Array<() => Promise<T>>): Promise<T[]> {
  return Promise.all(steps.map((step) => step()));
}