/**
 * Sandbox placeholder.
 * Executes a tool function with timeout and restricted globals.
 */
export async function runInSandbox<T>(fn: () => Promise<T>, timeoutMs = 5000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Sandbox timeout')), timeoutMs);
    fn()
      .then((result) => {
        clearTimeout(timer);
        resolve(result);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}