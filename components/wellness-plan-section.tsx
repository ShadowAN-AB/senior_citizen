"use client"

import { useEffect, useMemo, useState } from "react"
import type { LucideIcon } from "lucide-react"
import { CheckCircle2, Flame, HeartPulse, Leaf, Repeat2, ShieldCheck, Sparkles, Timer } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

type Exercise = {
  name: string
  steps: string[]
  duration: string
  benefit: string
  safety: string
  youtubeQuery: string
}

type DayPlan = {
  day: string
  focus: string
  badge: string
  icon: LucideIcon
  warmup: Exercise[]
  main: Exercise[]
  cooldown: Exercise[]
  variation: string
}

const weeklyPlan: DayPlan[] = [
  {
    day: "Day 1",
    focus: "Gentle Yoga Flow",
    badge: "Mobility",
    icon: Leaf,
    warmup: [
      {
        name: "Seated breathing and reach",
        steps: ["Sit tall in a chair.", "Inhale and reach both arms overhead.", "Exhale and lower the arms slowly."],
        duration: "2 minutes",
        benefit: "Opens the chest and prepares the body to move.",
        safety: "Keep the movement small if your shoulders feel tight.",
        youtubeQuery: "seated breathing exercise for seniors",
      },
    ],
    main: [
      {
        name: "Chair cat-cow",
        steps: ["Place hands on your thighs.", "Arch your back gently and lift the chest.", "Round the back slowly and relax the neck."],
        duration: "3 minutes",
        benefit: "Improves spinal flexibility and posture.",
        safety: "Move slowly and stop if you feel back pain.",
        youtubeQuery: "chair cat cow exercise for seniors",
      },
      {
        name: "Seated side stretch",
        steps: ["Raise one arm overhead.", "Lean a little to the opposite side.", "Switch sides after a few breaths."],
        duration: "2 minutes",
        benefit: "Helps the sides of the body stay loose.",
        safety: "Do not twist hard or lean too far.",
        youtubeQuery: "seated side stretch for seniors",
      },
    ],
    cooldown: [
      {
        name: "Neck release",
        steps: ["Sit tall.", "Gently tilt your ear toward one shoulder.", "Switch sides after a slow breath."],
        duration: "2 minutes",
        benefit: "Reduces neck and shoulder tension.",
        safety: "Do not pull on your head with your hand.",
        youtubeQuery: "neck stretch for seniors seated",
      },
    ],
    variation: "Next time, replace the side stretch with seated torso rotations.",
  },
  {
    day: "Day 2",
    focus: "Light Strength",
    badge: "Strength",
    icon: HeartPulse,
    warmup: [
      {
        name: "March in place",
        steps: ["Stand behind a chair or sit tall.", "Lift one knee at a time.", "Move at a steady, easy pace."],
        duration: "2 minutes",
        benefit: "Raises circulation before strength work.",
        safety: "Hold the chair if balance feels unsteady.",
        youtubeQuery: "march in place exercise for seniors",
      },
    ],
    main: [
      {
        name: "Sit-to-stand",
        steps: ["Sit near the edge of a sturdy chair.", "Press through your feet and stand up slowly.", "Sit back down with control."],
        duration: "2 sets of 5 reps",
        benefit: "Builds leg strength for daily tasks.",
        safety: "Use armrests or a higher chair if needed.",
        youtubeQuery: "sit to stand exercise for seniors",
      },
      {
        name: "Wall push-up",
        steps: ["Stand arm’s length from a wall.", "Place palms on the wall and bend elbows.", "Push back to the start."],
        duration: "2 sets of 6 reps",
        benefit: "Strengthens the chest, arms, and shoulders.",
        safety: "Keep your body straight and move slowly.",
        youtubeQuery: "wall push up for seniors",
      },
    ],
    cooldown: [
      {
        name: "Calf stretch",
        steps: ["Stand facing a wall.", "Step one foot back and press the heel down.", "Switch sides."],
        duration: "2 minutes",
        benefit: "Relieves tight calves after leg work.",
        safety: "Keep both feet pointing forward.",
        youtubeQuery: "calf stretch for seniors",
      },
    ],
    variation: "Next time, swap wall push-ups for seated arm lifts if the shoulders feel tired.",
  },
  {
    day: "Day 3",
    focus: "Balance Practice",
    badge: "Balance",
    icon: ShieldCheck,
    warmup: [
      {
        name: "Ankle circles",
        steps: ["Sit in a chair.", "Lift one foot slightly and rotate the ankle.", "Repeat on the other side."],
        duration: "2 minutes",
        benefit: "Warms the feet and ankles for balance work.",
        safety: "Use a chair if standing is uncomfortable.",
        youtubeQuery: "ankle circles exercise for seniors",
      },
    ],
    main: [
      {
        name: "Heel-to-toe stand",
        steps: ["Stand near a counter.", "Place one foot directly in front of the other.", "Hold the position for a few breaths and switch sides."],
        duration: "3 rounds per side",
        benefit: "Improves stability while standing and walking.",
        safety: "Keep a hand near support at all times.",
        youtubeQuery: "heel to toe balance exercise for seniors",
      },
      {
        name: "Single-leg lift with support",
        steps: ["Hold the back of a chair.", "Lift one foot a few inches off the floor.", "Lower it slowly and repeat with the other foot."],
        duration: "2 sets of 5 reps per side",
        benefit: "Builds confidence and leg control.",
        safety: "Do not lift the foot high; safety comes first.",
        youtubeQuery: "supported single leg balance exercise for seniors",
      },
    ],
    cooldown: [
      {
        name: "Seated breathing",
        steps: ["Place one hand on your belly.", "Breathe in slowly through the nose.", "Breathe out gently through the mouth."],
        duration: "2 minutes",
        benefit: "Helps the body settle after balance work.",
        safety: "Keep breaths slow and comfortable.",
        youtubeQuery: "breathing exercise for seniors seated",
      },
    ],
    variation: "Next time, replace the single-leg lift with side toe taps.",
  },
  {
    day: "Day 4",
    focus: "Flexibility Day",
    badge: "Flexibility",
    icon: Sparkles,
    warmup: [
      {
        name: "Shoulder rolls",
        steps: ["Lift both shoulders toward your ears.", "Roll them backward in a circle.", "Repeat forward and backward."],
        duration: "2 minutes",
        benefit: "Loosens the upper body before stretching.",
        safety: "Keep the movement smooth and easy.",
        youtubeQuery: "shoulder rolls for seniors",
      },
    ],
    main: [
      {
        name: "Hamstring stretch on chair",
        steps: ["Sit tall and extend one heel forward.", "Lean slightly from the hips.", "Switch legs."],
        duration: "2 minutes each side",
        benefit: "Helps the back of the legs stay flexible.",
        safety: "Keep the stretch gentle, not painful.",
        youtubeQuery: "chair hamstring stretch for seniors",
      },
      {
        name: "Chest opener",
        steps: ["Interlace your hands behind your back if comfortable.", "Lift the chest and relax the shoulders.", "Hold and breathe."],
        duration: "2 minutes",
        benefit: "Supports better posture and easier breathing.",
        safety: "Skip the hand clasp if your shoulders are sensitive.",
        youtubeQuery: "chest stretch for seniors",
      },
    ],
    cooldown: [
      {
        name: "Wrist and finger stretch",
        steps: ["Stretch one arm forward.", "Gently bend the wrist down and up.", "Open and close the fingers slowly."],
        duration: "2 minutes",
        benefit: "Relieves hand and wrist tightness.",
        safety: "Use very light pressure only.",
        youtubeQuery: "wrist stretch for seniors",
      },
    ],
    variation: "Next time, swap the chest opener for a seated twist.",
  },
  {
    day: "Day 5",
    focus: "Easy Walking",
    badge: "Cardio",
    icon: Flame,
    warmup: [
      {
        name: "Toe taps",
        steps: ["Tap one toe forward.", "Switch feet and keep the pace relaxed.", "Swing your arms gently."],
        duration: "2 minutes",
        benefit: "Gets the blood moving before walking.",
        safety: "Hold a chair if you need extra support.",
        youtubeQuery: "toe taps exercise for seniors",
      },
    ],
    main: [
      {
        name: "Indoor walk",
        steps: ["Walk around the room or hallway.", "Take small steady steps.", "Pause as needed and keep breathing normally."],
        duration: "10 minutes",
        benefit: "Supports heart health and daily stamina.",
        safety: "Use supportive shoes and avoid slippery floors.",
        youtubeQuery: "indoor walking workout for seniors",
      },
    ],
    cooldown: [
      {
        name: "Standing quad stretch with support",
        steps: ["Hold a wall or chair.", "Bend one knee and gently stretch the front of the thigh.", "Switch sides."],
        duration: "2 minutes each side",
        benefit: "Helps legs recover after walking.",
        safety: "Do not pull the leg too hard.",
        youtubeQuery: "standing quad stretch for seniors",
      },
    ],
    variation: "Next time, break the walk into two shorter rounds if that feels easier.",
  },
  {
    day: "Day 6",
    focus: "Recovery and Mobility",
    badge: "Recovery",
    icon: Repeat2,
    warmup: [
      {
        name: "Seated torso twist",
        steps: ["Sit tall with feet flat.", "Turn your upper body gently to one side.", "Switch sides after a breath."],
        duration: "2 minutes",
        benefit: "Restores gentle rotation through the trunk.",
        safety: "Keep the twist soft and pain-free.",
        youtubeQuery: "seated torso twist for seniors",
      },
    ],
    main: [
      {
        name: "Chair yoga flow",
        steps: ["Lift the arms overhead.", "Lower them to the sides.", "Repeat with a slow breathing rhythm."],
        duration: "5 minutes",
        benefit: "Keeps the body moving without strain.",
        safety: "Focus on control, not speed.",
        youtubeQuery: "chair yoga flow for seniors",
      },
      {
        name: "Ankle pumps",
        steps: ["Sit or lie down comfortably.", "Point the toes forward and pull them back.", "Repeat in a steady rhythm."],
        duration: "2 minutes",
        benefit: "Supports circulation and ankle mobility.",
        safety: "Keep the legs relaxed.",
        youtubeQuery: "ankle pumps exercise for seniors",
      },
    ],
    cooldown: [
      {
        name: "Long exhale breathing",
        steps: ["Inhale through the nose for four counts.", "Exhale through the mouth for six counts.", "Repeat slowly."],
        duration: "2 minutes",
        benefit: "Signals the body to relax and recover.",
        safety: "Stop if you feel dizzy.",
        youtubeQuery: "relaxing breathing exercise for seniors",
      },
    ],
    variation: "Next time, reduce the chair yoga flow to three minutes and add more breathing.",
  },
  {
    day: "Day 7",
    focus: "Active Rest",
    badge: "Reset",
    icon: Timer,
    warmup: [
      {
        name: "Gentle full-body stretch",
        steps: ["Reach the arms up.", "Roll the shoulders back.", "Breathe slowly as you stand or sit."],
        duration: "2 minutes",
        benefit: "Prepares the body for a lighter day.",
        safety: "Keep the stretch soft and comfortable.",
        youtubeQuery: "gentle stretch for seniors",
      },
    ],
    main: [
      {
        name: "Leisure walk or seated movement",
        steps: ["Choose a short easy walk or light seated motion.", "Keep the effort very comfortable.", "Use this day to recover, not to push hard."],
        duration: "8 minutes",
        benefit: "Helps maintain consistency without fatigue.",
        safety: "Rest anytime your body asks for it.",
        youtubeQuery: "easy seated exercise for seniors",
      },
    ],
    cooldown: [
      {
        name: "Mindful breathing",
        steps: ["Sit quietly.", "Notice the breath going in and out.", "Let the shoulders relax with each exhale."],
        duration: "3 minutes",
        benefit: "Ends the week with calm and recovery.",
        safety: "Use a chair with back support.",
        youtubeQuery: "mindful breathing for seniors",
      },
    ],
    variation: "Next week, start again with Day 1 or repeat the easiest day if energy is low.",
  },
]

