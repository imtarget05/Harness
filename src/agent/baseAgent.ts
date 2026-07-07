export abstract class BaseAgent {
  abstract name: string;

  async init(): Promise<void> {
    console.log(`${this.name} init`);
  }

  async execute(task: any): Promise<any> {
    console.log(`${this.name} executing task`);
    return task;
  }

  async shutdown(): Promise<void> {
    console.log(`${this.name} shutdown`);
  }
}
