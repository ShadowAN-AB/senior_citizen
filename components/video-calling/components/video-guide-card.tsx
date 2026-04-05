import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { VideoCallingGuide } from "@/components/video-calling/types"
import { VideoCallingGuideSteps } from "@/components/video-calling/components/guide-steps"

interface VideoGuideCardProps {
  guide: VideoCallingGuide
}

export function VideoGuideCard({ guide }: VideoGuideCardProps) {
  return (
    <Card className="border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <guide.icon className="h-7 w-7" />
        </div>
        <CardTitle className="text-xl font-bold leading-tight lg:text-2xl">{guide.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-base text-muted-foreground">{guide.description}</p>
        <VideoCallingGuideSteps guideTitle={guide.title} steps={guide.steps} />
      </CardContent>
    </Card>
  )
}
