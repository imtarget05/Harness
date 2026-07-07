export async function executeWithTimeout<T>(fn: () => Promise<T>, timeoutMs = 5000): Promise<T> {
  if (timeoutMs <= 0) {
    throw new Error('timeoutMs must be greater than zero');
  }

  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Operation timed out')), timeoutMs);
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