import type { StepItem as StepItemModel } from "@/components/upi-payments/types"
import { StepTutorialCard as SharedStepTutorialCard } from "@/components/tutorial/components/step-tutorial-card"

interface StepItemProps {
  step: StepItemModel
}

export function StepTutorialCard({ step }: StepItemProps) {
  return <SharedStepTutorialCard step={step} />
}
