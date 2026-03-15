import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { GuidesSection } from "@/components/guides-section"
import { VideosSection } from "@/components/videos-section"
import { ScamAwarenessSection } from "@/components/scam-awareness-section"
import { FamilyConnectSection } from "@/components/family-connect-section"
import { Footer } from "@/components/footer"
import { GeminiChatbot } from "@/components/gemini-chatbot"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <GuidesSection />
        <VideosSection />
        <ScamAwarenessSection />
        <FamilyConnectSection />
      </main>
      <Footer />
      <GeminiChatbot />
    </div>
  )
}
