"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleManager = void 0;
class RoleManager {
    constructor() {
        this.roles = new Map();
    }
    define(role) {
        this.roles.set(role.name, role);
    }
    get(name) {
        return this.roles.get(name);
    }
    assign(userId, roleName, userMgr) {
        const user = userMgr.get(userId);
        if (user && this.roles.has(roleName)) {
            user.roles.push(roleName);
        }
    }
}
exports.RoleManager = RoleManager;
