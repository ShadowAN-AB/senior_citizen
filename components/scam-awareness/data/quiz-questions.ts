import type { ScamQuizQuestion } from "@/components/scam-awareness/types"

export const SCAM_QUIZ_QUESTIONS: ScamQuizQuestion[] = [
  {
    id: "bank-call-otp",
    question: "A caller says they are from your bank and asks for OTP to stop account blocking. What should you do first?",
    options: [
      { id: "q1-a", label: "Share OTP quickly to avoid account freeze", isCorrect: false },
      { id: "q1-b", label: "End the call and contact your bank on official number", isCorrect: true },
      { id: "q1-c", label: "Ask caller to send OTP request again", isCorrect: false },
      { id: "q1-d", label: "Share ATM PIN instead of OTP", isCorrect: false },
    ],
    explanation: "Banks never ask for OTP/PIN on calls. Always disconnect and call your bank using official channels.",
  },
  {
    id: "lottery-prize",
    question: "You receive a message saying you won a prize but must pay a processing fee. What is safest?",
    options: [
      { id: "q2-a", label: "Pay once and check later", isCorrect: false },
      { id: "q2-b", label: "Share Aadhaar first to confirm identity", isCorrect: false },
      { id: "q2-c", label: "Ignore, block sender, and report as scam", isCorrect: true },
      { id: "q2-d", label: "Forward to friends to verify", isCorrect: false },
    ],
    explanation: "Real rewards do not require advance fees. Prize claims with payment demands are a common fraud pattern.",
  },
  {
    id: "whatsapp-urgent-money",
    question: "A family member asks for urgent money on WhatsApp from a new number. What should you do before paying?",
    options: [
      { id: "q3-a", label: "Transfer small amount immediately", isCorrect: false },
      { id: "q3-b", label: "Call the known number to verify identity", isCorrect: true },
      { id: "q3-c", label: "Ask for bank details in chat only", isCorrect: false },
      { id: "q3-d", label: "Share your UPI PIN to confirm", isCorrect: false },
    ],
    explanation: "Impersonation scams are common on messaging apps. Always verify using a trusted phone number before sending money.",
  },
  {
    id: "screen-share-request",
    question: "A support person asks you to install a remote app and share screen for KYC update. What is best action?",
    options: [
      { id: "q4-a", label: "Install app and follow instructions", isCorrect: false },
      { id: "q4-b", label: "Refuse, end chat, and contact official support", isCorrect: true },
      { id: "q4-c", label: "Proceed only if they know your name", isCorrect: false },
      { id: "q4-d", label: "Share one-time password but not PIN", isCorrect: false },
    ],
    explanation: "Remote access apps can expose your SMS/OTP and banking sessions. Do not install unknown remote tools for KYC.",
  },
  {
    id: "suspicious-link",
    question: "You receive a shortened link saying your electricity will disconnect tonight. What should you do?",
    options: [
      { id: "q5-a", label: "Click link quickly to avoid disconnection", isCorrect: false },
      { id: "q5-b", label: "Reply and request official notice", isCorrect: false },
      { id: "q5-c", label: "Ignore link and check bill status on official app/site", isCorrect: true },
      { id: "q5-d", label: "Open link in incognito mode", isCorrect: false },
    ],
    explanation: "Payment urgency messages often use fake links. Verify bill status only through official provider channels.",
  },
  {
    id: "fraud-reporting",
    question: "If you suspect financial cyber fraud, what is the fastest reporting action in India?",
    options: [
      { id: "q6-a", label: "Wait for bank statement first", isCorrect: false },
      { id: "q6-b", label: "Report immediately on 1930 or cybercrime portal", isCorrect: true },
      { id: "q6-c", label: "Post issue on social media only", isCorrect: false },
      { id: "q6-d", label: "Delete all messages and forget it", isCorrect: false },
    ],
    explanation: "Early reporting improves the chance of freezing fraudulent transactions. Use helpline 1930 without delay.",
  },
]
