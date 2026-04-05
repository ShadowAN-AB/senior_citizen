import type { FamilyConnectFeature, QuickHelpAction } from "@/components/family-connect/types"
import { Bell, MessageCircle, Phone, Shield, Video } from "lucide-react"

export const FAMILY_CONNECT_FEATURES: FamilyConnectFeature[] = [
  {
    icon: Video,
    title: "Video Call Support",
    description: "Family members can see your screen and guide you step-by-step during video calls.",
  },
  {
    icon: Bell,
    title: "Activity Alerts",
    description: "Get notified about unusual activity or potential scam attempts on your account.",
  },
  {
    icon: MessageCircle,
    title: "Help Messages",
    description: "Send a quick message to your family when you need help with something digital.",
  },
  {
    icon: Shield,
    title: "Trusted Helpers",
    description: "Add family members you trust to help you with important digital tasks.",
  },
]

export const QUICK_HELP_ACTIONS: QuickHelpAction[] = [
  { label: "Call Family Member", variant: "primary", icon: Phone },
  { label: "Start Video Help", variant: "outline", icon: Video },
  { label: "Send Help Message", variant: "outline", icon: MessageCircle },
]
