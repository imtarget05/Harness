/**
 * Conversation history placeholder.
 * Keeps an array of messages for the current session.
 */
export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export class ConversationHistory {
  private history: Message[] = [];

  add(message: Message): void {
    this.history.push(message);
  }

  getAll(): Message[] {
    return [...this.history];
  }
}