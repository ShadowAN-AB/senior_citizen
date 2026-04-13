"use client"

import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { useRouter } from "next/navigation"
import { AlertCircle, CheckCircle2, LogIn, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { LoginCta } from "@/components/family-connect/components/login-cta"
import { useToast } from "@/hooks/use-toast"

type AuthSessionState = {
  authenticated: boolean
  username?: string
}

type SavedGrievance = {
  id: string
  rating: number
  feedback: string
  createdAt: string
}

const ratingLabels = [
  "Very poor",
  "Poor",
  "Okay",
  "Good",
  "Excellent",
]

function formatSubmissionDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}

export function GrievanceSection() {
  const router = useRouter()
  const { toast } = useToast()
  const [session, setSession] = useState<AuthSessionState>({ authenticated: false })
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [isLoadingHistory, setIsLoadingHistory] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState<number | null>(null)
  const [feedback, setFeedback] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<SavedGrievance[]>([])

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const payload = (await response.json()) as AuthSessionState
        setSession(payload)
      } catch (requestError) {
        console.error("Failed to load session", requestError)
        setSession({ authenticated: false })
      } finally {
        setIsCheckingSession(false)
      }
    }

    void loadSession()
  }, [])

  useEffect(() => {
    const loadHistory = async () => {
      if (!session.authenticated) {
        setHistory([])
        return
      }

      setIsLoadingHistory(true)
      try {
        const response = await fetch("/api/grievance?limit=10")
        if (!response.ok) {
          setHistory([])
          return
        }

        const payload = (await response.json()) as { grievances?: SavedGrievance[] }
        setHistory(payload.grievances ?? [])
      } catch (requestError) {
        console.error("Failed to load grievance history", requestError)
        setHistory([])
      } finally {
        setIsLoadingHistory(false)
      }
    }

    void loadHistory()
  }, [session.authenticated])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!session.authenticated) {
      setError("Please login first to submit a grievance.")
      return
    }

    const trimmedFeedback = feedback.trim()
    if (!trimmedFeedback) {
      setError("Please write your feedback before submitting.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/grievance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, feedback: trimmedFeedback }),
      })

      const payload = (await response.json()) as {
        grievance?: SavedGrievance
        error?: string
      }

      if (!response.ok || !payload.grievance) {
        const message = payload.error || "Unable to submit feedback right now."
        setError(message)
        toast({ title: "Submission failed", description: message, variant: "destructive" })
        return
      }

      setHistory((current) => [payload.grievance as SavedGrievance, ...current])
      setFeedback("")
      setRating(5)
      toast({
        title: "Feedback submitted",
        description: "Your grievance has been saved successfully.",
      })
    } catch (requestError) {
      console.error("Failed to submit grievance", requestError)
      setError("Unable to submit feedback right now.")
      toast({
        title: "Submission failed",
        description: "Unable to submit feedback right now.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayedRating = hoverRating ?? rating

  if (isCheckingSession) {
    return (
      <section className="bg-secondary py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-border bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground">Loading Grievance Page</CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Checking your login status before showing the feedback form.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-border bg-card px-4 py-2 text-base font-semibold text-foreground">
            <AlertCircle className="h-5 w-5 text-primary" />
            Grievance & Service Feedback
          </div>
          <h1 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-5xl">
            Share feedback about the services you use
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Logged-in members can rate the service with stars, write feedback, and review their own past submissions.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {session.authenticated ? (
              <>
                <div className="rounded-full bg-success px-4 py-2 text-sm font-semibold text-success-foreground">
                  Logged in as {session.username}
                </div>
                <Button variant="outline" onClick={() => router.push("/auth/login?returnTo=/grievance") }>
                  <LogIn className="h-4 w-4" />
                  Switch Account
                </Button>
              </>
            ) : (
              <LoginCta onClick={() => router.push("/auth/login?returnTo=/grievance")} />
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Card className="border-2 border-primary bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Submit Feedback</CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Choose a star rating and describe what worked well or what should improve.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-lg font-semibold text-foreground">Service Rating</Label>
                  <div className="rounded-xl border-2 border-border bg-secondary p-4">
                    <div className="flex items-center gap-2" onMouseLeave={() => setHoverRating(null)}>
                      {[1, 2, 3, 4, 5].map((value) => {
                        const selected = value <= displayedRating
                        return (
                          <button
                            key={value}
                            type="button"
                            className="rounded-md p-1 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            onMouseEnter={() => setHoverRating(value)}
                            onFocus={() => setHoverRating(value)}
                            onClick={() => setRating(value)}
                            aria-label={`${value} star${value === 1 ? "" : "s"}`}
                            aria-pressed={value === rating}
                          >
                            <Star
                              className={`h-8 w-8 ${selected ? "fill-amber-400 text-amber-500" : "text-muted-foreground/40"}`}
                            />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Current rating: {displayedRating} / 5 - {ratingLabels[displayedRating - 1]}
                  </p>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="feedback" className="text-lg font-semibold text-foreground">
                    Your Feedback
                  </Label>
                  <Textarea
                    id="feedback"
                    value={feedback}
                    onChange={(event) => setFeedback(event.target.value)}
                    placeholder="Tell us what happened and how the service can improve."
                    className="min-h-40 border-2 border-border text-lg placeholder:text-muted-foreground focus:border-primary lg:min-h-48"
                    maxLength={1000}
                    required
                  />
                  <p className="text-sm text-muted-foreground">
                    {feedback.length}/1000 characters
                  </p>
                </div>

                {error && (
                  <p className="flex items-start gap-2 text-sm font-medium text-destructive">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="h-14 w-full gap-3 text-lg font-bold"
                  disabled={isSubmitting || !session.authenticated}
                >
                  {isSubmitting ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      Saving Feedback...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      Submit Grievance
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="border-2 border-border bg-card">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Your Previous Feedback</CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Review the feedback you have already shared.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!session.authenticated ? (
                <div className="rounded-xl border-2 border-dashed border-border bg-secondary p-6 text-center">
                  <p className="text-lg font-semibold text-foreground">Login to see your grievance history.</p>
                  <p className="mt-2 text-base text-muted-foreground">
                    Once you log in, your past submissions will appear here.
                  </p>
                </div>
              ) : isLoadingHistory ? (
                <p className="text-lg text-muted-foreground">Loading your history...</p>
              ) : history.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-border bg-secondary p-6 text-center">
                  <p className="text-lg font-semibold text-foreground">No feedback submitted yet.</p>
                  <p className="mt-2 text-base text-muted-foreground">
                    Your new grievance will appear here after you submit it.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.map((item) => (
                    <article key={item.id} className="rounded-xl border-2 border-border bg-secondary p-4">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1 text-primary">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                              key={index}
                              className={`h-5 w-5 ${index < item.rating ? "fill-current" : "text-muted-foreground/40"}`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium text-muted-foreground">
                          {formatSubmissionDate(item.createdAt)}
                        </span>
                      </div>
                      <p className="text-base leading-relaxed text-foreground">{item.feedback}</p>
                    </article>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}