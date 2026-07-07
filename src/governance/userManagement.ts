/**
 * User management placeholder.
 * In‑memory user store with basic CRUD.
 */
export interface User {
  id: string;
  name: string;
  roles: string[];
}

export class UserManager {
  private users = new Map<string, User>();

  create(user: User): void {
    this.users.set(user.id, user);
  }

  get(id: string): User | undefined {
    return this.users.get(id);
  }

  update(id: string, data: Partial<User>): void {
    const user = this.users.get(id);
    if (user) this.users.set(id, { ...user, ...data });
  }

  delete(id: string): void {
    this.users.delete(id);
  }
}