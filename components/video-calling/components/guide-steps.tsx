import { GuideStepsAccordion } from "@/components/tutorial"
import type { VideoCallingStepItem } from "@/components/video-calling/types"
import { VideoCallingStepItemCard } from "@/components/video-calling/components/step-item"

interface VideoCallingGuideStepsProps {
  guideTitle: string
  steps: VideoCallingStepItem[]
}

export function VideoCallingGuideSteps({ guideTitle, steps }: VideoCallingGuideStepsProps) {
  return (
    <GuideStepsAccordion
      guideTitle={guideTitle}
      steps={steps}
      renderStep={(step) => <VideoCallingStepItemCard step={step} />}
    />
  )
}
