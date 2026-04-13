import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CommunityChatSection } from "@/components/community-chat-section"

export default function CommunityChatPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <CommunityChatSection />
      </main>
      <Footer />
    </div>
  )
}
