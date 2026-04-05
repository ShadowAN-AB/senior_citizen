import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { WhatsAppGuide } from "@/components/whatsapp-basics/types"
import { WhatsAppGuideSteps } from "@/components/whatsapp-basics/components/guide-steps"

interface WhatsAppGuideCardProps {
  guide: WhatsAppGuide
}

export function WhatsAppGuideCard({ guide }: WhatsAppGuideCardProps) {
  return (
    <Card className="group border-2 border-border bg-card transition-all hover:border-green-500 hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-400">
          <guide.icon className="h-7 w-7" />
        </div>
        <CardTitle className="text-xl font-bold leading-tight lg:text-2xl">{guide.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-base text-muted-foreground">{guide.description}</p>
        <WhatsAppGuideSteps guideTitle={guide.title} steps={guide.steps} />
      </CardContent>
    </Card>
  )
}
