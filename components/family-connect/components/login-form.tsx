"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LoginFormProps {
  returnTo: string
}

export function LoginForm({ returnTo }: LoginFormProps) {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getLoginErrorMessage = (status: number, fallback?: string) => {
    if (status === 401) return "Invalid username or password."
    if (status === 503) return fallback || "Login service is unavailable. Please check server setup and try again."
    return fallback || "Could not login right now. Please try again."
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include",
      })

      const payload = (await response.json()) as { error?: string }
      if (!response.ok) {
        setError(getLoginErrorMessage(response.status, payload.error))
        return
      }

      router.push(returnTo)
    } catch (requestError) {
      console.error("Login failed", requestError)
      setError("Could not login right now. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-2 border-primary/20 bg-card">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Login to Family Connect</CardTitle>
        <CardDescription>
          Use your username and password to view and manage your saved family helper list.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
          <Button type="button" variant="outline" className="w-full" onClick={() => router.push("/auth/signup")}>
            Create New Account
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => router.push("/auth/reset-password")}
          >
            Forgot or Reset Password
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
