import type { ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { TutorialStep } from "@/components/tutorial/components/step-tutorial-card"

interface GuideStepsAccordionProps {
  guideTitle: string
  steps: TutorialStep[]
  triggerClassName?: string
  renderStep: (step: TutorialStep) => ReactNode
}

export function GuideStepsAccordion({
  guideTitle,
  steps,
  triggerClassName = "text-left text-sm font-semibold text-foreground",
  renderStep,
}: GuideStepsAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {steps.map((step, index) => (
        <AccordionItem key={`${guideTitle}-${index}`} value={`${guideTitle}-${index}`}>
          <AccordionTrigger className={triggerClassName}>
            Step {index + 1}: {step.text}
          </AccordionTrigger>
          <AccordionContent>{renderStep(step)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
