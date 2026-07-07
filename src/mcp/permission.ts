/**
 * MCP permission placeholder.
 * Checks if a user can access a given MCP endpoint.
 */
export function canAccessMcp(userId: string, mcpName: string): boolean {
  const accessMatrix: Record<string, string[]> = {
    admin: ['remote9router'],
    user1: [],
  };
  const allowed = accessMatrix[userId] ?? [];
  return allowed.includes(mcpName);
}