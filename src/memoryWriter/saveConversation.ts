import { ConversationHistory } from '../memory/conversationHistory';
import * as fs from 'fs';
import * as path from 'path';

export function persistConversation(history: ConversationHistory, filename = 'conversation.json'): string {
  const data = JSON.stringify(history.getAll(), null, 2);
  const filePath = path.resolve(process.cwd(), filename);
  fs.writeFileSync(filePath, `${data}\n`);
  return filePath;
}