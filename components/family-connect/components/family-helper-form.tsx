"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { CheckCircle2, Send, Shield, UserPlus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { SavedFamilyHelper } from "@/components/family-connect/types"

interface FamilyHelperFormProps {
  isAuthenticated: boolean
  onHelperSaved: (helper: SavedFamilyHelper) => void
}

export function FamilyHelperForm({ isAuthenticated, onHelperSaved }: FamilyHelperFormProps) {
  const [familyName, setFamilyName] = useState("")
  const [familyPhone, setFamilyPhone] = useState("")
  const [familyPassword, setFamilyPassword] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const phoneDigits = familyPhone.replace(/\D/g, "")
  const normalizedPhone = phoneDigits.startsWith("91") && phoneDigits.length === 12 ? phoneDigits.slice(2) : phoneDigits
  const isPhoneReady = normalizedPhone.length === 10
  const maskedPreview =
    normalizedPhone.length >= 4
      ? `${normalizedPhone.slice(0, 2)}XXXXXX${normalizedPhone.slice(-2)}`
      : normalizedPhone

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!isAuthenticated) {
      setError("Please login first to save family members.")
      return
    }

    if (familyName && familyPhone && familyPassword) {
      setIsSubmitted(true)
      try {
        const response = await fetch("/api/family/helpers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            helperName: familyName,
            helperPhone: familyPhone,
            helperPassword: familyPassword,
          }),
        })

        const payload = (await response.json()) as {
          helper?: SavedFamilyHelper
          error?: string
        }

        if (!response.ok || !payload.helper) {
          setError(payload.error || "Unable to save family member. Please try again.")
          return
        }

        onHelperSaved(payload.helper)
        setFamilyName("")
        setFamilyPhone("")
        setFamilyPassword("")
      } catch (requestError) {
        console.error("Failed to save helper", requestError)
        setError("Unable to save family member right now.")
      } finally {
        setTimeout(() => setIsSubmitted(false), 1500)
      }
    }
  }

  return (
    <Card className="border-2 border-primary bg-card">
      <CardHeader>
        <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-xl bg-primary lg:h-20 lg:w-20">
          <UserPlus className="h-8 w-8 text-primary-foreground lg:h-10 lg:w-10" />
        </div>
        <CardTitle className="text-2xl font-bold text-foreground lg:text-3xl">Add a Family Helper</CardTitle>
        <CardDescription className="text-lg text-muted-foreground">
          Enter your family member&apos;s details. We&apos;ll send them an invitation to connect with you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="familyName" className="text-lg font-semibold text-foreground">
              Family Member&apos;s Name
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
              inputMode="numeric"
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
              required
            />
            {normalizedPhone.length > 0 && (
              <p className="text-sm text-muted-foreground">
                {isPhoneReady
                  ? `Saved as: ${normalizedPhone} (Preview: ${maskedPreview})`
                  : "Phone format hint: enter a valid 10-digit number (or with +91)."}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Label htmlFor="familyPassword" className="text-lg font-semibold text-foreground">
              Helper Password
            </Label>
            <Input
              id="familyPassword"
              type="password"
              value={familyPassword}
              onChange={(e) => setFamilyPassword(e.target.value)}
              placeholder="Create a password"
              className="h-14 border-2 border-border text-lg placeholder:text-muted-foreground focus:border-primary lg:h-16 lg:text-xl"
              minLength={6}
              title="Password should be at least 6 characters"
              required
            />
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}

          <Button
            type="submit"
            size="lg"
            className="h-16 w-full gap-3 bg-primary text-xl font-bold text-primary-foreground hover:bg-primary/90"
            disabled={isSubmitted || !isAuthenticated}
          >
            {isSubmitted ? (
              <>
                <CheckCircle2 className="h-6 w-6" />
                Saved!
              </>
            ) : (
              <>
                <Send className="h-6 w-6" />
                Save Family Helper
              </>
            )}
          </Button>
        </form>

        <div className="mt-6 flex items-start gap-3 rounded-xl bg-secondary p-4">
          <Shield className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
          <p className="text-base text-muted-foreground">
            Your family member will receive an SMS with instructions to set up their helper account. They can only help
            when you request it.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
