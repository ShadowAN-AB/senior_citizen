"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { FAMILY_CONNECT_FEATURES, QUICK_HELP_ACTIONS } from "@/components/family-connect/data/constants"
import { FeatureCard } from "@/components/family-connect/components/feature-card"
import { FamilyHelperForm } from "@/components/family-connect/components/family-helper-form"
import { QuickHelpActions } from "@/components/family-connect/components/quick-help-actions"
import { LoginCta } from "@/components/family-connect/components/login-cta"
import { SavedFamilyList } from "@/components/family-connect/components/saved-family-list"
import type { SavedFamilyHelper, AuthSessionState } from "@/components/family-connect/types"
import { useRouter } from "next/navigation"

export function FamilyConnectSection() {
  const router = useRouter()
  const [session, setSession] = useState<AuthSessionState>({ authenticated: false })
  const [helpers, setHelpers] = useState<SavedFamilyHelper[]>([])
  const [isLoadingHelpers, setIsLoadingHelpers] = useState(false)

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const payload = (await response.json()) as AuthSessionState
        setSession(payload)
      } catch (error) {
        console.error("Failed to check session", error)
        setSession({ authenticated: false })
      }
    }

    void loadSession()
  }, [])

  useEffect(() => {
    const loadHelpers = async () => {
      if (!session.authenticated) {
        setHelpers([])
        return
      }

      setIsLoadingHelpers(true)
      try {
        const response = await fetch("/api/family/helpers")
        if (!response.ok) {
          setHelpers([])
          return
        }

        const payload = (await response.json()) as { helpers?: SavedFamilyHelper[] }
        setHelpers(payload.helpers ?? [])
      } catch (error) {
        console.error("Failed to load helper list", error)
        setHelpers([])
      } finally {
        setIsLoadingHelpers(false)
      }
    }

    void loadHelpers()
  }, [session.authenticated])

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      setSession({ authenticated: false })
      setHelpers([])
    } catch (error) {
      console.error("Logout failed", error)
    }
  }

  const handleHelperSaved = (helper: SavedFamilyHelper) => {
    setHelpers((prev) => [helper, ...prev])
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

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {session.authenticated ? (
              <>
                <Badge className="bg-success px-3 py-1 text-sm text-success-foreground">
                  Logged in as {session.username}
                </Badge>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <LoginCta onClick={() => router.push("/auth/login?returnTo=/get-help")} />
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Features */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground lg:text-3xl">
              How Family Connect Helps You
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {FAMILY_CONNECT_FEATURES.map((feature) => (
                <FeatureCard key={feature.title} feature={feature} />
              ))}
            </div>
          </div>

          {/* Add Family Form */}
          <div>
            <FamilyHelperForm isAuthenticated={session.authenticated} onHelperSaved={handleHelperSaved} />
            {session.authenticated && <SavedFamilyList helpers={helpers} isLoading={isLoadingHelpers} />}
          </div>
        </div>

        {/* Quick Help Buttons */}
        <QuickHelpActions actions={QUICK_HELP_ACTIONS} />
      </div>
    </section>
  )
}
