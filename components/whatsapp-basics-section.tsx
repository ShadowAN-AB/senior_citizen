"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Phone,
  Video,
  Image,
  Users,
  Shield,
  Download,
  Settings,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const whatsappGuides = [
  {
    title: "Download & Install WhatsApp",
    description: "Open the Play Store (Android) or App Store (iPhone), search for 'WhatsApp', tap Install, then open it and verify your phone number.",
    icon: Download,
    steps: ["Open Play Store or App Store", "Search 'WhatsApp Messenger'", "Tap Install and wait", "Open the app and enter your phone number", "Enter the OTP code you receive"],
  },
  {
    title: "Send a Message",
    description: "Tap the chat icon at the bottom, select a contact, type your message and press the send arrow.",
    icon: MessageCircle,
    steps: ["Open WhatsApp", "Tap the green chat icon (bottom right)", "Select a contact from the list", "Type your message in the text box", "Tap the green arrow to send"],
  },
  {
    title: "Make a Voice Call",
    description: "Call anyone for free using the internet — no phone balance needed!",
    icon: Phone,
    steps: ["Open a chat with the person", "Tap the phone icon at the top right", "Wait for them to answer", "Tap the red button to end the call"],
  },
  {
    title: "Make a Video Call",
    description: "See your family face-to-face, no matter how far they are.",
    icon: Video,
    steps: ["Open a chat with the person", "Tap the video camera icon at the top", "Allow camera and microphone access", "Talk face-to-face!", "Tap the red button to end"],
  },
  {
    title: "Share Photos & Videos",
    description: "Send pictures of your grandchildren, food, or anything you like to family and friends.",
    icon: Image,
    steps: ["Open a chat", "Tap the paperclip icon (📎)", "Choose 'Gallery' to pick a photo", "Select the photo and tap the green arrow", "You can also add a caption before sending"],
  },
  {
    title: "Create a Family Group",
    description: "Make a group to chat with your entire family in one place.",
    icon: Users,
    steps: ["Tap the three dots at the top right", "Select 'New group'", "Add family members from contacts", "Give the group a name (e.g., 'Our Family')", "Tap the green checkmark to create"],
  },
  {
    title: "Change Settings & Profile",
    description: "Set your profile photo, name, and adjust text size for easier reading.",
    icon: Settings,
    steps: ["Tap the three dots → Settings", "Tap your name to edit profile", "Tap the camera icon to change your photo", "Go to Chats → Font Size → Large", "Turn on dark mode if it's easier on your eyes"],
  },
  {
    title: "Stay Safe on WhatsApp",
    description: "Learn how to block strangers, avoid scams, and protect your privacy.",
    icon: Shield,
    steps: ["Never share OTP codes with anyone", "Block unknown numbers: open chat → three dots → Block", "Don't click suspicious links", "Go to Settings → Privacy to control who sees your info", "Report spam messages by holding the message → Report"],
  },
]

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
            WhatsApp is the easiest way to stay in touch with your family. Follow these simple guides to get started.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {whatsappGuides.map((guide, index) => (
            <Card
              key={index}
              className="group border-2 border-border bg-card transition-all hover:border-green-500 hover:shadow-lg"
            >
              <CardHeader className="pb-3">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-400">
                  <guide.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl font-bold leading-tight lg:text-2xl">
                  {guide.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-base text-muted-foreground">
                  {guide.description}
                </p>
                <ol className="space-y-2">
                  {guide.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tip Banner */}
        <div className="mt-10 rounded-2xl border-2 border-green-200 bg-green-50 p-6 text-center dark:border-green-800 dark:bg-green-950 lg:mt-14 lg:p-8">
          <h3 className="mb-2 text-xl font-bold text-green-800 dark:text-green-300 lg:text-2xl">
            💡 Helpful Tip
          </h3>
          <p className="mx-auto max-w-2xl text-lg text-green-700 dark:text-green-400">
            Ask a family member to sit with you the first time. Practice sending messages and making calls — you&apos;ll feel confident in no time!
          </p>
        </div>
      </div>
    </section>
  )
}
