"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PolicyManager = void 0;
class PolicyManager {
    constructor() {
        this.policies = [];
    }
    add(policy) {
        this.policies.push(policy);
    }
    evaluate(_context) {
        // stub: always allow
        return true;
    }
}
exports.PolicyManager = PolicyManager;
