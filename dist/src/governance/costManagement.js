"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CostManager = void 0;
class CostManager {
    constructor() {
        this.records = [];
    }
    charge(userId, amount) {
        this.records.push({ userId, amount });
    }
    totalForUser(userId) {
        return this.records.filter((r) => r.userId === userId).reduce((sum, r) => sum + r.amount, 0);
    }
}
exports.CostManager = CostManager;
