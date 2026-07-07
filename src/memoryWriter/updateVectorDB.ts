import { VectorMemory, VectorItem } from '../memory/vectorMemory';
import { createHash } from 'node:crypto';

export async function upsertVector(itemId: string, text: string): Promise<void> {
  const embedding = await embedText(text);
  const vm = new VectorMemory();
  await vm.upsert({ id: itemId, embedding } as VectorItem);
}

async function embedText(_text: string): Promise<number[]> {
  const dim = 128;
  const digest = createHash('sha256').update(_text).digest();
  return Array.from({ length: dim }, (_, index) => digest[index % digest.length] / 255);
}