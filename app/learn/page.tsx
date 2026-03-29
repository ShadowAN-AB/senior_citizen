import { Header } from "@/components/header"
import { GuidesSection } from "@/components/guides-section"
import { Footer } from "@/components/footer"
import { GeminiChatbot } from "@/components/gemini-chatbot"

export const metadata = {
  title: "Learn – DigiSaathi",
  description: "Step-by-step guides to help you learn digital skills at your own pace.",
}

export default function LearnPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <GuidesSection />
      </main>
      <Footer />
      <GeminiChatbot />
    </div>
  )
}
