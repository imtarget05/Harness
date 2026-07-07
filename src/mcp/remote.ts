import { McpClient } from '../tool/mcpClient';
import { Tool } from '../tool/interface';

export class RemoteMcp {
  private client: McpClient;

  constructor(baseUrl: string, apiKey: string) {
    this.client = new McpClient(baseUrl, apiKey);
  }

  async listTools(): Promise<Tool[]> {
    return this.client.get('tools');
  }

  async invokeTool(toolName: string, args: any): Promise<any> {
    return this.client.put(`tools/${toolName}/execute`, args);
  }
}
