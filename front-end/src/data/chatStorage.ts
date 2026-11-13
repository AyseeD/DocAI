
import type { ChatMessage } from '../types/chat'

const STORAGE_KEY = 'docai-chat-history-v1'

export type ChatHistory = Record<string, ChatMessage[]>


export function loadChatHistory(): ChatHistory {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as ChatHistory
      }
    }

    // Önceki sürümde kaydedilmiş sohbetleri koru.
    const legacy = localStorage.getItem('docai-mock-state-v1')

    if (legacy) {
      const parsed: unknown = JSON.parse(legacy)

      if (parsed && typeof parsed === 'object' && 'messagesByDocument' in parsed) {
        const messages = parsed.messagesByDocument

        if (messages && typeof messages === 'object' && !Array.isArray(messages)) {
          return messages as ChatHistory
        }
      }
    }

    return {}
  } catch {
    return {}
  }
}


export function saveChatHistory(messages: ChatHistory): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  } catch (error) {
    console.error('Failed to save chat history:', error)
  }
}
