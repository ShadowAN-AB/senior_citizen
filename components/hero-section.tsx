"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Play, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden py-12 lg:py-20">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-secondary/60 via-secondary/40 to-background/80 dark:from-background/70 dark:via-background/50 dark:to-background/90 backdrop-blur-[1px]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Welcome Badge */}
          <div className="mb-6 inline-flex animate-in fade-in slide-in-from-top-4 duration-1000 items-center gap-2 rounded-full bg-primary/20 px-6 py-3 lg:mb-8 shadow-sm backdrop-blur-md">
            <span className="text-lg font-bold text-primary lg:text-xl">
              Welcome, Friend!
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 text-balance text-3xl font-extrabold leading-tight text-foreground sm:text-4xl lg:mb-8 lg:text-5xl xl:text-6xl drop-shadow-sm">
            Learn Digital Skills{" "}
            <span className="text-primary">Made Simple</span>
          </h1>

          {/* Description */}
          <p className="mx-auto mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400 max-w-2xl text-pretty text-xl font-medium leading-relaxed text-foreground/90 lg:mb-12 lg:text-2xl drop-shadow-sm">
            Easy step-by-step guides to help you use your phone and computer with confidence. 
            No confusing terms, just simple instructions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-600 items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link href="/learn">
              <Button
                size="lg"
                className="h-16 w-full gap-3 bg-primary text-xl font-bold text-primary-foreground shadow-lg hover:bg-primary/90 sm:w-auto sm:px-10"
              >
                <BookOpen className="h-6 w-6" />
                Start Learning
              </Button>
            </Link>
            <Link href="/videos">
              <Button
                size="lg"
                variant="outline"
                className="h-16 w-full gap-3 border-2 border-primary bg-transparent text-xl font-bold text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto sm:px-10"
              >
                <Play className="h-6 w-6" />
                Watch Videos
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 animate-in fade-in duration-1000 delay-800 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12 lg:mt-16">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <Shield className="h-6 w-6 text-success" />
              </div>
              <span className="text-lg font-medium text-foreground">100% Free</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <Shield className="h-6 w-6 text-success" />
              </div>
              <span className="text-lg font-medium text-foreground">Easy to Follow</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <Shield className="h-6 w-6 text-success" />
              </div>
              <span className="text-lg font-medium text-foreground">In Your Language</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
