import { Tool } from '../tool/interface';

export class FileSystemTool implements Tool {
  name = 'fileSystem';
  async execute({ path }: { path: string }): Promise<string> {
    return `FileSystem read at ${path} (stub)`;
  }
}

export class BrowserTool implements Tool {
  name = 'browser';
  async execute({ url }: { url: string }): Promise<string> {
    return `Browser fetched ${url} (stub)`;
  }
}

export class GitTool implements Tool {
  name = 'git';
  async execute({ repo }: { repo: string }): Promise<string> {
    return `Git cloned ${repo} (stub)`;
  }
}

export class TerminalTool implements Tool {
  name = 'terminal';
  async execute({ cmd }: { cmd: string }): Promise<string> {
    return `Executed ${cmd} (stub)`;
  }
}

export class SqlTool implements Tool {
  name = 'sql';
  async execute({ query }: { query: string }): Promise<string> {
    return `SQL result for ${query} (stub)`;
  }
}

export class RestApiTool implements Tool {
  name = 'restApi';
  async execute({ endpoint }: { endpoint: string }): Promise<string> {
    return `Called REST API ${endpoint} (stub)`;
  }
}

export class VectorDbTool implements Tool {
  name = 'vectorDb';
  async execute({ query }: { query: string }): Promise<string> {
    return `Vector DB search for ${query} (stub)`;
  }
}

export class CustomTool implements Tool {
  name = 'custom';
  async execute(args: any): Promise<any> {
    return { result: 'custom execution result (stub)' };
  }
}
