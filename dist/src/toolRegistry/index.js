"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomTool = exports.VectorDbTool = exports.RestApiTool = exports.SqlTool = exports.TerminalTool = exports.GitTool = exports.BrowserTool = exports.FileSystemTool = void 0;
class FileSystemTool {
    constructor() {
        this.name = 'fileSystem';
    }
    async execute({ path }) {
        return `FileSystem read at ${path} (stub)`;
    }
}
exports.FileSystemTool = FileSystemTool;
class BrowserTool {
    constructor() {
        this.name = 'browser';
    }
    async execute({ url }) {
        return `Browser fetched ${url} (stub)`;
    }
}
exports.BrowserTool = BrowserTool;
class GitTool {
    constructor() {
        this.name = 'git';
    }
    async execute({ repo }) {
        return `Git cloned ${repo} (stub)`;
    }
}
exports.GitTool = GitTool;
class TerminalTool {
    constructor() {
        this.name = 'terminal';
    }
    async execute({ cmd }) {
        return `Executed ${cmd} (stub)`;
    }
}
exports.TerminalTool = TerminalTool;
class SqlTool {
    constructor() {
        this.name = 'sql';
    }
    async execute({ query }) {
        return `SQL result for ${query} (stub)`;
    }
}
exports.SqlTool = SqlTool;
class RestApiTool {
    constructor() {
        this.name = 'restApi';
    }
    async execute({ endpoint }) {
        return `Called REST API ${endpoint} (stub)`;
    }
}
exports.RestApiTool = RestApiTool;
class VectorDbTool {
    constructor() {
        this.name = 'vectorDb';
    }
    async execute({ query }) {
        return `Vector DB search for ${query} (stub)`;
    }
}
exports.VectorDbTool = VectorDbTool;
class CustomTool {
    constructor() {
        this.name = 'custom';
    }
    async execute(args) {
        return { result: 'custom execution result (stub)' };
    }
}
exports.CustomTool = CustomTool;
