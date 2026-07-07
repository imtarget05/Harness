"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspaceContext = void 0;
/**
 * Workspace context placeholder.
 * Holds arbitrary contextual data for the current workspace.
 */
class WorkspaceContext {
    constructor() {
        this.data = {};
    }
    get(key) {
        return this.data[key];
    }
    set(key, value) {
        this.data[key] = value;
    }
}
exports.WorkspaceContext = WorkspaceContext;
