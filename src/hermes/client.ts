import { HermesConfig } from '../config';
import { TaskContext, RouteDecision, PlanDecision, ToolsDecision } from '../types';
import { FetchLike, resolveFetch } from '../util/fetch';

import { randomUUID } from 'crypto';
import { logger } from '../observability/logging';
import { startSpan } from '../observability/tracing';
import { incCounter, observeHistogram } from '../observability/metrics';

export interface HermesClientOptions {
  config: HermesConfig;
  fetchImpl?: FetchLike;
}

export class HermesClient {
  private readonly config: HermesConfig;
  private readonly fetch: FetchLike;

  constructor(options: HermesClientOptions) {
    this.config = options.config;
    this.fetch = resolveFetch(options.fetchImpl);
  }

  private async post<T>(endpoint: string, body: unknown): Promise<T> {
    const url = `${this.config.baseUrl}${endpoint}`;
    const traceId = randomUUID();
    const stopSpan = startSpan(`hermes_${endpoint}`);
    const start = Date.now();

    logger.info('Hermes request', { traceId, endpoint, body });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

    try {
      const response = await this.fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const latency = Date.now() - start;
      observeHistogram('hermes_latency_ms', latency);
      incCounter('hermes_requests');

      if (!response.ok) {
        logger.error('Hermes API error', { traceId, status: response.status, statusText: response.statusText });
        throw new Error(`Hermes API Error: ${response.status} ${response.statusText}`);
      }

      const data = (await response.json()) as T;
      logger.info('Hermes response', { traceId, endpoint, status: response.status });
      stopSpan(); // finalize span
      return data;
    } catch (error: any) {
      const latency = Date.now() - start;
      observeHistogram('hermes_latency_ms', latency);
      incCounter('hermes_errors');
      logger.error('Hermes request error', { traceId, error: error.message });
      stopSpan(); // finalize span even on error
      if (error.name === 'AbortError') {
        throw new Error(`Hermes API request timed out after ${this.config.timeout}ms`);
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async route(context: TaskContext): Promise<RouteDecision> {
    const response = await this.post<{ decision: RouteDecision }>('/route', { context });
    return response.decision;
  }

  async plan(context: TaskContext): Promise<PlanDecision> {
    const response = await this.post<{ plan: PlanDecision }>('/plan', { context });
    return response.plan;
  }

  async discoverTools(context: TaskContext): Promise<ToolsDecision> {
    const response = await this.post<{ tools: ToolsDecision }>('/tools', { context });
    return response.tools;
  }
}