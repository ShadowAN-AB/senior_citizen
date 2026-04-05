import { useCallback, useState } from "react"
import { INITIAL_ASSISTANT_MESSAGES } from "@/components/gemini-chatbot/data/constants"
import { sendChatMessage } from "@/components/gemini-chatbot/api/chat-client"
import type { Message } from "@/components/gemini-chatbot/types"

export function useChat() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_ASSISTANT_MESSAGES)
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = useCallback(async (rawInput: string) => {
    const userMessage = rawInput.trim()
    if (!userMessage || isLoading) return

    setIsLoading(true)
    const currentMessages = messages
    const result = await sendChatMessage(currentMessages, userMessage)
    setMessages(result.nextMessages)
    setIsLoading(false)
  }, [isLoading, messages])

  return {
    messages,
    isLoading,
    sendMessage,
  }
}
