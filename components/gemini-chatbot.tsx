"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { ChatFab } from "@/components/gemini-chatbot/components/chat-fab"
import { ChatHeader } from "@/components/gemini-chatbot/components/chat-header"
import { ChatInput } from "@/components/gemini-chatbot/components/chat-input"
import { ChatMessages } from "@/components/gemini-chatbot/components/chat-messages"
import { CHATBOT_FLOATING_ANCHOR_CLASSES } from "@/components/gemini-chatbot/data/constants"
import { useChat } from "@/components/gemini-chatbot/hooks/use-chat"
import { cn } from "@/lib/utils"

export function GeminiChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState("")
  const { messages, isLoading, sendMessage } = useChat()
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages, isOpen, isMinimized])

  const handleSendMessage = async () => {
    const text = input.trim()
    if (!text) return
    setInput("")
    await sendMessage(text)
  }

  if (!isOpen) {
    return <ChatFab onOpen={() => setIsOpen(true)} />
  }

  return (
    <Card
      className={cn(
        `fixed ${CHATBOT_FLOATING_ANCHOR_CLASSES} z-50 flex w-[350px] flex-col border-primary/20 shadow-2xl transition-all duration-300`,
        isMinimized ? "h-[60px]" : "h-[500px]",
      )}
    >
      <ChatHeader
        isMinimized={isMinimized}
        onToggleMinimized={() => setIsMinimized(!isMinimized)}
        onClose={() => setIsOpen(false)}
      />

      {!isMinimized && (
        <>
          <ChatMessages scrollAreaRef={scrollAreaRef} messages={messages} isLoading={isLoading} />
          <ChatInput
            input={input}
            isLoading={isLoading}
            onInputChange={setInput}
            onSend={handleSendMessage}
          />
        </>
      )}
    </Card>
  )
}
