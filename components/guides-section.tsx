"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone } from "lucide-react"
import { LEARNING_GUIDES } from "@/components/guides/data/constants"
import { GuideCard } from "@/components/guides/components/guide-card"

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
          {LEARNING_GUIDES.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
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
