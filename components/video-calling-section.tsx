import { Badge } from "@/components/ui/badge"
import { VIDEO_CALLING_GUIDES } from "@/components/video-calling/data/constants"
import { VideoGuideCard } from "@/components/video-calling/components/video-guide-card"
import { Video } from "lucide-react"

export function VideoCallingSection() {
  return (
    <section className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-primary px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            <Video className="mr-2 inline h-5 w-5" />
            Video Calling
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Talk Face to Face Anytime
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Follow these simple steps to make clear and safe video calls with family, with interactive mini tutorials for each step.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {VIDEO_CALLING_GUIDES.map((guide) => (
            <VideoGuideCard key={guide.title} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  )
}
