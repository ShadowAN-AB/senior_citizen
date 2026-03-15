"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Shield, 
  AlertTriangle, 
  Phone, 
  Mail, 
  MessageSquare,
  XCircle,
  CheckCircle2,
  ArrowRight,
  Eye
} from "lucide-react"

const scamTypes = [
  {
    id: 1,
    title: "Fake Bank Calls",
    description: "Scammers pretend to be from your bank and ask for OTP, PIN, or card details.",
    icon: Phone,
    warning: "Banks NEVER ask for OTP or PIN on phone",
    tips: [
      "Never share OTP with anyone",
      "Hang up and call your bank directly",
      "Banks never ask for card CVV"
    ]
  },
  {
    id: 2,
    title: "Lottery & Prize Scams",
    description: "Messages claiming you've won a lottery or prize and need to pay fees to claim it.",
    icon: Mail,
    warning: "Real prizes NEVER require advance payment",
    tips: [
      "Ignore unknown prize messages",
      "Never pay money to receive prizes",
      "Report suspicious messages"
    ]
  },
  {
    id: 3,
    title: "WhatsApp Frauds",
    description: "Fake messages from family asking for urgent money or unknown links that steal data.",
    icon: MessageSquare,
    warning: "Always verify by calling the person directly",
    tips: [
      "Don't click unknown links",
      "Call family before sending money",
      "Block suspicious numbers"
    ]
  },
]

const warningSignsToDo = [
  { text: "Share OTP with anyone", isGood: false },
  { text: "Click links from unknown numbers", isGood: false },
  { text: "Give remote access to your phone", isGood: false },
  { text: "Pay money to receive prizes", isGood: false },
]

const safetyTipsToDo = [
  { text: "Verify by calling known numbers", isGood: true },
  { text: "Ask family before big decisions", isGood: true },
  { text: "Report fraud to helpline 1930", isGood: true },
  { text: "Keep apps updated for security", isGood: true },
]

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
        <div className="mb-10 rounded-2xl border-2 border-destructive bg-destructive/10 p-6 lg:mb-14 lg:p-8">
          <div className="flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-destructive lg:h-20 lg:w-20">
              <Phone className="h-8 w-8 text-destructive-foreground lg:h-10 lg:w-10" />
            </div>
            <div className="flex-1">
              <h3 className="mb-2 text-2xl font-bold text-foreground lg:text-3xl">
                Been Scammed? Act Fast!
              </h3>
              <p className="text-lg text-muted-foreground lg:text-xl">
                Call the Cyber Crime Helpline immediately. The sooner you report, the better chance of recovery.
              </p>
            </div>
            <Button 
              size="lg" 
              className="h-16 w-full gap-3 bg-destructive text-xl font-bold text-destructive-foreground hover:bg-destructive/90 lg:w-auto lg:px-10"
            >
              <Phone className="h-6 w-6" />
              Call 1930 Now
            </Button>
          </div>
        </div>

        {/* Scam Types */}
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-3 lg:gap-8">
          {scamTypes.map((scam) => (
            <Card 
              key={scam.id} 
              className="border-2 border-border bg-card transition-colors hover:border-destructive"
            >
              <CardHeader className="pb-4">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 lg:h-20 lg:w-20">
                  <scam.icon className="h-8 w-8 text-destructive lg:h-10 lg:w-10" />
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  {scam.title}
                </CardTitle>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {scam.description}
                </p>
              </CardHeader>
              <CardContent>
                {/* Warning */}
                <div className="mb-4 flex items-start gap-3 rounded-xl bg-warning/20 p-4">
                  <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-warning-foreground" />
                  <p className="text-base font-semibold text-warning-foreground lg:text-lg">
                    {scam.warning}
                  </p>
                </div>

                {/* Tips */}
                <ul className="space-y-3">
                  {scam.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                      <span className="text-base text-foreground lg:text-lg">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Do's and Don'ts */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Don'ts */}
          <Card className="border-2 border-destructive bg-destructive/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-destructive lg:text-3xl">
                <XCircle className="h-8 w-8" />
                Never Do This
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {warningSignsToDo.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 rounded-xl bg-card p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20">
                    <XCircle className="h-6 w-6 text-destructive" />
                  </div>
                  <span className="text-lg font-medium text-foreground lg:text-xl">
                    {item.text}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Do's */}
          <Card className="border-2 border-success bg-success/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl font-bold text-success lg:text-3xl">
                <CheckCircle2 className="h-8 w-8" />
                Always Do This
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {safetyTipsToDo.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 rounded-xl bg-card p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/20">
                    <CheckCircle2 className="h-6 w-6 text-success" />
                  </div>
                  <span className="text-lg font-medium text-foreground lg:text-xl">
                    {item.text}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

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
