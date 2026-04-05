import { Maximize2, MessageCircle, Minimize2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CardHeader, CardTitle } from "@/components/ui/card"

interface ChatHeaderProps {
  isMinimized: boolean
  onToggleMinimized: () => void
  onClose: () => void
}

export function ChatHeader({ isMinimized, onToggleMinimized, onClose }: ChatHeaderProps) {
  return (
    <CardHeader
      className="flex cursor-pointer flex-row items-center justify-between space-y-0 rounded-t-xl bg-primary p-3 text-primary-foreground"
      onClick={() => !isMinimized && onToggleMinimized()}
    >
      <div className="flex items-center gap-2" onClick={(e) => { e.stopPropagation(); onToggleMinimized() }}>
        <MessageCircle className="h-5 w-5" />
        <CardTitle className="text-base font-medium">Senior Assistant</CardTitle>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={(e) => {
            e.stopPropagation()
            onToggleMinimized()
          }}
        >
          {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-primary-foreground hover:bg-primary-foreground/20"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </CardHeader>
  )
}
