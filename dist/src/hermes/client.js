"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HermesClient = void 0;
const fetch_1 = require("../util/fetch");
const crypto_1 = require("crypto");
const logging_1 = require("../observability/logging");
const tracing_1 = require("../observability/tracing");
const metrics_1 = require("../observability/metrics");
class HermesClient {
    constructor(options) {
        this.config = options.config;
        this.fetch = (0, fetch_1.resolveFetch)(options.fetchImpl);
    }
    async post(endpoint, body) {
        const url = `${this.config.baseUrl}${endpoint}`;
        const traceId = (0, crypto_1.randomUUID)();
        const stopSpan = (0, tracing_1.startSpan)(`hermes_${endpoint}`);
        const start = Date.now();
        logging_1.logger.info('Hermes request', { traceId, endpoint, body });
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
            (0, metrics_1.observeHistogram)('hermes_latency_ms', latency);
            (0, metrics_1.incCounter)('hermes_requests');
            if (!response.ok) {
                logging_1.logger.error('Hermes API error', { traceId, status: response.status, statusText: response.statusText });
                throw new Error(`Hermes API Error: ${response.status} ${response.statusText}`);
            }
            const data = (await response.json());
            logging_1.logger.info('Hermes response', { traceId, endpoint, status: response.status });
            stopSpan(); // finalize span
            return data;
        }
        catch (error) {
            const latency = Date.now() - start;
            (0, metrics_1.observeHistogram)('hermes_latency_ms', latency);
            (0, metrics_1.incCounter)('hermes_errors');
            logging_1.logger.error('Hermes request error', { traceId, error: error.message });
            stopSpan(); // finalize span even on error
            if (error.name === 'AbortError') {
                throw new Error(`Hermes API request timed out after ${this.config.timeout}ms`);
            }
            throw error;
        }
        finally {
            clearTimeout(timeoutId);
        }
    }
    async route(context) {
        const response = await this.post('/route', { context });
        return response.decision;
    }
    async plan(context) {
        const response = await this.post('/plan', { context });
        return response.plan;
    }
    async discoverTools(context) {
        const response = await this.post('/tools', { context });
        return response.tools;
    }
}
exports.HermesClient = HermesClient;
