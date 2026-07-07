export function formatResponse(text: string, format: 'markdown' | 'html' = 'markdown'): string {
  if (format === 'html') {
    return `<pre>${text}</pre>`;
  }
  return text;
}
