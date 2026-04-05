import { Badge } from "@/components/ui/badge"
import { UPI_GUIDES } from "@/components/upi-payments/data/constants"
import { UpiGuideCard } from "@/components/upi-payments/components/upi-guide-card"
import { CreditCard } from "lucide-react"

export function UpiPaymentsSection() {
  return (
    <section className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-primary px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            <CreditCard className="mr-2 inline h-5 w-5" />
            UPI Payments
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Make Safe Digital Payments
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Send money, pay bills, and shop safely using simple UPI steps. Open real app links and watch small step tutorials while learning.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {UPI_GUIDES.map((guide) => (
            <UpiGuideCard key={guide.title} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  )
}
