import { TaskContext, RouteDecision } from '../types';

export interface LlmRouteOptions {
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

export async function llmRoute(context: TaskContext, options: LlmRouteOptions = {}): Promise<RouteDecision> {
  const endpoint = options.endpoint ?? process.env.LLM_ROUTER_URL ?? 'https://api.openai.com/v1/chat/completions';
  const apiKey = options.apiKey ?? process.env.LLM_API_KEY;
  const model = options.model ?? process.env.LLM_ROUTER_MODEL ?? 'gpt-4.1-mini';
  const fetchImpl = options.fetchImpl ?? (globalThis.fetch?.bind(globalThis) as FetchLike | undefined);

  if (!fetchImpl || !apiKey) {
    return {
      selectedAgent: 'fallbackAgent',
      strategy: 'llm-fallback',
      confidence: 0,
      explanation: 'LLM router unavailable because endpoint or API key is missing.',
    };
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  const timeout = options.timeoutMs ?? 10_000;
  const timer = controller ? setTimeout(() => controller.abort(), timeout) : undefined;

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: 'Return only JSON with selectedAgent, selectedTools, strategy, confidence, explanation.',
          },
          {
            role: 'user',
            content: JSON.stringify({ intent: context.intent, domain: context.intent.domain }),
          },
        ],
        temperature: 0,
      }),
      ...(controller ? { signal: controller.signal } : {}),
    });

    if (!response.ok) {
      return {
        selectedAgent: 'fallbackAgent',
        strategy: 'llm-fallback',
        confidence: 0,
        explanation: `LLM router request failed: ${response.statusText}`,
      };
    }

    const raw = await response.json();
    const content = extractJsonContent(raw);
    return normalizeRouteDecision(content);
  } catch (error) {
    return {
      selectedAgent: 'fallbackAgent',
      strategy: 'llm-fallback',
      confidence: 0,
      explanation: `LLM router failed: ${error instanceof Error ? error.message : String(error)}`,
    };
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

function extractJsonContent(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') {
    return raw;
  }

  const payload = raw as { choices?: Array<{ message?: { content?: string } }> };
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content !== 'string') {
    return raw;
  }

  try {
    return JSON.parse(content);
  } catch {
    return { explanation: content };
  }
}

function normalizeRouteDecision(raw: unknown): RouteDecision {
  const decision = (raw && typeof raw === 'object' ? raw : {}) as Partial<RouteDecision> & { explanation?: unknown };
  return {
    selectedAgent: typeof decision.selectedAgent === 'string' && decision.selectedAgent ? decision.selectedAgent : 'fallbackAgent',
    selectedTools: Array.isArray(decision.selectedTools) ? decision.selectedTools.filter((tool): tool is string => typeof tool === 'string') : [],
    strategy: typeof decision.strategy === 'string' ? decision.strategy : 'llm',
    confidence: typeof decision.confidence === 'number' ? decision.confidence : 0.5,
    explanation: typeof decision.explanation === 'string' ? decision.explanation : 'LLM router produced a decision.',
  };
}