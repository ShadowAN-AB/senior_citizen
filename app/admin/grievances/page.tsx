import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AdminGrievancesSection } from "@/components/admin-grievances-section"

export default function AdminGrievancesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <AdminGrievancesSection />
      </main>
      <Footer />
    </div>
  )
}