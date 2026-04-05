import type { ComponentType } from "react"

export interface WhatsAppStepItem {
  text: string
  videoUrl: string
  thumbnailUrl: string
}

export interface WhatsAppGuide {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  steps: WhatsAppStepItem[]
}
