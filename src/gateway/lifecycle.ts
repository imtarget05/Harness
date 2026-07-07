/**
 * Request lifecycle hooks placeholder.
 * Allows registration of pre‑ and post‑processing functions.
 */
type Hook = (context: any) => Promise<void>;

const preHooks: Hook[] = [];
const postHooks: Hook[] = [];

export function registerPreHook(hook: Hook): void {
  preHooks.push(hook);
}

export function registerPostHook(hook: Hook): void {
  postHooks.push(hook);
}

export async function runPreHooks(context: any): Promise<void> {
  for (const hook of preHooks) {
    await hook(context);
  }
}

export async function runPostHooks(context: any): Promise<void> {
  for (const hook of postHooks) {
    await hook(context);
  }
}