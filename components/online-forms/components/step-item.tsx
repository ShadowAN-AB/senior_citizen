import type { OnlineFormsStepItem } from "@/components/online-forms/types"
import { StepTutorialCard as SharedStepTutorialCard } from "@/components/tutorial/components/step-tutorial-card"

interface OnlineFormsStepItemCardProps {
  step: OnlineFormsStepItem
}

export function OnlineFormsStepItemCard({ step }: OnlineFormsStepItemCardProps) {
  return <SharedStepTutorialCard step={step} />
}
