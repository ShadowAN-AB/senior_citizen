"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertTriangle, ArrowRight, Eye } from "lucide-react"
import { SCAM_TYPES } from "@/components/scam-awareness/data/constants"
import { EmergencyBanner } from "@/components/scam-awareness/components/emergency-banner"
import { ScamTypeCard } from "@/components/scam-awareness/components/scam-type-card"
import { PersonalSafetyChecklist } from "@/components/scam-awareness/components/personal-safety-checklist"
import { SafetyQuizCard } from "@/components/scam-awareness/components/safety-quiz-card"

export function ScamAwarenessSection() {
  return (
    <section id="scams" className="bg-background py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center lg:mb-16">
          <Badge className="mb-4 gap-2 bg-destructive px-4 py-2 text-base font-semibold text-destructive-foreground lg:text-lg">
            <AlertTriangle className="h-5 w-5" />
            Stay Safe Online
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Protect Yourself from Scams
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Learn to recognize and avoid common online frauds. Your safety is our priority.
          </p>
        </div>

        {/* Emergency Banner */}
        <EmergencyBanner />

        <Tabs defaultValue="learn" className="mb-10 lg:mb-14">
          <TabsList className="mx-auto grid h-auto w-full max-w-2xl grid-cols-3 gap-2 rounded-xl bg-muted p-2">
            <TabsTrigger value="learn" className="py-2 text-sm font-semibold lg:text-base">
              Learn Scams
            </TabsTrigger>
            <TabsTrigger value="quiz" className="py-2 text-sm font-semibold lg:text-base">
              Safety Quiz
            </TabsTrigger>
            <TabsTrigger value="checklist" className="py-2 text-sm font-semibold lg:text-base">
              My Checklist
            </TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="mt-6">
            <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
              {SCAM_TYPES.map((scam) => (
                <ScamTypeCard key={scam.id} scam={scam} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quiz" className="mt-6">
            <SafetyQuizCard />
          </TabsContent>

          <TabsContent value="checklist" className="mt-6">
            <PersonalSafetyChecklist />
          </TabsContent>
        </Tabs>

        {/* Learn More Button */}
        <div className="mt-10 text-center lg:mt-14">
          <Button 
            size="lg" 
            variant="outline"
            className="h-14 gap-2 border-2 border-primary bg-transparent px-10 text-lg font-bold text-primary hover:bg-primary hover:text-primary-foreground lg:h-16 lg:text-xl"
          >
            <Eye className="h-5 w-5" />
            Learn More About Scams
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
