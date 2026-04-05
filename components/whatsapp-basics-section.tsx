"use client"

import { Badge } from "@/components/ui/badge"
import { WHATSAPP_GUIDES } from "@/components/whatsapp-basics/data/constants"
import { WhatsAppGuideCard } from "@/components/whatsapp-basics/components/whatsapp-guide-card"
import { WhatsAppTipBanner } from "@/components/whatsapp-basics/components/tip-banner"
import { MessageCircle } from "lucide-react"

export function WhatsAppBasicsSection() {
  return (
    <section id="whatsapp" className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 border-green-600 bg-green-50 px-4 py-2 text-base font-semibold text-green-700 dark:bg-green-950 dark:text-green-400 lg:text-lg">
            <MessageCircle className="mr-2 inline h-5 w-5" />
            WhatsApp Basics
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Learn WhatsApp Step by Step
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            WhatsApp is the easiest way to stay in touch with your family. Follow interactive step cards and mini tutorials to get started.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {WHATSAPP_GUIDES.map((guide) => (
            <WhatsAppGuideCard key={guide.title} guide={guide} />
          ))}
        </div>

        {/* Tip Banner */}
        <WhatsAppTipBanner />
      </div>
    </section>
  )
}
