import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface ChatInputProps {
  input: string
  isLoading: boolean
  onInputChange: (value: string) => void
  onSend: () => void
}

export function ChatInput({ input, isLoading, onInputChange, onSend }: ChatInputProps) {
  return (
    <CardFooter className="border-t bg-background p-3">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSend()
        }}
        className="flex w-full gap-2"
      >
        <Input
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              onSend()
            }
          }}
          disabled={isLoading}
          className="flex-1 focus-visible:ring-primary"
        />
        <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="shrink-0">
          <Send className="h-4 w-4" />
          <span className="sr-only">Send</span>
        </Button>
      </form>
    </CardFooter>
  )
}
