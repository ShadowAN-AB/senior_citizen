import { Header } from "@/components/header"
import { ScamAwarenessSection } from "@/components/scam-awareness-section"
import { Footer } from "@/components/footer"

export default function StaySafePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <ScamAwarenessSection />
      </main>
      <Footer />
    </div>
  )
}