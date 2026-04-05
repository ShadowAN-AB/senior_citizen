import type { ComponentType } from "react"

export interface StepItem {
  text: string
  videoUrl: string
  thumbnailUrl: string
}

export interface UpiAppLink {
  name: string
  symbol: string
  websiteUrl: string
  installUrl: string
}

export interface UpiGuide {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  steps: StepItem[]
  apps?: UpiAppLink[]
}
