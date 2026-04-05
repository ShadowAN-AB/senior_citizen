import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"

const MODEL_CANDIDATES = [
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-flash-latest",
]
const REQUEST_TIMEOUT_MS = 30000
const MAX_MESSAGE_LENGTH = 2000
const MAX_HISTORY_ITEMS = 12
const MAX_RETRY_ATTEMPTS = 2
const RETRYABLE_ERROR_REGEX = /quota|rate|429|resource exhausted|too many requests|overloaded|temporarily unavailable|503/i

interface ChatMessage {
  role: "user" | "model"
  text: string
}

interface ChatRequestBody {
  message?: unknown
  history?: unknown
}

interface ChatSessionLike {
  sendMessage: (message: string) => Promise<{
    response: { text: () => string }
  }>
}

function errorResponse(status: number, code: string, message: string) {
  return NextResponse.json({ code, message }, { status })
}

function normalizeHistory(history: unknown): ChatMessage[] {
  if (!Array.isArray(history)) return []

  const sanitized = history
    .filter((entry): entry is ChatMessage => {
      return (
        typeof entry === "object" &&
        entry !== null &&
        "role" in entry &&
        "text" in entry &&
        ((entry as ChatMessage).role === "user" || (entry as ChatMessage).role === "model") &&
        typeof (entry as ChatMessage).text === "string"
      )
    })
    .map((entry) => ({
      role: entry.role,
      text: entry.text.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((entry) => entry.text.length > 0)
    .slice(-MAX_HISTORY_ITEMS)

  // Gemini expects history to begin with a user role message.
  while (sanitized.length > 0 && sanitized[0].role !== "user") {
    sanitized.shift()
  }

  return sanitized
}

function mapError(error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown error"

  if (message === "CHAT_TIMEOUT") {
    return {
      status: 504,
      code: "CHAT_TIMEOUT",
      message: "The assistant is taking too long to respond. Please try again.",
    }
  }

  if (/api key|credential|unauthorized|401|403/i.test(message)) {
    return {
      status: 502,
      code: "CHAT_AUTH_ERROR",
      message: "Gemini API key is invalid or not authorized for this project. Please replace GEMINI_API_KEY with a valid Google AI Studio key.",
    }
  }

  if (/quota|rate|429/i.test(message)) {
    return {
      status: 429,
      code: "CHAT_RATE_LIMITED",
      message: "The assistant hit a usage limit (rate/quota). Please wait a minute and try again, or check your Gemini API usage and billing.",
    }
  }

  return {
    status: 502,
    code: "CHAT_UPSTREAM_ERROR",
    message: "The assistant is temporarily unavailable. Please try again shortly.",
  }
}

function isRetryableError(error: unknown) {
  if (!(error instanceof Error)) return false
  if (error.message === "CHAT_TIMEOUT") return false
  return RETRYABLE_ERROR_REGEX.test(error.message)
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function sendMessageWithTimeout(chat: ChatSessionLike, message: string) {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("CHAT_TIMEOUT")), REQUEST_TIMEOUT_MS)
  })

  return (await Promise.race([chat.sendMessage(message), timeoutPromise])) as {
    response: { text: () => string }
  }
}

async function sendMessageWithRetry(chat: ChatSessionLike, message: string) {
  let lastError: unknown

  for (let attempt = 0; attempt <= MAX_RETRY_ATTEMPTS; attempt += 1) {
    try {
      return await sendMessageWithTimeout(chat, message)
    } catch (error) {
      lastError = error

      if (attempt < MAX_RETRY_ATTEMPTS && isRetryableError(error)) {
        const backoffMs = 1000 * (attempt + 1)
        await sleep(backoffMs)
        continue
      }

      throw error
    }
  }

  throw lastError instanceof Error ? lastError : new Error("CHAT_UPSTREAM_ERROR")
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequestBody
    const message = typeof body.message === "string" ? body.message.trim() : ""

    if (!message) {
      return errorResponse(400, "INVALID_MESSAGE", "Please enter a message.")
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return errorResponse(400, "MESSAGE_TOO_LONG", `Message must be ${MAX_MESSAGE_LENGTH} characters or less.`)
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return errorResponse(503, "CHAT_CONFIG_MISSING", "Chat service is not configured.")
    }

    const history = normalizeHistory(body.history)
    const genAI = new GoogleGenerativeAI(apiKey)
    let result:
      | {
          response: { text: () => string }
        }
      | undefined
    let lastModelError: unknown

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName })
        const chat = model.startChat({
          history: history.map((entry) => ({
            role: entry.role,
            parts: [{ text: entry.text }],
          })),
        })

        result = await sendMessageWithRetry(chat, message)
        break
      } catch (error) {
        lastModelError = error

        // If it's not a throttling-like issue, fail fast instead of trying other models.
        if (!isRetryableError(error)) {
          throw error
        }
      }
    }

    if (!result) {
      throw lastModelError instanceof Error ? lastModelError : new Error("CHAT_UPSTREAM_ERROR")
    }

    const reply = result.response.text().trim()

    if (!reply) {
      return errorResponse(502, "EMPTY_RESPONSE", "The assistant returned an empty response.")
    }

    return NextResponse.json({ reply })
  } catch (error) {
    const mapped = mapError(error)
    console.error("Chat API error:", error)
    return errorResponse(mapped.status, mapped.code, mapped.message)
  }
}