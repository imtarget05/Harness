export interface TaskNode {
  id: string;
  description: string;
  dependsOn?: string[];
}

export class DependencyGraph {
  private nodes: Map<string, TaskNode> = new Map();

  addNode(node: TaskNode): void {
    if (!node.id || !node.description) {
      throw new Error('Task node requires id and description');
    }
    this.nodes.set(node.id, node);
  }

  getExecutionOrder(): string[] {
    const visited = new Set<string>();
    const visiting = new Set<string>();
    const order: string[] = [];

    const visit = (nodeId: string): void => {
      if (visited.has(nodeId)) {
        return;
      }
      if (visiting.has(nodeId)) {
        throw new Error(`Circular dependency detected at ${nodeId}`);
      }

      const node = this.nodes.get(nodeId);
      if (!node) {
        throw new Error(`Unknown node ${nodeId}`);
      }

      visiting.add(nodeId);
      for (const dependency of node.dependsOn ?? []) {
        visit(dependency);
      }
      visiting.delete(nodeId);
      visited.add(nodeId);
      order.push(nodeId);
    };

    for (const nodeId of this.nodes.keys()) {
      visit(nodeId);
    }

    return order;
  }
}