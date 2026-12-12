import type { ChatMessage } from './apiTypes';

export const CHAT_MAX_MESSAGES = 80;
export const CHAT_MAX_CHARS = 32_000;

// 优先保留本次问题，其次是当前原文，再按完整问答回填最近的对话。
export function buildChatMessages(
  history: ChatMessage[],
  question: string,
  context?: string,
): ChatMessage[] {
  if (question.length > CHAT_MAX_CHARS) throw new RangeError('Chat message too long');
  const messages: ChatMessage[] = [{ role: 'user', content: question }];
  let remaining = CHAT_MAX_CHARS - question.length;
  if (context && context.length <= remaining) {
    messages.unshift({ role: 'user', content: context });
    remaining -= context.length;
  }

  for (let i = history.length - 1; i > 0 && messages.length + 2 <= CHAT_MAX_MESSAGES; i--) {
    const answer = history[i];
    const prompt = history[i - 1];
    if (answer.role !== 'assistant' || prompt.role !== 'user' || !answer.content.trim()) continue;
    const length = prompt.content.length + answer.content.length;
    if (length > remaining) break;
    messages.unshift(prompt, answer);
    remaining -= length;
    i--;
  }
  return messages;
}
