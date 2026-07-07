/**
 * Context builder placeholder.
 * Aggregates intent, entities, language into a TaskContext.
 */
import { TaskContext } from '../types';
import { detectIntent } from './detection';
import { extractEntities } from './entityExtraction';
import { detectLanguage } from './languageDetection';

export function buildContext(input: string): TaskContext {
  const intent = detectIntent(input);
  const entities = extractEntities(input);
  const language = detectLanguage(input);
  return {
    intent,
    // extend with additional fields as needed
    // e.g., entities, language could be added to TaskContext definition
  };
}