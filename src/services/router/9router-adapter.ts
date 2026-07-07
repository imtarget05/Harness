import { TaskContext, RouteDecision, Plugin } from '../../types';
import { CapabilityRegistry } from '../registry/capability-registry';

export interface RouteAdapterOptions {
  endpoint?: string;
  apiKey?: string;
  fetchImpl?: FetchLike;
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

function resolveFetch(fetchImpl?: FetchLike): FetchLike {
  if (fetchImpl) {
    return fetchImpl;
  }

  const globalFetch = globalThis.fetch?.bind(globalThis);
  if (!globalFetch) {
    throw new Error('No fetch implementation available for route resolution');
  }

  return globalFetch as FetchLike;
}

function createTimeoutSignal(timeoutMs: number | undefined): AbortSignal | undefined {
  if (!timeoutMs || typeof AbortController === 'undefined') {
    return undefined;
  }

  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeoutMs).unref?.();
  return controller.signal;
}

export async function findRoute(
  context: TaskContext,
  registry: CapabilityRegistry,
  options: RouteAdapterOptions = {}
): Promise<RouteDecision> {
  const availablePlugins = registry.listAvailable();
  const endpoint = options.endpoint ?? process.env.ROUTER_API_URL ?? 'http://127.0.0.1:8080/v1/route';
  const apiKey = options.apiKey ?? process.env.ROUTER_API_KEY;
  const fetchImpl = resolveFetch(options.fetchImpl);
  const signal = createTimeoutSignal(options.timeoutMs ?? 8_000);

  try {
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        context,
        plugins: availablePlugins.map((p: Plugin) => p.manifest),
      }),
      ...(signal ? { signal } : {}),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        selectedAgent: 'fallback-agent',
        selectedTools: [],
        strategy: 'fallback',
        confidence: 0,
        explanation: `Failed to get route from remote router: ${response.statusText}. ${errorText}`,
      };
    }

    const decision = (await response.json()) as RouteDecision;

    if (!decision?.selectedAgent || typeof decision.explanation !== 'string') {
      throw new Error('Remote router returned an invalid decision payload');
    }

    return {
      selectedAgent: decision.selectedAgent,
      selectedTools: Array.isArray(decision.selectedTools) ? decision.selectedTools : [],
      strategy: decision.strategy ?? 'remote',
      confidence: typeof decision.confidence === 'number' ? decision.confidence : 0.5,
      explanation: decision.explanation,
    };

  } catch (error) {
    return {
      selectedAgent: 'fallback-agent',
      selectedTools: [],
      strategy: 'fallback',
      confidence: 0,
      explanation: `Failed to get route from remote router: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}