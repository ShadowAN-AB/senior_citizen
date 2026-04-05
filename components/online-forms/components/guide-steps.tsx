import { GuideStepsAccordion } from "@/components/tutorial"
import type { OnlineFormsStepItem } from "@/components/online-forms/types"
import { OnlineFormsStepItemCard } from "@/components/online-forms/components/step-item"

interface OnlineFormsGuideStepsProps {
  guideTitle: string
  steps: OnlineFormsStepItem[]
}

export function OnlineFormsGuideSteps({ guideTitle, steps }: OnlineFormsGuideStepsProps) {
  return (
    <GuideStepsAccordion
      guideTitle={guideTitle}
      steps={steps}
      renderStep={(step) => <OnlineFormsStepItemCard step={step} />}
    />
  )
}
