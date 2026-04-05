import type { SafetyChecklistItem, ScamType } from "@/components/scam-awareness/types"
import { Mail, MessageSquare, Phone } from "lucide-react"

export const SCAM_TYPES: ScamType[] = [
  {
    id: 1,
    title: "Fake Bank Calls",
    description: "Scammers pretend to be from your bank and ask for OTP, PIN, or card details.",
    icon: Phone,
    warning: "Banks NEVER ask for OTP or PIN on phone",
    tips: ["Never share OTP with anyone", "Hang up and call your bank directly", "Banks never ask for card CVV"],
    dangerLevel: "critical",
    scenario: {
      prompt: "You receive a call saying your bank account will be blocked in 10 minutes unless you share OTP.",
      revealTitle: "This is pressure-based fraud",
      revealText:
        "Scammers create urgency so you panic and reveal OTP. Once they get OTP, they can approve transactions from your account.",
      actionSteps: [
        "End the call immediately.",
        "Call your bank using the number on your card.",
        "Report the number on cybercrime.gov.in or by calling 1930.",
      ],
    },
  },
  {
    id: 2,
    title: "Lottery & Prize Scams",
    description: "Messages claiming you've won a lottery or prize and need to pay fees to claim it.",
    icon: Mail,
    warning: "Real prizes NEVER require advance payment",
    tips: ["Ignore unknown prize messages", "Never pay money to receive prizes", "Report suspicious messages"],
    dangerLevel: "high",
    scenario: {
      prompt: "You get an SMS: 'Congratulations! You won Rs 5 lakh. Pay processing fee to claim now.'",
      revealTitle: "Advance-fee trap",
      revealText:
        "Fraudsters ask for small upfront fees repeatedly. Victims keep paying, but no prize exists. They may also steal ID documents.",
      actionSteps: [
        "Do not click links or call unknown numbers in the message.",
        "Block the sender and delete the message.",
        "Warn family members about the fake prize message.",
      ],
    },
  },
  {
    id: 3,
    title: "WhatsApp Frauds",
    description: "Fake messages from family asking for urgent money or unknown links that steal data.",
    icon: MessageSquare,
    warning: "Always verify by calling the person directly",
    tips: ["Don't click unknown links", "Call family before sending money", "Block suspicious numbers"],
    dangerLevel: "high",
    scenario: {
      prompt: "A WhatsApp message from your son's number asks for urgent transfer to a new account.",
      revealTitle: "Impersonation fraud",
      revealText:
        "The account may be hacked or cloned. Sending money on chat request alone can lead to immediate financial loss.",
      actionSteps: [
        "Call your son on the saved number to verify.",
        "Ask a personal verification question only family knows.",
        "Transfer money only after voice confirmation.",
      ],
    },
  },
]

export const SCAM_DONTS: SafetyChecklistItem[] = [
  { id: "dont-share-otp", text: "Share OTP with anyone", isGood: false },
  { id: "dont-open-unknown-links", text: "Click links from unknown numbers", isGood: false },
  { id: "dont-give-remote-access", text: "Give remote access to your phone", isGood: false },
  { id: "dont-pay-prize-fees", text: "Pay money to receive prizes", isGood: false },
]

export const SCAM_DOS: SafetyChecklistItem[] = [
  { id: "do-verify-known-number", text: "Verify by calling known numbers", isGood: true },
  { id: "do-ask-family-before-transfer", text: "Ask family before big decisions", isGood: true },
  { id: "do-report-to-1930", text: "Report fraud to helpline 1930", isGood: true },
  { id: "do-keep-apps-updated", text: "Keep apps updated for security", isGood: true },
]
