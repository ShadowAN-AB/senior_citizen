"use client"

import { useState } from "react"
import { AlertTriangle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ScamType } from "@/components/scam-awareness/types"
import { cn } from "@/lib/utils"

interface ScamTypeCardProps {
  scam: ScamType
}

export function ScamTypeCard({ scam }: ScamTypeCardProps) {
  const [isScenarioOpen, setIsScenarioOpen] = useState(false)

  const dangerLabel = {
    critical: "Critical Risk",
    high: "High Risk",
    medium: "Medium Risk",
  }[scam.dangerLevel]

  return (
    <Card className="border-2 border-border bg-card transition-colors hover:border-destructive">
      <CardHeader className="pb-4">
        <Badge
          className={cn(
            "mb-3 w-fit",
            scam.dangerLevel === "critical" && "bg-destructive text-destructive-foreground",
            scam.dangerLevel === "high" && "bg-warning text-warning-foreground",
            scam.dangerLevel === "medium" && "bg-secondary text-secondary-foreground",
          )}
        >
          {dangerLabel}
        </Badge>
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 lg:h-20 lg:w-20">
          <scam.icon className="h-8 w-8 text-destructive lg:h-10 lg:w-10" />
        </div>
        <CardTitle className="text-2xl font-bold text-foreground">{scam.title}</CardTitle>
        <p className="text-lg leading-relaxed text-muted-foreground">{scam.description}</p>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex items-start gap-3 rounded-xl bg-warning/20 p-4">
          <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-warning-foreground" />
          <p className="text-base font-semibold text-warning-foreground lg:text-lg">{scam.warning}</p>
        </div>

        <ul className="space-y-3">
          {scam.tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              <span className="text-base text-foreground lg:text-lg">{tip}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <p className="text-sm font-semibold text-primary">Practice Scenario</p>
          <p className="mt-2 text-sm text-foreground">{scam.scenario.prompt}</p>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => setIsScenarioOpen((prev) => !prev)}
          >
            {isScenarioOpen ? "Hide Guidance" : "What should I do next?"}
          </Button>

          {isScenarioOpen && (
            <div className="mt-3 rounded-lg border border-border bg-card p-3">
              <p className="font-semibold text-foreground">{scam.scenario.revealTitle}</p>
              <p className="mt-1 text-sm text-muted-foreground">{scam.scenario.revealText}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
                {scam.scenario.actionSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
