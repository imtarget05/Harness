import express, { Request, Response } from 'express';
import { hermesConfig } from '../config';

const router = express.Router();

/**
 * GET /hermes/status
 * Returns current Hermes configuration.
 */
router.get('/status', (_req: Request, res: Response) => {
  res.json({ config: hermesConfig });
});

/**
 * POST /hermes/config
 * Body may contain any subset of HermesConfig fields.
 * Updates in‑memory config (runtime only).
 */
router.post('/config', (req: Request, res: Response) => {
  const {
    enabled,
    baseUrl,
    apiKey,
    timeout,
    retryCount,
    confidenceThreshold,
  } = req.body as Partial<typeof hermesConfig>;

if (enabled !== undefined) {
  if (typeof enabled === 'boolean') {
    hermesConfig.enabled = enabled;
  } else {
    hermesConfig.enabled = String(enabled).toLowerCase() === 'true';
  }
}
  if (baseUrl !== undefined) hermesConfig.baseUrl = baseUrl;
  if (apiKey !== undefined) hermesConfig.apiKey = apiKey;
  if (timeout !== undefined) hermesConfig.timeout = Number(timeout);
  if (retryCount !== undefined) hermesConfig.retryCount = Number(retryCount);
  if (confidenceThreshold !== undefined) hermesConfig.confidenceThreshold = Number(confidenceThreshold);

  res.json({ success: true, config: hermesConfig });
});

export default router;