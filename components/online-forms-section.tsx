import { Badge } from "@/components/ui/badge"
import { ONLINE_FORMS_GUIDES } from "@/components/online-forms/data/constants"
import { FormsGuideCard } from "@/components/online-forms/components/forms-guide-card"
import { FileText } from "lucide-react"

export function OnlineFormsSection() {
  return (
    <section className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-primary px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            <FileText className="mr-2 inline h-5 w-5" />
            Online Forms
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Fill Forms With Confidence
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Learn how to safely fill government and service forms from your phone with interactive steps and mini video tutorials.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {ONLINE_FORMS_GUIDES.map((guide) => (
            <FormsGuideCard key={guide.title} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  )
}
