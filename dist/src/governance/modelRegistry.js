"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelRegistry = void 0;
class ModelRegistry {
    constructor() {
        this.models = [];
    }
    register(model) {
        this.models.push(model);
    }
    list() {
        return this.models;
    }
    find(name) {
        return this.models.find((m) => m.name === name);
    }
}
exports.ModelRegistry = ModelRegistry;
