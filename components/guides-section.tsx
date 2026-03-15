"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Smartphone, 
  CreditCard, 
  MessageCircle, 
  FileText, 
  Video,
  ArrowRight,
  Clock,
  CheckCircle2
} from "lucide-react"
import Link from "next/link"

const guides = [
  {
    id: 1,
    title: "UPI Payments",
    description: "Send money to anyone using your phone. Pay bills, shop online, and transfer money safely.",
    icon: CreditCard,
    steps: 8,
    difficulty: "Beginner",
    duration: "15 min",
    color: "bg-primary",
    topics: ["Google Pay", "PhonePe", "Paytm", "Bank UPI"],
    href: "",
  },
  {
    id: 2,
    title: "WhatsApp Basics",
    description: "Chat with family, share photos, make video calls, and stay connected with loved ones.",
    icon: MessageCircle,
    steps: 10,
    difficulty: "Beginner",
    duration: "20 min",
    color: "bg-success",
    topics: ["Messages", "Photos", "Video Calls", "Groups"],
    href: "/whatsapp-basics",
  },
  {
    id: 3,
    title: "Online Forms",
    description: "Fill government forms, book appointments, and apply for services from home.",
    icon: FileText,
    steps: 6,
    difficulty: "Beginner",
    duration: "12 min",
    color: "bg-accent",
    topics: ["Aadhaar", "PAN Card", "Passport", "Railway"],
    href: "",
  },
  {
    id: 4,
    title: "Video Calling",
    description: "See and talk to your family face-to-face, no matter how far away they are.",
    icon: Video,
    steps: 5,
    difficulty: "Beginner",
    duration: "10 min",
    color: "bg-chart-3",
    topics: ["WhatsApp Video", "Google Meet", "Zoom"],
    href: "",
  },
]

export function GuidesSection() {
  return (
    <section id="guides" className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-primary px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            Step-by-Step Guides
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Learn at Your Own Pace
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Each guide breaks down complex tasks into simple, easy-to-follow steps with pictures.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {guides.map((guide) => (
            <Card 
              key={guide.id} 
              className="group cursor-pointer border-2 border-border bg-card transition-all hover:border-primary hover:shadow-lg"
            >
              <CardHeader className="pb-4">
                <div className="mb-4 flex items-start justify-between">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${guide.color} lg:h-20 lg:w-20`}>
                    <guide.icon className="h-8 w-8 text-primary-foreground lg:h-10 lg:w-10" />
                  </div>
                  <Badge variant="secondary" className="text-base font-medium">
                    {guide.difficulty}
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Topics */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {guide.topics.map((topic) => (
                    <span 
                      key={topic}
                      className="rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground lg:text-base"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Meta Info */}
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

                {/* CTA Button */}
                {guide.href ? (
                  <Link href={guide.href}>
                    <Button 
                      size="lg" 
                      className="h-14 w-full gap-2 text-lg font-bold transition-all group-hover:bg-primary group-hover:text-primary-foreground lg:h-16 lg:text-xl bg-transparent"
                      variant="outline"
                    >
                      Start This Guide
                      <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                ) : (
                  <Button 
                    size="lg" 
                    className="h-14 w-full gap-2 text-lg font-bold transition-all group-hover:bg-primary group-hover:text-primary-foreground lg:h-16 lg:text-xl bg-transparent"
                    variant="outline"
                  >
                    Start This Guide
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-10 text-center lg:mt-14">
          <Button 
            size="lg" 
            variant="outline"
            className="h-14 gap-2 border-2 border-primary bg-transparent px-10 text-lg font-bold text-primary hover:bg-primary hover:text-primary-foreground lg:h-16 lg:text-xl"
          >
            <Smartphone className="h-5 w-5" />
            View All Guides
          </Button>
        </div>
      </div>
    </section>
  )
}
