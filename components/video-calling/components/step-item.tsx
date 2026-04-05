import type { VideoCallingStepItem } from "@/components/video-calling/types"
import { StepTutorialCard as SharedStepTutorialCard } from "@/components/tutorial/components/step-tutorial-card"

interface VideoCallingStepItemCardProps {
  step: VideoCallingStepItem
}

export function VideoCallingStepItemCard({ step }: VideoCallingStepItemCardProps) {
  return <SharedStepTutorialCard step={step} />
}
