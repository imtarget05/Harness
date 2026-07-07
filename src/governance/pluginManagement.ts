export type PluginState = 'installed' | 'enabled' | 'disabled';

export interface ManagedPlugin {
  name: string;
  version: string;
  state: PluginState;
  installedAt: string;
  updatedAt: string;
  metadata?: Record<string, unknown>;
}

export interface PluginInstallOptions {
  version?: string;
  metadata?: Record<string, unknown>;
}

export class PluginManager {
  private plugins = new Map<string, ManagedPlugin>();

  install(name: string, options: PluginInstallOptions = {}): ManagedPlugin {
    const now = new Date().toISOString();
    const existing = this.plugins.get(name);
    const plugin: ManagedPlugin = {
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

  enable(name: string): ManagedPlugin {
    const plugin = this.requirePlugin(name);
    plugin.state = 'enabled';
    plugin.updatedAt = new Date().toISOString();
    return plugin;
  }

  disable(name: string): ManagedPlugin {
    const plugin = this.requirePlugin(name);
    plugin.state = 'disabled';
    plugin.updatedAt = new Date().toISOString();
    return plugin;
  }

  remove(name: string): boolean {
    return this.plugins.delete(name);
  }

  get(name: string): ManagedPlugin | undefined {
    return this.plugins.get(name);
  }

  list(): ManagedPlugin[] {
    return Array.from(this.plugins.values());
  }

  private requirePlugin(name: string): ManagedPlugin {
    const plugin = this.plugins.get(name);
    if (!plugin) {
      throw new Error(`Plugin "${name}" is not installed`);
    }

    return plugin;
  }
}