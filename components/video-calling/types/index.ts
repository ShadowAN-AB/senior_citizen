import type { ComponentType } from "react"

export interface VideoCallingStepItem {
  text: string
  videoUrl: string
  thumbnailUrl: string
}

export interface VideoCallingGuide {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  steps: VideoCallingStepItem[]
}
