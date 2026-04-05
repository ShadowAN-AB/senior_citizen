import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { VideoCallingSection } from "@/components/video-calling-section"

export default function VideoCallingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <VideoCallingSection />
      </main>
      <Footer />
    </div>
  )
}
