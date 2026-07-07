/**
 * Long‑term memory placeholder.
 * In real implementation would connect to vector DB or document store.
 */
export class LongTermMemory {
  async store(key: string, data: any): Promise<void> {
    // stub: no persistence
    console.log(`Storing ${key} in long‑term memory (stub)`);
  }

  async retrieve(key: string): Promise<any> {
    // stub: always return null
    console.log(`Retrieving ${key} from long‑term memory (stub)`);
    return null;
  }
}