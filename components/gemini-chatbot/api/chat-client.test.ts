import { sendChatMessage } from "@/components/gemini-chatbot/api/chat-client"
import type { Message } from "@/components/gemini-chatbot/types"

describe("sendChatMessage", () => {
  const initialMessages: Message[] = [
    { role: "model", text: "Hello" },
  ]

  afterEach(() => {
    delete (globalThis as { fetch?: typeof fetch }).fetch
  })

  it("appends model reply on successful response", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ reply: "Sure, I can help." }),
    } as Response)
    ;(globalThis as { fetch: typeof fetch }).fetch = fetchMock as unknown as typeof fetch

    const result = await sendChatMessage(initialMessages, "Help me")

    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(result.error).toBeUndefined()
    expect(result.nextMessages).toEqual([
      { role: "model", text: "Hello" },
      { role: "user", text: "Help me" },
      { role: "model", text: "Sure, I can help." },
    ])
  })

  it("returns fallback model message on non-ok response", async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ message: "Service busy" }),
    } as Response)
    ;(globalThis as { fetch: typeof fetch }).fetch = fetchMock as unknown as typeof fetch

    const result = await sendChatMessage(initialMessages, "Help me")

    expect(result.nextMessages[result.nextMessages.length - 1]).toEqual({
      role: "model",
      text: "Service busy",
    })
  })
})
