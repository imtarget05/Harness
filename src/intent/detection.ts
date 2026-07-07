/**
 * Intent detection placeholder.
 * Returns intent summary and domain based on simple keyword rules.
 */
import { TaskContext } from '../types';

export function detectIntent(input: string): { summary: string; domain: string } {
  if (input.toLowerCase().includes('code')) {
    return { summary: input, domain: 'code' };
  }
  return { summary: input, domain: 'general' };
}