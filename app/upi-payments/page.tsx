import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { UpiPaymentsSection } from "@/components/upi-payments-section"

export default function UpiPaymentsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <UpiPaymentsSection />
      </main>
      <Footer />
    </div>
  )
}
