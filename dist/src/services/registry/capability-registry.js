"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CapabilityRegistry = void 0;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
class CapabilityRegistry {
    constructor() {
        this.plugins = [];
        this.discoverPlugins();
    }
    discoverPlugins() {
        const pluginsRoot = path.resolve(process.cwd(), 'plugins');
        if (!fs.existsSync(pluginsRoot)) {
            console.warn('Plugins directory not found, skipping discovery.');
            return;
        }
        const pluginFolders = fs.readdirSync(pluginsRoot);
        for (const folder of pluginFolders) {
            const manifestPath = path.join(pluginsRoot, folder, 'manifest.json');
            if (fs.existsSync(manifestPath)) {
                try {
                    const raw = fs.readFileSync(manifestPath, 'utf-8');
                    const manifest = JSON.parse(raw);
                    this.plugins.push({
                        manifest,
                        path: path.join(pluginsRoot, folder),
                    });
                }
                catch (e) {
                    console.error(`Failed to load manifest for plugin ${folder}:`, e);
                }
            }
        }
    }
    listAvailable() {
        return this.plugins;
    }
    register(plugin) {
        this.plugins.push(plugin);
    }
}
exports.CapabilityRegistry = CapabilityRegistry;
