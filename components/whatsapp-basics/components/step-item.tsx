import type { WhatsAppStepItem } from "@/components/whatsapp-basics/types"
import { StepTutorialCard as SharedStepTutorialCard } from "@/components/tutorial/components/step-tutorial-card"

interface WhatsAppStepItemCardProps {
  step: WhatsAppStepItem
}

export function WhatsAppStepItemCard({ step }: WhatsAppStepItemCardProps) {
  return (
    <SharedStepTutorialCard
      step={step}
      containerClassName="group block overflow-hidden rounded-lg border border-green-200 bg-green-50/40 dark:border-green-900 dark:bg-green-950/20"
      buttonClassName="flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white"
    />
  )
}
