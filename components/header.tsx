"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Heart, X, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const navItems = [
  { name: "Home", href: "/" },
  { name: "Learn", href: "/learn" },
  { name: "Videos", href: "/videos" },
  { name: "Stay Safe", href: "/stay-safe" },
  { name: "Get Help", href: "/get-help" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()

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
