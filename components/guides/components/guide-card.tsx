import Link from "next/link"
import { ArrowRight, CheckCircle2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { LearningGuide } from "@/components/guides/types"

interface GuideCardProps {
  guide: LearningGuide
}

export function GuideCard({ guide }: GuideCardProps) {
  return (
    <Card className="group cursor-pointer border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="mb-4 flex items-start justify-between">
          <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${guide.color} lg:h-20 lg:w-20`}>
            <guide.icon className="h-8 w-8 text-primary-foreground lg:h-10 lg:w-10" />
          </div>
          <span className="rounded-md bg-secondary px-3 py-1 text-base font-medium text-secondary-foreground">{guide.difficulty}</span>
        </div>
        <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">{guide.title}</CardTitle>
        <CardDescription className="text-lg leading-relaxed text-muted-foreground lg:text-xl">{guide.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex flex-wrap gap-2">
          {guide.topics.map((topic) => (
            <span key={topic} className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground lg:text-base">
              {topic}
            </span>
          ))}
        </div>

        <div className="mb-6 flex items-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            <span className="text-base font-medium lg:text-lg">{guide.steps} Steps</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            <span className="text-base font-medium lg:text-lg">{guide.duration}</span>
          </div>
        </div>

        <Link href={guide.href}>
          <Button
            size="lg"
            className="h-14 w-full gap-2 bg-transparent text-lg font-bold transition-all group-hover:bg-primary group-hover:text-primary-foreground lg:h-16 lg:text-xl"
            variant="outline"
          >
            Start This Guide
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
