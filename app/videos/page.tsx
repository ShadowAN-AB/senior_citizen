import { Header } from "@/components/header"
import { VideosSection } from "@/components/videos-section"
import { Footer } from "@/components/footer"

export default function VideosPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <VideosSection />
      </main>
      <Footer />
    </div>
  )
}