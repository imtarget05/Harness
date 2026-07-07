/**
 * Entity extraction placeholder.
 * Returns a list of simple tokenized words as entities.
 */
export function extractEntities(input: string): string[] {
  return input.split(/\\s+/).filter((t) => t.length > 2);
}