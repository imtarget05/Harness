import * as fs from 'fs';
import * as path from 'path';
import { Plugin, PluginManifest } from '../../types';

export class CapabilityRegistry {
  private plugins: Plugin[] = [];

  constructor() {
    this.discoverPlugins();
  }

  private discoverPlugins() {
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
          const manifest: PluginManifest = JSON.parse(raw);
          this.plugins.push({
            manifest,
            path: path.join(pluginsRoot, folder),
          });
        } catch (e) {
          console.error(`Failed to load manifest for plugin ${folder}:`, e);
        }
      }
    }
  }

  public listAvailable(): Plugin[] {
    return this.plugins;
  }

  public register(plugin: Plugin): void {
    this.plugins.push(plugin);
  }
}