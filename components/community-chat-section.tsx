"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, Users } from "lucide-react"
import { LoginCta } from "@/components/family-connect/components/login-cta"

type AuthSessionState = {
  authenticated: boolean
  username?: string
}

type ChatMessage = {
  id: string
  text: string
  createdAt: string
  user: {
    id: string
    username: string
  }
  pending?: boolean
}

type ChatResponse = {
  messages?: ChatMessage[]
  error?: string
}

const POLL_INTERVAL_MS = 3000
const MAX_MESSAGE_LENGTH = 500

function formatTime(timestamp: string) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
  }).format(new Date(timestamp))
}

function mergeMessages(existing: ChatMessage[], incoming: ChatMessage[]) {
  const map = new Map<string, ChatMessage>()

  for (const message of existing) {
    map.set(message.id, message)
  }

  for (const message of incoming) {
    map.set(message.id, message)
  }

  return Array.from(map.values()).sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  )
}

export function CommunityChatSection() {
  const router = useRouter()
  const [session, setSession] = useState<AuthSessionState>({ authenticated: false })
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoadingSession, setIsLoadingSession] = useState(true)
  const [isLoadingMessages, setIsLoadingMessages] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [input, setInput] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const lastMessageTimestampRef = useRef<string | null>(null)
  const listContainerRef = useRef<HTMLDivElement | null>(null)

  const characterCount = useMemo(() => input.trim().length, [input])

  useEffect(() => {
    const loadSession = async () => {
      setIsLoadingSession(true)
      try {
        const response = await fetch("/api/auth/session")
        const payload = (await response.json()) as AuthSessionState
        setSession(payload)
      } catch (error) {
        console.error("Failed to load session", error)
        setSession({ authenticated: false })
      } finally {
        setIsLoadingSession(false)
      }
    }

    void loadSession()
  }, [])

  const fetchMessages = async (options?: { since?: string }) => {
    const params = new URLSearchParams()
    if (options?.since) {
      params.set("since", options.since)
    }

    const endpoint = params.toString()
      ? `/api/community-chat/messages?${params.toString()}`
      : "/api/community-chat/messages"

    const response = await fetch(endpoint)
    const payload = (await response.json()) as ChatResponse

    if (!response.ok) {
      throw new Error(payload.error ?? "Failed to load messages")
    }

    const incoming = payload.messages ?? []

    if (incoming.length > 0) {
      const latest = incoming[incoming.length - 1]
      lastMessageTimestampRef.current = latest.createdAt
    }

    setMessages((previous) => mergeMessages(previous, incoming))
  }

  useEffect(() => {
    const loadInitialMessages = async () => {
      if (!session.authenticated) {
        setMessages([])
        setErrorMessage("")
        lastMessageTimestampRef.current = null
        return
      }

      setIsLoadingMessages(true)
      setErrorMessage("")
      try {
        await fetchMessages()
      } catch (error) {
        console.error("Failed to load initial messages", error)
        setErrorMessage("Unable to load community messages right now.")
      } finally {
        setIsLoadingMessages(false)
      }
    }

    void loadInitialMessages()
  }, [session.authenticated])

  useEffect(() => {
    if (!session.authenticated) {
      return
    }

    const interval = window.setInterval(() => {
      void fetchMessages({ since: lastMessageTimestampRef.current ?? undefined }).catch((error) => {
        console.error("Polling failed", error)
      })
    }, POLL_INTERVAL_MS)

    return () => {
      window.clearInterval(interval)
    }
  }, [session.authenticated])

  useEffect(() => {
    if (!listContainerRef.current) {
      return
    }

    listContainerRef.current.scrollTop = listContainerRef.current.scrollHeight
  }, [messages])

  const handleSend = async () => {
    const messageText = input.trim()
    if (!messageText || isSending) {
      return
    }

    if (messageText.length > MAX_MESSAGE_LENGTH) {
      setErrorMessage(`Message is too long. Maximum ${MAX_MESSAGE_LENGTH} characters.`)
      return
    }

    const optimisticId = `temp-${Date.now()}`
    const optimisticMessage: ChatMessage = {
      id: optimisticId,
      text: messageText,
      createdAt: new Date().toISOString(),
      user: {
        id: "self",
        username: session.username ?? "You",
      },
      pending: true,
    }

    setErrorMessage("")
    setInput("")
    setMessages((previous) => mergeMessages(previous, [optimisticMessage]))
    setIsSending(true)

    try {
      const response = await fetch("/api/community-chat/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: messageText }),
      })

      const payload = (await response.json()) as { message?: ChatMessage; error?: string }

      if (!response.ok || !payload.message) {
        throw new Error(payload.error ?? "Unable to send message")
      }

      lastMessageTimestampRef.current = payload.message.createdAt
      setMessages((previous) => {
        const withoutOptimistic = previous.filter((message) => message.id !== optimisticId)
        return mergeMessages(withoutOptimistic, [payload.message as ChatMessage])
      })
    } catch (error) {
      console.error("Failed to send message", error)
      setMessages((previous) => previous.filter((message) => message.id !== optimisticId))
      setErrorMessage(error instanceof Error ? error.message : "Unable to send your message.")
      setInput(messageText)
    } finally {
      setIsSending(false)
    }
  }

  if (isLoadingSession) {
    return (
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-border bg-card">
            <CardHeader>
              <CardTitle className="text-2xl">Loading Community Chat</CardTitle>
              <CardDescription>Please wait while we check your session.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    )
  }

  if (!session.authenticated) {
    return (
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <Card className="mx-auto max-w-2xl border-2 border-border bg-card">
            <CardHeader>
              <div className="mb-2 flex items-center gap-2">
                <Badge variant="outline" className="gap-2 border-primary bg-card text-primary">
                  <Users className="h-4 w-4" />
                  Members Only
                </Badge>
              </div>
              <CardTitle className="text-2xl lg:text-3xl">Community Group Chat</CardTitle>
              <CardDescription className="text-base lg:text-lg">
                Login to join the community conversation with other DigiSaathi members.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LoginCta onClick={() => router.push("/auth/login?returnTo=/community-chat")} />
            </CardContent>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-secondary py-12 lg:py-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <Badge variant="outline" className="mb-4 gap-2 border-primary bg-card px-4 py-2 text-base font-semibold text-primary">
            <MessageSquare className="h-5 w-5" />
            Community Group Chat
          </Badge>
          <h1 className="mb-2 text-3xl font-bold text-foreground lg:text-4xl">Talk With The Community</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Share questions, tips, and experiences with all logged-in DigiSaathi members.
          </p>
        </div>

        <Card className="mx-auto w-full max-w-4xl border-2 border-border bg-card">
          <CardHeader className="border-b border-border">
            <div className="flex items-center justify-between gap-3">
              <div>
                <CardTitle className="text-xl">Global Community Room</CardTitle>
                <CardDescription>Signed in as {session.username}</CardDescription>
              </div>
              <Badge className="bg-success text-success-foreground">Live (Polling)</Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-4 p-4 lg:p-6">
            {errorMessage && (
              <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errorMessage}
              </div>
            )}

            <div ref={listContainerRef} className="h-[420px] overflow-y-auto rounded-lg border border-border bg-background p-3">
              {isLoadingMessages ? (
                <p className="text-sm text-muted-foreground">Loading messages...</p>
              ) : messages.length === 0 ? (
                <p className="text-sm text-muted-foreground">No messages yet. Start the conversation.</p>
              ) : (
                <div className="space-y-3">
                  {messages.map((message) => {
                    const isOwn = message.user.username === session.username
                    return (
                      <div key={message.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                        <div
                          className={`max-w-[85%] rounded-lg px-3 py-2 ${
                            isOwn ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          <p className="mb-1 text-xs font-semibold opacity-90">{message.user.username}</p>
                          <p className="whitespace-pre-wrap break-words text-sm lg:text-base">{message.text}</p>
                          <p className="mt-1 text-[11px] opacity-80">
                            {formatTime(message.createdAt)} {message.pending ? "• Sending..." : ""}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your message..."
                maxLength={MAX_MESSAGE_LENGTH}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    void handleSend()
                  }
                }}
              />
              <Button onClick={() => void handleSend()} disabled={isSending || input.trim().length === 0} className="gap-2">
                <Send className="h-4 w-4" />
                Send
              </Button>
            </div>

            <p className="text-right text-xs text-muted-foreground">
              {characterCount}/{MAX_MESSAGE_LENGTH}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
