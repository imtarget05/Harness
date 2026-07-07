export interface HermesConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  timeout: number;
  retryCount: number;
  confidenceThreshold: number;
}

export let hermesConfig: HermesConfig = {
  enabled: process.env.HERMES_ENABLED === 'true',
  baseUrl: process.env.HERMES_BASE_URL ?? 'http://localhost:8080/v1',
  apiKey: process.env.HERMES_API_KEY ?? '',
  timeout: Number(process.env.HERMES_TIMEOUT ?? 5000),
  retryCount: Number(process.env.HERMES_RETRY_COUNT ?? 3),
  confidenceThreshold: Number(process.env.HERMES_CONFIDENCE_THRESHOLD ?? 0.7),
};
