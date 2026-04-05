import { GuideStepsAccordion } from "@/components/tutorial"
import type { WhatsAppStepItem } from "@/components/whatsapp-basics/types"
import { WhatsAppStepItemCard } from "@/components/whatsapp-basics/components/step-item"

interface WhatsAppGuideStepsProps {
  guideTitle: string
  steps: WhatsAppStepItem[]
}

export function WhatsAppGuideSteps({ guideTitle, steps }: WhatsAppGuideStepsProps) {
  return (
    <GuideStepsAccordion
      guideTitle={guideTitle}
      steps={steps}
      triggerClassName="text-left text-sm font-semibold text-foreground hover:text-green-700"
      renderStep={(step) => <WhatsAppStepItemCard step={step} />}
    />
  )
}
