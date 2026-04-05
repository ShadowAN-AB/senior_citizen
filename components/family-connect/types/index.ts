import type { ComponentType } from "react"

export interface FamilyConnectFeature {
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
}

export interface QuickHelpAction {
  label: string
  variant: "primary" | "outline"
  icon: ComponentType<{ className?: string }>
}

export interface SavedFamilyHelper {
  id: string
  helperName: string
  helperPhone: string
  passwordMasked: string
  createdAt: string
}

export interface AuthSessionState {
  authenticated: boolean
  username?: string
}
