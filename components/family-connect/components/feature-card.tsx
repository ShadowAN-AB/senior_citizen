import { Card, CardContent } from "@/components/ui/card"
import type { FamilyConnectFeature } from "@/components/family-connect/types"

interface FeatureCardProps {
  feature: FamilyConnectFeature
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <Card className="border-2 border-border bg-card">
      <CardContent className="p-5 lg:p-6">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
          <feature.icon className="h-7 w-7 text-primary" />
        </div>
        <h4 className="mb-2 text-lg font-bold text-foreground lg:text-xl">{feature.title}</h4>
        <p className="text-base leading-relaxed text-muted-foreground">{feature.description}</p>
      </CardContent>
    </Card>
  )
}
