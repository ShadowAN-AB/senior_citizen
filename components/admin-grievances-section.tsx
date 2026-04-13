"use client"

import { useEffect, useState } from "react"
import { ShieldCheck, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type SessionPayload = {
  authenticated: boolean
  username?: string
}

type AdminGrievance = {
  id: string
  rating: number
  feedback: string
  createdAt: string
  user: {
    id: string
    username: string
  }
}

function formatSubmissionDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

export function AdminGrievancesSection() {
  const [session, setSession] = useState<SessionPayload>({ authenticated: false })
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [items, setItems] = useState<AdminGrievance[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const sessionResponse = await fetch("/api/auth/session")
        const sessionPayload = (await sessionResponse.json()) as SessionPayload
        setSession(sessionPayload)

        if (!sessionPayload.authenticated) {
          setError("Please login as admin to review grievances.")
          return
        }

        const response = await fetch("/api/grievance/admin?limit=100")
        if (!response.ok) {
          if (response.status === 403) {
            setError("Only the admin account can view this page.")
            return
          }

          setError("Unable to load grievance list.")
          return
        }

        const payload = (await response.json()) as { grievances?: AdminGrievance[] }
        setItems(payload.grievances ?? [])
      } catch (requestError) {
        console.error("Failed to load admin grievances", requestError)
        setError("Unable to load grievance list.")
      } finally {
        setIsLoading(false)
      }
    }

    void load()
  }, [])

  return (
    <section className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <Card className="border-2 border-border bg-card">
          <CardHeader>
            <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-sm font-semibold text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Admin Review
            </div>
            <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">All Grievance Submissions</CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              View recent member feedback in one place. Logged in as {session.username ?? "guest"}.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? <p className="text-muted-foreground">Loading grievances...</p> : null}
            {!isLoading && error ? <p className="font-medium text-destructive">{error}</p> : null}
            {!isLoading && !error && items.length === 0 ? (
              <p className="text-muted-foreground">No grievance submissions found yet.</p>
            ) : null}

            {!isLoading && !error && items.length > 0 ? (
              <div className="space-y-4">
                {items.map((item) => (
                  <article key={item.id} className="rounded-xl border border-border bg-secondary p-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-foreground">
                        Member: <span className="text-primary">{item.user.username}</span>
                      </p>
                      <span className="text-sm text-muted-foreground">{formatSubmissionDate(item.createdAt)}</span>
                    </div>
                    <div className="mb-3 flex items-center gap-1 text-primary">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={`h-4 w-4 ${index < item.rating ? "fill-amber-400 text-amber-500" : "text-muted-foreground/40"}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">{item.feedback}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}