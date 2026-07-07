"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HermesToolService = void 0;
const client_1 = require("./client");
const config_1 = require("../config");
/**
 * Service to discover tools via Hermes.
 * Returns internal tool representations.
 */
class HermesToolService {
    constructor() {
        this.client = new client_1.HermesClient({ config: config_1.hermesConfig });
    }
    /**
     * Discover tools for given task context.
     * If Hermes unavailable, returns empty list.
     */
    async discoverTools(context) {
        try {
            const decision = await this.client.discoverTools(context);
            // Map Hermes tool identifiers to internal structure
            return decision.availableTools.map((id) => ({
                id,
                name: id,
                capabilities: [], // placeholder; could be enriched from Hermes response
            }));
        }
        catch (err) {
            console.warn('Hermes tool discovery failed:', err);
            return [];
        }
    }
}
exports.HermesToolService = HermesToolService;
