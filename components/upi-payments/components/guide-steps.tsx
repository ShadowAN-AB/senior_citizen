import { GuideStepsAccordion } from "@/components/tutorial"
import type { StepItem } from "@/components/upi-payments/types"
import { StepTutorialCard } from "@/components/upi-payments/components/step-item"

interface GuideStepsProps {
  guideTitle: string
  steps: StepItem[]
}

export function GuideSteps({ guideTitle, steps }: GuideStepsProps) {
  return (
    <GuideStepsAccordion
      guideTitle={guideTitle}
      steps={steps}
      renderStep={(step) => <StepTutorialCard step={step} />}
    />
  )
}
