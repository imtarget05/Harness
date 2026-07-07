/**
 * Policy management placeholder.
 * Stores simple JSON policies and evaluates them.
 */
export interface Policy {
  id: string;
  rule: string; // expression language stub
  effect: 'allow' | 'deny';
}

export class PolicyManager {
  private policies: Policy[] = [];

  add(policy: Policy): void {
    this.policies.push(policy);
  }

  evaluate(_context: any): boolean {
    // stub: always allow
    return true;
  }
}