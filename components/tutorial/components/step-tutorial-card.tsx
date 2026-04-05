import { Play } from "lucide-react"

export interface TutorialStep {
  text: string
  videoUrl: string
  thumbnailUrl: string
}

interface StepTutorialCardProps {
  step: TutorialStep
  containerClassName?: string
  buttonClassName?: string
}

export function StepTutorialCard({
  step,
  containerClassName = "group block overflow-hidden rounded-lg border border-border bg-background",
  buttonClassName = "flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground",
}: StepTutorialCardProps) {
  return (
    <a href={step.videoUrl} target="_blank" rel="noopener noreferrer" className={containerClassName}>
      <div className="relative">
        <img src={step.thumbnailUrl} alt={`Tutorial for ${step.text}`} className="h-24 w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 transition-colors group-hover:bg-foreground/30">
          <div className={buttonClassName}>
            <Play className="h-3 w-3" />
            Watch Tutorial
          </div>
        </div>
      </div>
    </a>
  )
}
