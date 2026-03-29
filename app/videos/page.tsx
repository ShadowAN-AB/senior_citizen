import { Header } from "@/components/header"
import { VideosSection } from "@/components/videos-section"
import { Footer } from "@/components/footer"
import { GeminiChatbot } from "@/components/gemini-chatbot"

export const metadata = {
  title: "Videos – DigiSaathi",
  description: "Watch and learn from video tutorials in 8+ Indian languages.",
}

export default function VideosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <VideosSection />
      </main>
      <Footer />
      <GeminiChatbot />
    </div>
  )
}
