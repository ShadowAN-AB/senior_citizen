"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Heart, X, Moon, Sun, LogOut, UserRound, LogIn } from "lucide-react"
import { useTheme } from "next-themes"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Learn", href: "/learn" },
  { name: "Videos", href: "/videos" },
  { name: "Wellness Plan", href: "/wellness-plan" },
  { name: "Grievance", href: "/grievance" },
  { name: "Community Chat", href: "/community-chat" },
  { name: "Stay Safe", href: "/stay-safe" },
  { name: "Get Help", href: "/get-help" },
]

export function Header() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [session, setSession] = useState<{ authenticated: boolean; username?: string }>({ authenticated: false })
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const loadSession = async () => {
      try {
        const response = await fetch("/api/auth/session", { credentials: "include" })
        const payload = (await response.json()) as { authenticated: boolean; username?: string }
        setSession(payload)
      } catch (error) {
        console.error("Failed to load session", error)
        setSession({ authenticated: false })
      }
    }

    void loadSession()
  }, [])

  const handleLogout = async () => {
    if (isLoggingOut) {
      return
    }

    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })
      setSession({ authenticated: false })
      setIsOpen(false)
      router.push("/")
      router.refresh()
    } catch (error) {
      console.error("Logout failed", error)
    } finally {
      setIsLoggingOut(false)
    }
  }

  const handleLogin = () => {
    const returnTo = typeof window === "undefined" ? "/" : `${window.location.pathname}${window.location.search}`
    setIsOpen(false)
    router.push(`/auth/login?returnTo=${encodeURIComponent(returnTo)}`)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-border bg-card shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:h-24">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary lg:h-14 lg:w-14">
            <Heart className="h-7 w-7 text-primary-foreground lg:h-8 lg:w-8" />
          </div>
          <span className="text-2xl font-bold text-foreground lg:text-3xl">
            DigiSaathi
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="rounded-lg px-5 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              {item.name}
            </Link>
          ))}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="ml-2 h-12 w-12"
          >
            <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          {session.authenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="ml-1 h-12 gap-2 px-3">
                  <UserRound className="h-5 w-5" />
                  <span className="max-w-28 truncate text-sm font-semibold">{session.username}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground">Signed in as</DropdownMenuLabel>
                <DropdownMenuItem disabled className="font-semibold text-foreground">
                  {session.username}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => void handleLogout()} disabled={isLoggingOut}>
                  <LogOut className="h-4 w-4" />
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button size="lg" className="ml-2 h-12 gap-2 px-5 text-base font-bold" onClick={handleLogin}>
              <LogIn className="h-5 w-5" />
              Login
            </Button>
          )}
        </nav>

        {/* Emergency Help Button - Desktop */}
        <Button
          size="lg"
          className="hidden h-14 gap-2 bg-accent px-6 text-lg font-bold text-accent-foreground hover:bg-accent/90 lg:flex"
        >
          <Phone className="h-5 w-5" />
          Emergency Help
        </Button>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="lg"
              className="h-14 w-14 lg:hidden bg-transparent"
              aria-label="Open menu"
            >
              <Menu className="h-7 w-7" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm p-0">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b-2 border-border p-4">
                <span className="text-xl font-bold">Menu</span>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => setIsOpen(false)}
                  className="h-12 w-12"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <div className="flex items-center justify-between border-b-2 border-border p-4">
                <span className="text-xl font-bold">Theme</span>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="h-12 w-full gap-2"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-5 w-5" />
                      Switch to Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-5 w-5" />
                      Switch to Dark Mode
                    </>
                  )}
                </Button>
              </div>
              <div className="border-b-2 border-border p-4">
                {session.authenticated ? (
                  <>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Signed in as</p>
                    <p className="mb-3 truncate text-lg font-bold text-foreground">{session.username}</p>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => void handleLogout()}
                      disabled={isLoggingOut}
                      className="h-12 w-full gap-2"
                    >
                      <LogOut className="h-5 w-5" />
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </Button>
                  </>
                ) : (
                  <>
                    <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Account</p>
                    <Button size="lg" className="h-12 w-full gap-2" onClick={handleLogin}>
                      <LogIn className="h-5 w-5" />
                      Login
                    </Button>
                  </>
                )}
              </div>
              <nav className="flex flex-col gap-2 p-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl border-2 border-border bg-secondary px-6 py-5 text-center text-xl font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-4">
                <Button
                  size="lg"
                  className="h-16 w-full gap-3 bg-accent text-xl font-bold text-accent-foreground hover:bg-accent/90"
                >
                  <Phone className="h-6 w-6" />
                  Emergency Help
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
