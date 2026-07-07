/**
 * Agent communication placeholder.
 * Simple in‑process message bus for agents.
 */
type Message = { from: string; to: string; payload: any };

export class MessageBus {
  private listeners = new Map<string, ((msg: Message) => void)>();

  register(agentName: string, handler: (msg: Message) => void): void {
    this.listeners.set(agentName, handler);
  }

  send(msg: Message): void {
    const handler = this.listeners.get(msg.to);
    if (handler) handler(msg);
  }
}