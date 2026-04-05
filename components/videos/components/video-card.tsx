import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Globe, Play, Users } from "lucide-react"
import type { TutorialVideo } from "@/components/videos/types"

interface VideoCardProps {
  video: TutorialVideo
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer">
      <Card className="group cursor-pointer overflow-hidden border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={video.videoId ? `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg` : video.thumbnail}
            alt={video.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 transition-opacity group-hover:opacity-100">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-xl">
              <Play className="h-10 w-10 text-primary-foreground" fill="currentColor" />
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-foreground/80 px-3 py-1.5">
            <Clock className="h-4 w-4 text-background" />
            <span className="text-sm font-semibold text-background">{video.duration}</span>
          </div>
          <div className="absolute left-3 top-3">
            <Badge className="bg-primary text-sm font-semibold text-primary-foreground">{video.category}</Badge>
          </div>
        </div>

        <CardContent className="p-5 lg:p-6">
          <h3 className="mb-3 text-xl font-bold leading-tight text-foreground lg:text-2xl">{video.title}</h3>
          <div className="flex items-center justify-between text-muted-foreground">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <span className="text-base font-medium">{video.language}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-base font-medium">{video.views} views</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </a>
  )
}
