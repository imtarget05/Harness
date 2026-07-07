"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RelationalDatabase = void 0;
class RelationalDatabase {
    constructor() {
        this.tables = new Map();
    }
    insert(table, row) {
        if (!this.tables.has(table))
            this.tables.set(table, []);
        this.tables.get(table).push(row);
    }
    query(table, predicate) {
        const rows = this.tables.get(table) ?? [];
        return rows.filter(predicate);
    }
}
exports.RelationalDatabase = RelationalDatabase;
