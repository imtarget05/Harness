/**
 * Approval workflow placeholder.
 * Simulates async human approval by always approving after 100 ms.
 */
export async function requestApproval(userId: string, action: string): Promise<boolean> {
  console.log(`Requesting approval from ${userId} for ${action}`);
  return new Promise((resolve) => setTimeout(() => resolve(true), 100));
}