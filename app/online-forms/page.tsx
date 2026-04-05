import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { OnlineFormsSection } from "@/components/online-forms-section"

export default function OnlineFormsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <OnlineFormsSection />
      </main>
      <Footer />
    </div>
  )
}
