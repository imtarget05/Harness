"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.canAccessMcp = canAccessMcp;
/**
 * MCP permission placeholder.
 * Checks if a user can access a given MCP endpoint.
 */
function canAccessMcp(userId, mcpName) {
    const accessMatrix = {
        admin: ['remote9router'],
        user1: [],
    };
    const allowed = accessMatrix[userId] ?? [];
    return allowed.includes(mcpName);
}
