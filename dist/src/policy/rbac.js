"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasRole = hasRole;
const roleMap = {
    admin: ['admin', 'user'],
    user1: ['user'],
};
function hasRole(userId, role) {
    const roles = roleMap[userId] ?? [];
    return roles.includes(role);
}
