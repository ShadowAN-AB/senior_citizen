"use client"

import { CheckCircle2, XCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import type { SafetyChecklistItem } from "@/components/scam-awareness/types"
import { cn } from "@/lib/utils"

interface ChecklistCardProps {
  title: string
  items: SafetyChecklistItem[]
  positive: boolean
  checkedSet?: Set<string>
  onToggleItem?: (id: string) => void
}

export function ChecklistCard({
  title,
  items,
  positive,
  checkedSet,
  onToggleItem,
}: ChecklistCardProps) {
  const cardClass = positive ? "border-success bg-success/5" : "border-destructive bg-destructive/5"
  const titleClass = positive ? "text-success" : "text-destructive"

  return (
    <Card className={`border-2 ${cardClass}`}>
      <CardHeader>
        <CardTitle className={`flex items-center gap-3 text-2xl font-bold lg:text-3xl ${titleClass}`}>
          {positive ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => {
          const isChecked = checkedSet?.has(item.id) ?? false

          return (
          <label
            key={item.id}
            htmlFor={item.id}
            className={cn(
              "flex items-center gap-4 rounded-xl bg-card p-4",
              onToggleItem && "cursor-pointer border border-transparent transition-colors hover:border-primary/30",
            )}
          >
            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${positive ? "bg-success/20" : "bg-destructive/20"}`}>
              {positive ? <CheckCircle2 className="h-6 w-6 text-success" /> : <XCircle className="h-6 w-6 text-destructive" />}
            </div>
            <span className={cn("flex-1 text-lg font-medium text-foreground lg:text-xl", isChecked && "line-through opacity-70")}>{item.text}</span>
            {onToggleItem && (
              <Checkbox
                id={item.id}
                checked={isChecked}
                onCheckedChange={() => onToggleItem(item.id)}
                aria-label={`Mark checklist item ${item.text}`}
              />
            )}
          </label>
          )
        })}
      </CardContent>
    </Card>
  )
}
