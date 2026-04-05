import { Button } from "@/components/ui/button"
import type { QuickHelpAction } from "@/components/family-connect/types"

interface QuickHelpActionsProps {
  actions: QuickHelpAction[]
}

export function QuickHelpActions({ actions }: QuickHelpActionsProps) {
  return (
    <div className="mt-12 rounded-2xl border-2 border-border bg-card p-6 lg:mt-16 lg:p-8">
      <h3 className="mb-6 text-center text-2xl font-bold text-foreground lg:text-3xl">Need Help Right Now?</h3>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        {actions.map((action) => (
          <Button
            key={action.label}
            size="lg"
            variant={action.variant === "outline" ? "outline" : "default"}
            className={
              action.variant === "outline"
                ? "h-16 w-full gap-3 border-2 border-primary bg-transparent text-xl font-bold text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto sm:px-10"
                : "h-16 w-full gap-3 bg-accent text-xl font-bold text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-10"
            }
          >
            <action.icon className="h-6 w-6" />
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
