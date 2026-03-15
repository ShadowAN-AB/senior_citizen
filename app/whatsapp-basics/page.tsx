import { Header } from "@/components/header"
import { WhatsAppBasicsSection } from "@/components/whatsapp-basics-section"
import { Footer } from "@/components/footer"

export default function WhatsAppBasicsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <WhatsAppBasicsSection />
      </main>
      <Footer />
    </div>
  )
}
