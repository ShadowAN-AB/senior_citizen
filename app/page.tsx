import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Dumbbell, MessagesSquare, Play, Shield, ShieldAlert, Users } from "lucide-react"

const quickSections = [
  {
    title: "Learn",
    description: "Step-by-step guides for daily digital tasks.",
    href: "/learn",
    icon: BookOpen,
    cta: "Open Learn",
  },
  {
    title: "Videos",
    description: "Watch simple tutorials in your language.",
    href: "/videos",
    icon: Play,
    cta: "Open Videos",
  },
  {
    title: "Wellness Plan",
    description: "Follow a gentle 7-day exercise rotation.",
    href: "/wellness-plan",
    icon: Dumbbell,
    cta: "Open Wellness Plan",
  },
  {
    title: "Stay Safe",
    description: "Understand scams and stay protected online.",
    href: "/stay-safe",
    icon: Shield,
    cta: "Open Stay Safe",
  },
  {
    title: "Grievance",
    description: "Share service feedback and rate your experience.",
    href: "/grievance",
    icon: ShieldAlert,
    cta: "Open Grievance",
  },
  {
    title: "Get Help",
    description: "Connect with family members for support.",
    href: "/get-help",
    icon: Users,
    cta: "Open Get Help",
  },
  {
    title: "Community Chat",
    description: "Talk with other logged-in members in one shared group.",
    href: "/community-chat",
    icon: MessagesSquare,
    cta: "Open Community Chat",
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <section className="bg-background py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <h2 className="mb-3 text-center text-3xl font-bold text-foreground lg:text-4xl">
              Choose What You Need
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-center text-lg text-muted-foreground lg:mb-12 lg:text-xl">
              Each topic now has its own page for easier navigation.
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
              {quickSections.map((item) => (
                <Card key={item.href} className="border-2 border-border bg-card">
                  <CardContent className="p-6 lg:p-8">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="mb-2 text-2xl font-bold text-foreground">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="mb-5 text-lg text-muted-foreground">
                      {item.description}
                    </CardDescription>
                    <Link href={item.href}>
                      <Button size="lg" className="h-12 text-lg font-semibold lg:h-14 lg:text-xl">
                        {item.cta}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
