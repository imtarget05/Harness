/**
 * Cost management placeholder.
 * Tracks per‑user compute cost.
 */
interface CostRecord {
  userId: string;
  amount: number;
}

export class CostManager {
  private records: CostRecord[] = [];

  charge(userId: string, amount: number): void {
    this.records.push({ userId, amount });
  }

  totalForUser(userId: string): number {
    return this.records.filter((r) => r.userId === userId).reduce((sum, r) => sum + r.amount, 0);
  }
}