import type { Message } from "@/components/gemini-chatbot/types"

export const CHAT_API_ENDPOINT = "/api/chat"
export const REQUEST_TIMEOUT_MS = 30000
export const CHATBOT_FLOATING_ANCHOR_CLASSES = "right-6 bottom-32 sm:right-40 sm:bottom-6"
export const INITIAL_ASSISTANT_MESSAGES: Message[] = [
  { role: "model", text: "Hello! I'm your senior assistant. How can I help you today?" },
]

export const TIMEOUT_ERROR_MESSAGE = "This is taking longer than expected. Please try again."
export const NETWORK_ERROR_MESSAGE = "I am unable to respond right now. Please check your connection and try again."
export const FALLBACK_ERROR_MESSAGE =
  "I am having trouble responding right now. Please try again in a moment."
export const EMPTY_RESPONSE_MESSAGE =
  "I could not generate a response right now. Please try again."
