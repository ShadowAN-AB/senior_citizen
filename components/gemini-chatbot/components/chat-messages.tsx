import type { RefObject } from "react"
import { Loader2 } from "lucide-react"
import { CardContent } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { Message } from "@/components/gemini-chatbot/types"

interface ChatMessagesProps {
  scrollAreaRef: RefObject<HTMLDivElement | null>
  messages: Message[]
  isLoading: boolean
}

export function ChatMessages({ scrollAreaRef, messages, isLoading }: ChatMessagesProps) {
  return (
    <CardContent className="flex-1 overflow-hidden bg-background p-0">
      <ScrollArea ref={scrollAreaRef} className="h-full p-4">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={cn("flex w-full", msg.role === "user" ? "justify-end" : "justify-start")}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                  msg.role === "user"
                    ? "rounded-br-none bg-primary text-primary-foreground"
                    : "rounded-bl-none bg-muted text-foreground",
                )}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex w-full justify-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-none bg-muted px-4 py-2">
                <span className="text-xs text-muted-foreground">Thinking</span>
                <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </CardContent>
  )
}
