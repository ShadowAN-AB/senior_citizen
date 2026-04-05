import {
  CHAT_API_ENDPOINT,
  EMPTY_RESPONSE_MESSAGE,
  FALLBACK_ERROR_MESSAGE,
  NETWORK_ERROR_MESSAGE,
  REQUEST_TIMEOUT_MS,
  TIMEOUT_ERROR_MESSAGE,
} from "@/components/gemini-chatbot/data/constants"
import type { ChatApiError, ChatApiSuccess, Message, SendMessageResult } from "@/components/gemini-chatbot/types"

function buildHistory(messages: Message[]) {
  return messages
    .filter((msg, index) => !(index === 0 && msg.role === "model"))
    .map((msg) => ({
      role: msg.role,
      text: msg.text,
    }))
}

export async function sendChatMessage(messages: Message[], userMessage: string): Promise<SendMessageResult> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  try {
    const history = buildHistory(messages)
    const controller = new AbortController()
    timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    const response = await fetch(CHAT_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
        history,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      const errorData = (await response.json().catch(() => ({}))) as ChatApiError
      return {
        nextMessages: [...messages, { role: "user", text: userMessage }, { role: "model", text: errorData.message || FALLBACK_ERROR_MESSAGE }],
        error: errorData.code,
      }
    }

    const data = (await response.json()) as ChatApiSuccess
    const reply = data.reply?.trim()

    if (!reply) {
      return {
        nextMessages: [...messages, { role: "user", text: userMessage }, { role: "model", text: EMPTY_RESPONSE_MESSAGE }],
        error: "EMPTY_RESPONSE",
      }
    }

    return {
      nextMessages: [...messages, { role: "user", text: userMessage }, { role: "model", text: reply }],
    }
  } catch (error) {
    const message =
      error instanceof DOMException && error.name === "AbortError"
        ? TIMEOUT_ERROR_MESSAGE
        : NETWORK_ERROR_MESSAGE

    return {
      nextMessages: [...messages, { role: "user", text: userMessage }, { role: "model", text: message }],
      error: "REQUEST_FAILED",
    }
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  }
}
