"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = authorize;
/**
 * Authorization placeholder.
 * Checks if user has required role.
 */
function authorize(userId, requiredRole) {
    // In real system, fetch user roles from DB or IAM.
    const mockRoles = {
        admin: ['admin', 'user'],
        user1: ['user'],
    };
    const roles = mockRoles[userId] ?? [];
    return roles.includes(requiredRole);
}
