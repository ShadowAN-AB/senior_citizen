"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play } from "lucide-react"
import { VIDEO_LANGUAGES, VIDEO_TUTORIALS } from "@/components/videos/data/constants"
import { LanguageSelector } from "@/components/videos/components/language-selector"
import { VideoCard } from "@/components/videos/components/video-card"
import { useVideoFilter } from "@/components/videos/hooks/use-video-filter"

export function VideosSection() {
  const { selectedLanguage, filteredVideos, handleLanguageChange } = useVideoFilter(
    VIDEO_TUTORIALS,
    VIDEO_LANGUAGES,
  )

  return (
    <section id="videos" className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-primary bg-card px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            Video Tutorials
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Watch & Learn in Your Language
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Video tutorials in Hindi, English, and Telugu. Watch, pause, and rewind as many times as you need.
          </p>
        </div>

        {/* Language Selector */}
        <LanguageSelector
          languages={VIDEO_LANGUAGES}
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
        />

        {/* Videos Grid */}
        {filteredVideos.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-border bg-card p-8 text-center">
            <p className="text-lg font-semibold text-foreground">No videos found for {selectedLanguage} yet.</p>
            <p className="mt-2 text-muted-foreground">Please select another language to continue learning.</p>
          </div>
        )}

        {/* View All Button */}
        <div className="mt-10 text-center lg:mt-14">
          <Button 
            size="lg" 
            className="h-14 gap-2 bg-primary px-10 text-lg font-bold text-primary-foreground hover:bg-primary/90 lg:h-16 lg:text-xl"
          >
            <Play className="h-5 w-5" />
            Browse All Videos
          </Button>
        </div>
      </div>
    </section>
  )
}
