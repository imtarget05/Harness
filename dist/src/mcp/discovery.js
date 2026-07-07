"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.discoverMcpEndpoints = discoverMcpEndpoints;
/**
 * MCP discovery placeholder.
 * Returns a static list of MCP endpoints.
 */
function discoverMcpEndpoints() {
    return [
        { name: 'remote9router', url: 'https://ricccag.abc-tunnel.us/v1' },
        // add more endpoints as needed
    ];
}
