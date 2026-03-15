"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Users, 
  Heart, 
  Phone, 
  MessageCircle,
  Video,
  Bell,
  UserPlus,
  Send,
  CheckCircle2,
  Shield
} from "lucide-react"

const features = [
  {
    icon: Video,
    title: "Video Call Support",
    description: "Family members can see your screen and guide you step-by-step during video calls."
  },
  {
    icon: Bell,
    title: "Activity Alerts",
    description: "Get notified about unusual activity or potential scam attempts on your account."
  },
  {
    icon: MessageCircle,
    title: "Help Messages",
    description: "Send a quick message to your family when you need help with something digital."
  },
  {
    icon: Shield,
    title: "Trusted Helpers",
    description: "Add family members you trust to help you with important digital tasks."
  },
]

export function FamilyConnectSection() {
  const [familyName, setFamilyName] = useState("")
  const [familyPhone, setFamilyPhone] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (familyName && familyPhone) {
      setIsSubmitted(true)
      setTimeout(() => setIsSubmitted(false), 3000)
      setFamilyName("")
      setFamilyPhone("")
    }
  }

  return (
    <section id="family" className="bg-secondary py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-10 text-center lg:mb-16">
          <Badge variant="outline" className="mb-4 gap-2 border-primary bg-card px-4 py-2 text-base font-semibold text-primary lg:text-lg">
            <Heart className="h-5 w-5" />
            Family Help Connect
          </Badge>
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground lg:text-4xl xl:text-5xl">
            Get Help from Your Family
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Connect with your children or grandchildren for digital assistance. 
            They can help you remotely whenever you feel stuck.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Features */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground lg:text-3xl">
              How Family Connect Helps You
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <Card key={index} className="border-2 border-border bg-card">
                  <CardContent className="p-5 lg:p-6">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <feature.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h4 className="mb-2 text-lg font-bold text-foreground lg:text-xl">
                      {feature.title}
                    </h4>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Add Family Form */}
          <Card className="border-2 border-primary bg-card">
            <CardHeader>
              <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-xl bg-primary lg:h-20 lg:w-20">
                <UserPlus className="h-8 w-8 text-primary-foreground lg:h-10 lg:w-10" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">
                Add a Family Helper
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                Enter your family member's details. We'll send them an invitation to connect with you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="familyName" className="text-lg font-semibold text-foreground">
                    Family Member's Name
                  </Label>
                  <Input
                    id="familyName"
                    value={familyName}
                    onChange={(e) => setFamilyName(e.target.value)}
                    placeholder="Enter their name"
                    className="h-14 border-2 border-border text-lg placeholder:text-muted-foreground focus:border-primary lg:h-16 lg:text-xl"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="familyPhone" className="text-lg font-semibold text-foreground">
                    Their Phone Number
                  </Label>
                  <Input
                    id="familyPhone"
                    type="tel"
                    value={familyPhone}
                    onChange={(e) => setFamilyPhone(e.target.value)}
                    placeholder="Enter 10-digit number"
                    className="h-14 border-2 border-border text-lg placeholder:text-muted-foreground focus:border-primary lg:h-16 lg:text-xl"
                    required
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="h-16 w-full gap-3 bg-primary text-xl font-bold text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitted}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 className="h-6 w-6" />
                      Invitation Sent!
                    </>
                  ) : (
                    <>
                      <Send className="h-6 w-6" />
                      Send Invitation
                    </>
                  )}
                </Button>
              </form>

              {/* Info */}
              <div className="mt-6 flex items-start gap-3 rounded-xl bg-secondary p-4">
                <Shield className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <p className="text-base text-muted-foreground">
                  Your family member will receive an SMS with instructions to set up their helper account. 
                  They can only help when you request it.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Help Buttons */}
        <div className="mt-12 rounded-2xl border-2 border-border bg-card p-6 lg:mt-16 lg:p-8">
          <h3 className="mb-6 text-center text-2xl font-bold text-foreground lg:text-3xl">
            Need Help Right Now?
          </h3>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button 
              size="lg"
              className="h-16 w-full gap-3 bg-accent text-xl font-bold text-accent-foreground hover:bg-accent/90 sm:w-auto sm:px-10"
            >
              <Phone className="h-6 w-6" />
              Call Family Member
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="h-16 w-full gap-3 border-2 border-primary bg-transparent text-xl font-bold text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto sm:px-10"
            >
              <Video className="h-6 w-6" />
              Start Video Help
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="h-16 w-full gap-3 border-2 border-primary bg-transparent text-xl font-bold text-primary hover:bg-primary hover:text-primary-foreground sm:w-auto sm:px-10"
            >
              <MessageCircle className="h-6 w-6" />
              Send Help Message
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
