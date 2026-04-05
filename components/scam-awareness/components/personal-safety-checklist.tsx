"use client"

import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SCAM_DONTS, SCAM_DOS } from "@/components/scam-awareness/data/constants"
import { ChecklistCard } from "@/components/scam-awareness/components/checklist-card"
import { useChecklistProgress } from "@/components/scam-awareness/hooks/use-checklist-progress"

export function PersonalSafetyChecklist() {
  const allItems = [...SCAM_DONTS, ...SCAM_DOS]
  const { checkedSet, toggleItem, completedCount, percentComplete, totalCount } = useChecklistProgress(allItems)

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-primary/20 bg-card p-5 lg:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-foreground lg:text-2xl">My Scam Safety Progress</h3>
          <Badge className="bg-primary text-primary-foreground">{completedCount} / {totalCount} complete</Badge>
        </div>
        <Progress value={percentComplete} />
        <p className="mt-2 text-sm text-muted-foreground">Keep going. Complete all checks to build safer online habits.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <ChecklistCard
          title="Never Do This"
          items={SCAM_DONTS}
          positive={false}
          checkedSet={checkedSet}
          onToggleItem={toggleItem}
        />
        <ChecklistCard
          title="Always Do This"
          items={SCAM_DOS}
          positive={true}
          checkedSet={checkedSet}
          onToggleItem={toggleItem}
        />
      </div>
    </div>
  )
}
