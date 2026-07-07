"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkPermission = checkPermission;
/**
 * Permission placeholder.
 * Checks if a user is allowed to invoke a specific tool.
 */
function checkPermission(userId, toolName) {
    // Mock permission table
    const allowed = {
        admin: ['*'],
        user1: ['fileSystem', 'git'],
    };
    const perms = allowed[userId] ?? [];
    return perms.includes('*') || perms.includes(toolName);
}
