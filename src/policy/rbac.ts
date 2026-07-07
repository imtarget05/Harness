/**
 * RBAC placeholder.
 * Simple role check against hard‑coded role maps.
 */
type RoleMap = Record<string, string[]>;

const roleMap: RoleMap = {
  admin: ['admin', 'user'],
  user1: ['user'],
};

export function hasRole(userId: string, role: string): boolean {
  const roles = roleMap[userId] ?? [];
  return roles.includes(role);
}