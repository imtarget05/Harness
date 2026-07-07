"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pluginManagement_1 = require("../src/governance/pluginManagement");
describe('PluginManager', () => {
    it('tracks install and state transitions', () => {
        const manager = new pluginManagement_1.PluginManager();
        const installed = manager.install('demo', { version: '1.2.3', metadata: { source: 'test' } });
        expect(installed.state).toBe('installed');
        expect(installed.version).toBe('1.2.3');
        const enabled = manager.enable('demo');
        expect(enabled.state).toBe('enabled');
        const disabled = manager.disable('demo');
        expect(disabled.state).toBe('disabled');
        expect(manager.list()).toHaveLength(1);
        expect(manager.remove('demo')).toBe(true);
        expect(manager.list()).toHaveLength(0);
    });
});
