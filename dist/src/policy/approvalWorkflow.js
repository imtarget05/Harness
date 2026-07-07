"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestApproval = requestApproval;
/**
 * Approval workflow placeholder.
 * Simulates async human approval by always approving after 100 ms.
 */
async function requestApproval(userId, action) {
    console.log(`Requesting approval from ${userId} for ${action}`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 100));
}
