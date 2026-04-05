import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CHATBOT_FLOATING_ANCHOR_CLASSES } from "@/components/gemini-chatbot/data/constants"

interface ChatFabProps {
  onOpen: () => void
}

export function ChatFab({ onOpen }: ChatFabProps) {
  return (
    <Button
      onClick={onOpen}
      className={`fixed ${CHATBOT_FLOATING_ANCHOR_CLASSES} z-50 h-14 w-14 rounded-full bg-primary transition-all duration-300 hover:bg-primary/90 hover:shadow-xl`}
      size="icon"
      aria-label="Open chat assistant"
    >
      <MessageCircle className="h-8 w-8 text-white" />
    </Button>
  )
}
