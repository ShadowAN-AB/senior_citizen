import { Header } from "@/components/header"
import { ScamAwarenessSection } from "@/components/scam-awareness-section"
import { Footer } from "@/components/footer"
import { GeminiChatbot } from "@/components/gemini-chatbot"

export const metadata = {
  title: "Stay Safe – DigiSaathi",
  description: "Learn to recognise and avoid online scams. Your safety is our priority.",
}

export default function StaySafePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ScamAwarenessSection />
      </main>
      <Footer />
      <GeminiChatbot />
    </div>
  )
}