const defaultProfile = {
  age: "50-65",
  gender: "Any",
  mobility: "Moderate",
  preferredActivity: "Yoga",
  dailyGoal: "General fitness",
  timeAvailable: "15 minutes",
}

function createYoutubeLink(query: string) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}

export function WellnessPlanSection() {
  const [completion, setCompletion] = useState<boolean[]>(() => weeklyPlan.map(() => false))
  const [isHydrating, setIsHydrating] = useState(true)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [pendingDayIndex, setPendingDayIndex] = useState<number | null>(null)

  useEffect(() => {
    let isMounted = true

    const hydrateProgress = async () => {
      try {
        const response = await fetch("/api/wellness-progress", {
          method: "GET",
          credentials: "include",
        })

        if (!response.ok) {
          if (response.status === 401) {
            setSaveError("Your session has expired. Please log in again.")
          }
          return
        }

        const payload = (await response.json()) as {
          completedDayIndices?: number[]
        }

        if (!isMounted || !Array.isArray(payload.completedDayIndices)) {
          return
        }

        setCompletion(weeklyPlan.map((_, index) => payload.completedDayIndices?.includes(index) ?? false))
      } catch (error) {
        console.error("Failed to hydrate wellness progress", error)
        if (isMounted) {
          setSaveError("Could not load saved progress. You can still continue and try again.")
        }
      } finally {
        if (isMounted) {
          setIsHydrating(false)
        }
      }
    }

    void hydrateProgress()

    return () => {
      isMounted = false
    }
  }, [])

  const completedDays = completion.filter(Boolean).length
  const completionRate = Math.round((completedDays / weeklyPlan.length) * 100)

  const summary = useMemo(() => {
    if (completedDays >= 6) {
      return "Excellent week. Keep the routine steady and repeat the same rotation next week."
    }

    if (completedDays >= 4) {
      return "Good consistency. Add one extra minute to the walking or balance day next week."
    }

    if (completedDays >= 2) {
      return "A solid start. Keep the routine easy and focus on doing the safest days first."
    }

    return "Start gently and aim for one or two days first. Small progress still counts."
  }, [completedDays])

  const nextDayVariation = useMemo(() => {
    const firstIncompleteDay = weeklyPlan[completion.findIndex((value) => !value)] ?? weeklyPlan[0]
    return firstIncompleteDay.variation
  }, [completion])

  const handleDayCompletionChange = async (dayIndex: number, nextValue: boolean) => {
    setSaveError(null)
    setPendingDayIndex(dayIndex)

    const previousCompletion = completion
    const optimisticCompletion = previousCompletion.map((item, index) => (index === dayIndex ? nextValue : item))
    setCompletion(optimisticCompletion)

    try {
      const response = await fetch("/api/wellness-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          dayIndex,
          completed: nextValue,
        }),
      })

      if (!response.ok) {
        if (response.status === 401) {
          setSaveError("Your session has expired. Please log in again.")
        } else {
          setSaveError("Unable to save progress right now. Please try again.")
        }
        setCompletion(previousCompletion)
        return
      }

      const payload = (await response.json()) as {
        completedDayIndices?: number[]
      }

      if (Array.isArray(payload.completedDayIndices)) {
        setCompletion(weeklyPlan.map((_, index) => payload.completedDayIndices?.includes(index) ?? false))
      }
    } catch (error) {
      console.error("Failed to save wellness progress", error)
      setCompletion(previousCompletion)
      setSaveError("Unable to save progress right now. Please try again.")
    } finally {
      setPendingDayIndex(null)
    }
  }

  return (
    <section className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-4xl text-center lg:mb-16">
          <Badge className="mb-4 gap-2 bg-primary px-4 py-2 text-base font-semibold text-primary-foreground lg:text-lg">
            <Sparkles className="h-5 w-5" />
            7-Day Rotating Wellness Plan
          </Badge>
          <h1 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-5xl">
            A gentle weekly routine for safe, steady movement
          </h1>
          <p className="mx-auto max-w-3xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Designed for older adults with moderate mobility, this plan keeps each day low-impact, beginner-friendly, and easy to adjust.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <Card className="border-2 border-border bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Example Profile</CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Built around a gentle routine for an adult aged 50 to 65 with moderate mobility and 15 minutes available.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {Object.entries(defaultProfile).map(([label, value]) => (
                <div key={label} className="rounded-2xl border-2 border-border bg-secondary p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{label.replace(/([A-Z])/g, " $1")}</p>
                  <p className="mt-1 text-lg font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-2 border-primary bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Weekly Tracker</CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Mark a day as done when you finish it. Unchecked means missed for now.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              {isHydrating && <p className="text-sm text-muted-foreground">Loading your saved progress...</p>}
              {saveError && <p className="text-sm font-semibold text-destructive">{saveError}</p>}
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Completion</p>
                  <p className="text-3xl font-bold text-foreground">{completedDays}/7 days</p>
                </div>
                <p className="text-right text-sm text-muted-foreground">{completionRate}% complete</p>
              </div>
              <Progress value={completionRate} className="h-3" />
              <Separator />
              <p className="text-base leading-relaxed text-muted-foreground">{summary}</p>
              <div className="rounded-2xl border-2 border-dashed border-border bg-secondary p-4">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Hydration reminder</p>
                <p className="text-base text-foreground">
                  Drink water before the session, sip during longer walks, and have another glass after cooling down.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:mt-10 lg:gap-8">
          {weeklyPlan.map((day, dayIndex) => {
            const completed = completion[dayIndex]
            const Icon = day.icon

            return (
              <Card key={day.day} className="border-2 border-border bg-card shadow-sm">
                <CardHeader className="pb-4">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <Badge variant="outline" className="mb-3 border-primary px-3 py-1 text-sm font-semibold text-primary">
                        {day.badge}
                      </Badge>
                      <CardTitle className="flex items-center gap-3 text-2xl font-bold text-foreground lg:text-3xl">
                        <Icon className="h-7 w-7 text-primary" />
                        {day.day}: {day.focus}
                      </CardTitle>
                      <CardDescription className="mt-2 text-lg text-muted-foreground">
                        Move slowly, breathe naturally, and keep support nearby if you need it.
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-3 rounded-full border-2 border-border bg-secondary px-4 py-3">
                      <Checkbox
                        id={`completion-${dayIndex}`}
                        checked={completed}
                        disabled={pendingDayIndex === dayIndex}
                        onCheckedChange={(value) => {
                          void handleDayCompletionChange(dayIndex, value === true)
                        }}
                      />
                      <label htmlFor={`completion-${dayIndex}`} className="cursor-pointer text-base font-semibold text-foreground">
                        {completed ? "Done" : "Missed"}
                      </label>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-3">
                    <PlanBlock title="Warm-up" icon={Timer} exercises={day.warmup} />
                    <PlanBlock title="Main Routine" icon={HeartPulse} exercises={day.main} emphasis />
                    <PlanBlock title="Cool-down" icon={CheckCircle2} exercises={day.cooldown} />
                  </div>

                  <div className="rounded-2xl border-2 border-border bg-secondary p-4 lg:p-5">
                    <div className="flex items-center gap-2 text-base font-semibold text-foreground">
                      <Repeat2 className="h-5 w-5 text-primary" />
                      Next-day variation
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{day.variation}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="mt-8 border-2 border-primary bg-card shadow-sm lg:mt-10">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Weekly Progress Summary</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              Use this to keep the routine steady and avoid overdoing it.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border-2 border-border bg-secondary p-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">This week</p>
                <p className="mt-2 text-lg text-foreground">Completed days: {completedDays}</p>
                <p className="text-lg text-foreground">Missed days: {weeklyPlan.length - completedDays}</p>
              </div>
              <div className="rounded-2xl border-2 border-border bg-secondary p-4">
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Motivation tip</p>
                <p className="mt-2 text-lg text-foreground">
                  Small sessions done often are better than a hard workout that leaves you tired or sore.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-dashed border-border bg-secondary p-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Next check-in</p>
              <p className="mt-2 text-lg text-foreground">{nextDayVariation}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

function PlanBlock({
  title,
  icon: Icon,
  exercises,
  emphasis = false,
}: {
  title: string
  icon: LucideIcon
  exercises: Exercise[]
  emphasis?: boolean
}) {
  return (
    <div className={`rounded-2xl border-2 p-4 lg:p-5 ${emphasis ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
      <div className="mb-3 flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
      </div>
      <div className="space-y-4">
        {exercises.map((exercise) => (
          <div key={exercise.name} className="rounded-xl border border-border/70 bg-card p-4 shadow-sm">
            <h4 className="text-base font-bold text-foreground">{exercise.name}</h4>
            <p className="mt-1 text-sm font-semibold text-primary">{exercise.duration}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
              {exercise.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-foreground">
              <span className="font-semibold">Benefits:</span> {exercise.benefit}
            </p>
            <p className="mt-1 text-sm text-foreground">
              <span className="font-semibold">Safety:</span> {exercise.safety}
            </p>
            <a
              className="mt-3 inline-flex text-sm font-semibold text-primary underline-offset-4 hover:underline"
              href={createYoutubeLink(exercise.youtubeQuery)}
              target="_blank"
              rel="noreferrer"
            >
              Watch on YouTube
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}