"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("../config");
const router = express_1.default.Router();
/**
 * GET /hermes/status
 * Returns current Hermes configuration.
 */
router.get('/status', (_req, res) => {
    res.json({ config: config_1.hermesConfig });
});
/**
 * POST /hermes/config
 * Body may contain any subset of HermesConfig fields.
 * Updates in‑memory config (runtime only).
 */
router.post('/config', (req, res) => {
    const { enabled, baseUrl, apiKey, timeout, retryCount, confidenceThreshold, } = req.body;
    if (enabled !== undefined) {
        if (typeof enabled === 'boolean') {
            config_1.hermesConfig.enabled = enabled;
        }
        else {
            config_1.hermesConfig.enabled = String(enabled).toLowerCase() === 'true';
        }
    }
    if (baseUrl !== undefined)
        config_1.hermesConfig.baseUrl = baseUrl;
    if (apiKey !== undefined)
        config_1.hermesConfig.apiKey = apiKey;
    if (timeout !== undefined)
        config_1.hermesConfig.timeout = Number(timeout);
    if (retryCount !== undefined)
        config_1.hermesConfig.retryCount = Number(retryCount);
    if (confidenceThreshold !== undefined)
        config_1.hermesConfig.confidenceThreshold = Number(confidenceThreshold);
    res.json({ success: true, config: config_1.hermesConfig });
});
exports.default = router;
