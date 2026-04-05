import { Header } from "@/components/header"
import { FamilyConnectSection } from "@/components/family-connect-section"
import { Footer } from "@/components/footer"

export default function GetHelpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <FamilyConnectSection />
      </main>
      <Footer />
    </div>
  )
}