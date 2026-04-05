import type { ComponentType } from "react"

export interface OnlineFormsStepItem {
  text: string
  videoUrl: string
  thumbnailUrl: string
}

export interface OnlineFormsGuide {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  steps: OnlineFormsStepItem[]
}
