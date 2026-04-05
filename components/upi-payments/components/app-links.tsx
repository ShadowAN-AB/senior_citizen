import { ExternalLink } from "lucide-react"
import type { UpiAppLink } from "@/components/upi-payments/types"

interface AppLinksProps {
  apps: UpiAppLink[]
}

export function AppLinks({ apps }: AppLinksProps) {
  if (apps.length === 0) return null

  return (
    <div className="mb-5 rounded-xl border border-primary/30 bg-primary/5 p-3">
      <p className="mb-2 text-sm font-semibold text-foreground">UPI Apps</p>
      <div className="space-y-2">
        {apps.map((app) => (
          <div key={app.name} className="flex items-center justify-between rounded-lg bg-background p-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {app.symbol}
              </div>
              <span className="text-sm font-medium text-foreground">{app.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={app.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Website <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={app.installUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Install <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
