import type { ComponentType } from "react"

export type ScamDangerLevel = "critical" | "high" | "medium"

export interface ScamScenario {
  prompt: string
  revealTitle: string
  revealText: string
  actionSteps: string[]
}

export interface ScamType {
  id: number
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  warning: string
  tips: string[]
  dangerLevel: ScamDangerLevel
  scenario: ScamScenario
}

export interface SafetyChecklistItem {
  id: string
  text: string
  isGood: boolean
}

export interface QuizOption {
  id: string
  label: string
  isCorrect: boolean
}

export interface ScamQuizQuestion {
  id: string
  question: string
  options: QuizOption[]
  explanation: string
}
