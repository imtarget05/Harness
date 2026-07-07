"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExecutionPlan = void 0;
class ExecutionPlan {
    constructor() {
        this.steps = [];
    }
    addStep(step) {
        if (!step.id || !step.action) {
            throw new Error('Execution step requires id and action');
        }
        if (this.steps.some((existing) => existing.id === step.id)) {
            throw new Error(`Duplicate execution step id: ${step.id}`);
        }
        this.steps.push(step);
    }
    validate() {
        const ids = new Set(this.steps.map((step) => step.id));
        for (const step of this.steps) {
            for (const dependency of step.dependsOn ?? []) {
                if (!ids.has(dependency)) {
                    throw new Error(`Missing dependency ${dependency} for step ${step.id}`);
                }
            }
        }
    }
    toJSON() {
        return { steps: [...this.steps] };
    }
}
exports.ExecutionPlan = ExecutionPlan;
