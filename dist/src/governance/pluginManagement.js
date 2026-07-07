"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginManager = void 0;
class PluginManager {
    constructor() {
        this.plugins = new Map();
    }
    install(name, options = {}) {
        const now = new Date().toISOString();
        const existing = this.plugins.get(name);
        const plugin = {
            name,
            version: options.version ?? existing?.version ?? '0.0.0',
            state: existing?.state ?? 'installed',
            installedAt: existing?.installedAt ?? now,
            updatedAt: now,
            metadata: options.metadata ?? existing?.metadata,
        };
        this.plugins.set(name, plugin);
        return plugin;
    }
    enable(name) {
        const plugin = this.requirePlugin(name);
        plugin.state = 'enabled';
        plugin.updatedAt = new Date().toISOString();
        return plugin;
    }
    disable(name) {
        const plugin = this.requirePlugin(name);
        plugin.state = 'disabled';
        plugin.updatedAt = new Date().toISOString();
        return plugin;
    }
    remove(name) {
        return this.plugins.delete(name);
    }
    get(name) {
        return this.plugins.get(name);
    }
    list() {
        return Array.from(this.plugins.values());
    }
    requirePlugin(name) {
        const plugin = this.plugins.get(name);
        if (!plugin) {
            throw new Error(`Plugin "${name}" is not installed`);
        }
        return plugin;
    }
}
exports.PluginManager = PluginManager;
