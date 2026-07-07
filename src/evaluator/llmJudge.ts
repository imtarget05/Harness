export interface LlmJudgeOptions {
  fetchImpl?: FetchLike;
  endpoint?: string;
  apiKey?: string;
  model?: string;
  timeoutMs?: number;
}

export interface FetchLikeResponse {
  ok: boolean;
  status: number;
  statusText: string;
  json(): Promise<unknown>;
  text(): Promise<string>;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<FetchLikeResponse>;

export async function judgeResponse(response: string, options: LlmJudgeOptions = {}): Promise<number> {
  const endpoint = options.endpoint ?? process.env.LLM_JUDGE_URL ?? 'https://api.openai.com/v1/chat/completions';
  const apiKey = options.apiKey ?? process.env.LLM_API_KEY;
  const model = options.model ?? process.env.LLM_JUDGE_MODEL ?? 'gpt-4.1-mini';
  const fetchImpl = options.fetchImpl ?? (globalThis.fetch?.bind(globalThis) as FetchLike | undefined);

  if (!apiKey || !fetchImpl) {
    return heuristicJudge(response);
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  const timer = controller ? setTimeout(() => controller.abort(), options.timeoutMs ?? 10_000) : undefined;

  try {
    const apiResponse = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'Return only a numeric score between 0 and 1.' },
          { role: 'user', content: response },
        ],
        temperature: 0,
      }),
      ...(controller ? { signal: controller.signal } : {}),
    });

    if (!apiResponse.ok) {
      return heuristicJudge(response);
    }

    const payload = (await apiResponse.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const content = payload.choices?.[0]?.message?.content ?? '';
    const score = Number.parseFloat(content.trim());
    return clampScore(Number.isFinite(score) ? score : heuristicJudge(response));
  } catch {
    return heuristicJudge(response);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function heuristicJudge(response: string): number {
  const lengthScore = Math.min(1, response.length / 1000);
  const structureScore = /\n/.test(response) ? 0.2 : 0;
  const citationScore = /https?:\/\//i.test(response) || /\[.*\]\(.*\)/.test(response) ? 0.2 : 0;
  return clampScore(0.4 + lengthScore * 0.4 + structureScore + citationScore);
}

function clampScore(value: number): number {
  return Math.max(0, Math.min(1, value));
}