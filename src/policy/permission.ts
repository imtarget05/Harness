/**
 * Permission placeholder.
 * Checks if a user is allowed to invoke a specific tool.
 */
export function checkPermission(userId: string, toolName: string): boolean {
  // Mock permission table
  const allowed: Record<string, string[]> = {
    admin: ['*'],
    user1: ['fileSystem', 'git'],
  };
  const perms = allowed[userId] ?? [];
  return perms.includes('*') || perms.includes(toolName);
}