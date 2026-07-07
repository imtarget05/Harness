/**
 * Relational DB placeholder.
 * Simple wrapper around an in‑memory map.
 */
type Row = Record<string, any>;

export class RelationalDatabase {
  private tables = new Map<string, Row[]>();

  insert(table: string, row: Row): void {
    if (!this.tables.has(table)) this.tables.set(table, []);
    this.tables.get(table)!.push(row);
  }

  query(table: string, predicate: (row: Row) => boolean): Row[] {
    const rows = this.tables.get(table) ?? [];
    return rows.filter(predicate);
  }
}