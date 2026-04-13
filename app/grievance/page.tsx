import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GrievanceSection } from "@/components/grievance-section"

export default function GrievancePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <GrievanceSection />
      </main>
      <Footer />
    </div>
  )
}