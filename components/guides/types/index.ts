import type { ComponentType } from "react"

export interface LearningGuide {
  id: number
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  steps: number
  difficulty: string
  duration: string
  color: string
  topics: string[]
  href: string
}
