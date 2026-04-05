import { Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmergencyBanner() {
  return (
    <div className="mb-10 rounded-2xl border-2 border-destructive bg-destructive/10 p-6 lg:mb-14 lg:p-8">
      <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-destructive lg:h-20 lg:w-20">
          <Phone className="h-8 w-8 text-destructive-foreground lg:h-10 lg:w-10" />
        </div>
        <div className="flex-1">
          <h3 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">Been Scammed? Act Fast!</h3>
          <p className="text-lg text-muted-foreground lg:text-xl">
            Call the Cyber Crime Helpline immediately. The sooner you report, the better chance of recovery.
          </p>
        </div>
        <Button size="lg" className="h-16 w-full gap-3 bg-destructive text-xl font-bold text-destructive-foreground hover:bg-destructive/90 lg:w-auto lg:px-10">
          <Phone className="h-6 w-6" />
          Call 1930 Now
        </Button>
      </div>
    </div>
  )
}
