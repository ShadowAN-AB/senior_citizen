import { Header } from "@/components/header"
import { GuidesSection } from "@/components/guides-section"
import { Footer } from "@/components/footer"

export default function LearnPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <GuidesSection />
      </main>
      <Footer />
    </div>
  )
}