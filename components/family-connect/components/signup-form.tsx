"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SignupForm() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const getSignupErrorMessage = (status: number, fallback?: string) => {
    if (status === 409) return "Username already exists. Please choose another."
    if (status === 503) return fallback || "Signup service is unavailable. Check database configuration and try again."
    return fallback || "Unable to create account."
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include",
      })

      const payload = (await response.json()) as { error?: string }
      if (!response.ok) {
        setError(getSignupErrorMessage(response.status, payload.error))
        return
      }

      setSuccess("Account created successfully. You can login now.")
      setTimeout(() => router.push("/auth/login?returnTo=/get-help"), 900)
    } catch (requestError) {
      console.error("Signup failed", requestError)
      setError("Could not create account right now. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-2 border-primary/20 bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Create Family Connect Account</CardTitle>
        <CardDescription>
          Create your username and password to manage saved family members on get-help page.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="signup-username">Username</Label>
            <Input
              id="signup-username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Choose username"
              minLength={3}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create password"
              minLength={6}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-confirm">Confirm Password</Label>
            <Input
              id="signup-confirm"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter password"
              minLength={6}
              required
            />
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}
          {success && <p className="text-sm font-medium text-success">{success}</p>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
          <Button type="button" variant="outline" className="w-full" onClick={() => router.push("/auth/login?returnTo=/get-help")}>
            Back to Login
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
