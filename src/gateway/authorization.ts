/**
 * Authorization placeholder.
 * Checks if user has required role.
 */
export function authorize(userId: string, requiredRole: string): boolean {
  // In real system, fetch user roles from DB or IAM.
  const mockRoles: Record<string, string[]> = {
    admin: ['admin', 'user'],
    user1: ['user'],
  };
  const roles = mockRoles[userId] ?? [];
  return roles.includes(requiredRole);
}