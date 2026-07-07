/**
 * MCP discovery placeholder.
 * Returns a static list of MCP endpoints.
 */
export function discoverMcpEndpoints(): { name: string; url: string }[] {
  return [
    { name: 'remote9router', url: 'https://ricccag.abc-tunnel.us/v1' },
    // add more endpoints as needed
  ];
}