"use client"

import { LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LoginCtaProps {
  onClick: () => void
}

export function LoginCta({ onClick }: LoginCtaProps) {
  return (
    <Button size="lg" className="h-12 gap-2 px-6 text-base font-semibold" onClick={onClick}>
      <LogIn className="h-5 w-5" />
      Login
    </Button>
  )
}
