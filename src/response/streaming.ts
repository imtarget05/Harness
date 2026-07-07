export interface StreamOptions {
  chunkSize?: number;
  delayMs?: number;
  signal?: AbortSignal;
}

export async function* streamResponse(message: string, options: StreamOptions = {}): AsyncGenerator<string> {
  const chunkSize = Math.max(1, options.chunkSize ?? 10);
  const delayMs = Math.max(0, options.delayMs ?? 0);

  for (let index = 0; index < message.length; index += chunkSize) {
    if (options.signal?.aborted) {
      return;
    }

    yield message.slice(index, index + chunkSize);

    if (delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}