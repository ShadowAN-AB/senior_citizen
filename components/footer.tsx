import Link from "next/link"
import { Heart, Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Learn Guides", href: "/learn" },
  { name: "Video Tutorials", href: "/videos" },
  { name: "Wellness Plan", href: "/wellness-plan" },
  { name: "Grievance", href: "/grievance" },
  { name: "Community Chat", href: "/community-chat" },
  { name: "Stay Safe", href: "/stay-safe" },
  { name: "Family Help", href: "/get-help" },
]

const helpLinks = [
  { name: "How to Use This Website", href: "#" },
  { name: "Frequently Asked Questions", href: "#" },
  { name: "Contact Support", href: "#" },
  { name: "Report a Problem", href: "#" },
]

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-card">
      <div className="container mx-auto px-4 py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Heart className="h-7 w-7 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-foreground">
                DigiSaathi
              </span>
            </Link>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Helping senior citizens navigate the digital world with confidence and safety.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-lg text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">
              Need Help?
            </h3>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-lg text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-bold text-foreground">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg text-muted-foreground">1800-XXX-XXXX (Toll Free)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg text-muted-foreground">help@digisaathi.in</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg text-muted-foreground">
                  Digital India Initiative,<br />New Delhi, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t-2 border-border pt-6 lg:mt-14">
          <div className="flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:text-left">
            <p className="text-lg text-muted-foreground">
              © 2026 DigiSaathi. Made with{" "}
              <Heart className="inline h-5 w-5 text-destructive" fill="currentColor" /> 
              {" "}for Senior Citizens of India
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-lg text-muted-foreground hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="#" className="text-lg text-muted-foreground hover:text-primary">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
