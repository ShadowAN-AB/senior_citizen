"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Globe, Clock, Users } from "lucide-react"

const videos = [
  {
    id: 1,
    title: "How to Send Money Using UPI",
    videoId: "2sRc_gYRo0Y",
    duration: "8:30",
    language: "Hindi",
    views: "2.3 Lakh",
    category: "Payments"
  },
  {
    id: 2,
    title: "WhatsApp Video Call Guide",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
    duration: "6:15",
    language: "Tamil",
    views: "1.8 Lakh",
    category: "Communication"
  },
  {
    id: 3,
    title: "Book Railway Tickets Online",
    thumbnail: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop",
    duration: "12:00",
    language: "Bengali",
    views: "95K",
    category: "Travel"
  },
  {
    id: 4,
    title: "Protect Yourself from Scams",
    thumbnail: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    duration: "10:45",
    language: "Telugu",
    views: "3.1 Lakh",
    category: "Safety"
  },
  {
    id: 5,
    title: "Download Aadhaar Card Online",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    duration: "7:20",
    language: "Marathi",
    views: "1.5 Lakh",
    category: "Government"
  },
  {
    id: 6,
    title: "Create Email Account",
    thumbnail: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&h=400&fit=crop",
    duration: "9:00",
    language: "Kannada",
    views: "78K",
    category: "Basics"
  },
]

const languages = ["Hindi", "Tamil", "Telugu", "Bengali", "Marathi", "Kannada", "Malayalam", "Gujarati"]

export function VideosSection() {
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
            Video tutorials in 8+ Indian languages. Watch, pause, and rewind as many times as you need.
          </p>
        </div>

        {/* Language Selector */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          <span className="mr-2 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Globe className="h-5 w-5" />
            Available in:
          </span>
          {languages.map((lang, index) => (
            <Badge 
              key={lang} 
              variant={index === 0 ? "default" : "secondary"}
              className={`cursor-pointer px-4 py-2 text-base font-medium transition-colors ${
                index === 0 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-primary hover:text-primary-foreground"
              }`}
            >
              {lang}
            </Badge>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {videos.map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
            <Card 
              className="group cursor-pointer overflow-hidden border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.videoId ? `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg` : video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-xl">
                    <Play className="h-10 w-10 text-primary-foreground" fill="currentColor" />
                  </div>
                </div>
                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-foreground/80 px-3 py-1.5">
                  <Clock className="h-4 w-4 text-background" />
                  <span className="text-sm font-semibold text-background">{video.duration}</span>
                </div>
                {/* Category Badge */}
                <div className="absolute left-3 top-3">
                  <Badge className="bg-primary text-sm font-semibold text-primary-foreground">
                    {video.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-5 lg:p-6">
                <h3 className="mb-3 text-xl font-bold leading-tight text-foreground lg:text-2xl">
                  {video.title}
                </h3>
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
          ))}
        </div>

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
